// RevenueCat webhook handler
// Configure in RevenueCat dashboard: Project Settings → Webhooks
// URL: https://<project-ref>.supabase.co/functions/v1/revenuecat-webhook
// Authorization: Bearer <REVENUECAT_WEBHOOK_AUTH>
//
// Expected subscriber attributes set from the mobile client before purchase:
//   - Ministry Pro: church_id
//   - Featured church: church_id
//   - Sponsored content: target_type (post|event|teaching), target_id

import { createClient } from 'npm:@supabase/supabase-js@2'

const admin = createClient(
  Deno.env.get('SUPABASE_URL')!,
  Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
)

const WEBHOOK_AUTH = Deno.env.get('REVENUECAT_WEBHOOK_AUTH') ?? ''

const INDIVIDUAL_PRODUCTS = ['hagion_premium_monthly', 'hagion_premium_plus_monthly', 'hagion_pro_monthly']

// Google can send "subscription_id:base_plan_id"; the product is the part before the colon.
function normalizeProductId(raw: unknown): string {
  return typeof raw === 'string' ? raw.split(':')[0] : ''
}

function msOrNull(v: unknown): number | null {
  const n = Number(v)
  return v != null && Number.isFinite(n) && n > 0 ? n : null
}

// A failed write throws, so the handler answers 500 and RevenueCat retries.
function must<T extends { error: unknown }>(res: T, what: string): T {
  if (res.error) {
    console.error(`${what} failed:`, res.error)
    throw new Error(`${what} failed`)
  }
  return res
}

function daysFromProductId(productId: string): number | null {
  const m = productId.match(/_(\d+)_days$/)
  if (!m) return null
  return parseInt(m[1], 10)
}

function getAttribute(attrs: Record<string, any>, key: string): string | null {
  const val = attrs?.[key]
  if (!val) return null
  if (typeof val === 'string') return val
  return val?.value ?? null
}

Deno.serve(async (req) => {
  if (req.method !== 'POST') {
    return new Response('Method not allowed', { status: 405 })
  }

  const authHeader = req.headers.get('Authorization') ?? ''
  const expected = `Bearer ${WEBHOOK_AUTH}`
  // Fail closed: no configured secret, or a header that does not match, is rejected.
  if (!WEBHOOK_AUTH || authHeader !== expected) {
    console.error('Invalid RevenueCat webhook auth')
    return new Response('Unauthorized', { status: 401 })
  }

  let payload: any
  try {
    payload = await req.json()
  } catch (e) {
    return new Response('Invalid JSON', { status: 400 })
  }

  const event = payload.event ?? payload
  const eventType = event.type
  const productId = normalizeProductId(event.product_id)
  const userId = event.app_user_id
  const transactionId = event.transaction_id

  console.log('RevenueCat webhook:', eventType, productId, userId)

  if (!productId || !userId) {
    return new Response(JSON.stringify({ received: true, ignored: 'missing fields' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    })
  }

  try {
    const nowMs = Date.now()
    const nowIso = new Date(nowMs).toISOString()
    const expMs = msOrNull(event.expiration_at_ms)
    const graceMs = msOrNull(event.grace_period_expiration_at_ms)
    const futureGraceIso = graceMs && graceMs > nowMs ? new Date(graceMs).toISOString() : null
    const cancelReason = event.cancel_reason
    // A refund is a CANCELLATION from customer support, or one with a negative price.
    const isRefund = eventType === 'CANCELLATION' &&
      (cancelReason === 'CUSTOMER_SUPPORT' || Number(event.price) < 0 || Number(event.price_in_purchased_currency) < 0)
    const isBillingProblem = eventType === 'BILLING_ISSUE' ||
      (eventType === 'CANCELLATION' && cancelReason === 'BILLING_ERROR')
    // PRODUCT_CHANGE alone never activates a plan: an immediate change also sends
    // INITIAL_PURCHASE for the new product, and a deferred one keeps the old plan until renewal.

    // Premium / Premium+ subscriptions via RevenueCat
    if (INDIVIDUAL_PRODUCTS.includes(productId)) {
      const periodEnd = event.expiration_at_ms
        ? new Date(event.expiration_at_ms).toISOString()
        : null

      if (eventType === 'INITIAL_PURCHASE' || eventType === 'RENEWAL' || eventType === 'UNCANCELLATION') {
        const purchaseToken = transactionId ?? event.original_transaction_id ?? `rc_${event.event_id ?? Date.now()}`

        const row = {
          user_id: userId,
          product_id: productId,
          purchase_token: purchaseToken,
          order_id: event.transaction_id ?? null,
          status: 'active',
          expiry_time: periodEnd,
          start_time: nowIso,
          auto_renewing: true,
          acknowledged: true,
          last_verified_at: nowIso,
          raw_response: event as any,
        }

        must(await admin.from('google_play_purchases').upsert(row, {
          onConflict: 'purchase_token',
          ignoreDuplicates: false,
        }), 'google_play_purchases upsert')

        // A plan change must not leave two individual plans active: end the user's other ones.
        if (eventType === 'INITIAL_PURCHASE' || eventType === 'RENEWAL') {
          must(await admin.from('google_play_purchases').update({
            status: 'expired',
            last_verified_at: nowIso,
          }).eq('user_id', userId)
            .in('product_id', INDIVIDUAL_PRODUCTS.filter((p) => p !== productId))
            .in('status', ['active', 'canceled']), 'google_play_purchases plan-change update')
        }
      } else if (eventType === 'CANCELLATION' || eventType === 'EXPIRATION' || eventType === 'BILLING_ISSUE') {
        let status: 'expired' | 'canceled'
        let expiryIso: string | null = periodEnd
        if (eventType === 'EXPIRATION' || isRefund) {
          // Expired or refunded: access ends now.
          status = 'expired'
        } else if (isBillingProblem) {
          if (futureGraceIso) {
            // Keep access until the grace period ends.
            status = 'canceled'
            expiryIso = futureGraceIso
          } else {
            // No grace period: never extend; already-expired subscriptions end.
            status = expMs && expMs <= nowMs ? 'expired' : 'canceled'
          }
        } else {
          // Voluntary cancellation: access lasts until the stored expiry.
          status = 'canceled'
        }

        const update: Record<string, unknown> = { status, last_verified_at: nowIso }
        if (expiryIso) update.expiry_time = expiryIso
        if (status === 'canceled') update.auto_renewing = false

        must(await admin.from('google_play_purchases').update(update)
          .eq('user_id', userId)
          .eq('product_id', productId)
          .in('status', ['active', 'canceled']), 'google_play_purchases update')
      }
    }

    // Ministry Pro subscription
    if (productId === 'hagion_ministry_monthly' || productId === 'hagion_ministry_yearly') {
      const attrs = event.subscriber_attributes ?? {}
      const churchId = getAttribute(attrs, 'church_id')

      if (!churchId) {
        console.error('Ministry Pro purchase missing church_id attribute')
        return new Response(JSON.stringify({ received: true, ignored: 'missing church_id' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        })
      }

      if (eventType === 'INITIAL_PURCHASE' || eventType === 'RENEWAL' || eventType === 'UNCANCELLATION') {
        const periodEnd = event.expiration_at_ms
          ? new Date(event.expiration_at_ms).toISOString()
          : null

        const { data: existing } = await admin
          .from('church_subscriptions')
          .select('id')
          .eq('church_id', churchId)
          .eq('owner_user_id', userId)
          .maybeSingle()

        if (existing) {
          must(await admin.from('church_subscriptions').update({
            status: 'active',
            tier: 'ministry_pro',
            current_period_end: periodEnd,
            revenuecat_product_id: productId,
            revenuecat_transaction_id: transactionId,
          }).eq('id', existing.id), 'church_subscriptions update')
        } else {
          must(await admin.from('church_subscriptions').insert({
            church_id: churchId,
            owner_user_id: userId,
            status: 'active',
            tier: 'ministry_pro',
            current_period_end: periodEnd,
            revenuecat_product_id: productId,
            revenuecat_transaction_id: transactionId,
          }), 'church_subscriptions insert')
        }

        must(await admin.from('churches').update({
          verified: true,
          pro_tier: 'ministry_pro',
        }).eq('id', churchId), 'churches update')
      } else if (eventType === 'EXPIRATION' || isRefund) {
        // Period ended or purchase refunded: end the subscription and remove the badge.
        const update: Record<string, unknown> = { status: 'expired' }
        if (expMs) update.current_period_end = new Date(expMs).toISOString()
        must(await admin.from('church_subscriptions').update(update)
          .eq('church_id', churchId).eq('owner_user_id', userId), 'church_subscriptions update')

        must(await admin.from('churches').update({
          verified: false,
          pro_tier: null,
        }).eq('id', churchId), 'churches update')
      } else if (eventType === 'CANCELLATION' || eventType === 'BILLING_ISSUE') {
        // Voluntary cancellation or billing problem: the subscription and badge stay
        // until the period (or a future grace period) ends; EXPIRATION removes them.
        const endIso = (isBillingProblem && futureGraceIso) || (expMs ? new Date(expMs).toISOString() : null)
        if (endIso) {
          must(await admin.from('church_subscriptions').update({ current_period_end: endIso })
            .eq('church_id', churchId).eq('owner_user_id', userId), 'church_subscriptions update')
        }
      }
    }

    // Sponsored content or featured church (one-time products)
    const days = daysFromProductId(productId)
    if (days) {
      const attrs = event.subscriber_attributes ?? {}
      let targetType: string | null = null
      let targetId: string | null = null

      if (productId.startsWith('featured_church_')) {
        targetType = 'church'
        targetId = getAttribute(attrs, 'church_id')
      } else if (productId.startsWith('sponsor_content_')) {
        targetType = getAttribute(attrs, 'target_type')
        targetId = getAttribute(attrs, 'target_id')
      }

      if (!targetType || !targetId) {
        console.error('Sponsorship purchase missing target attributes', productId, attrs)
        return new Response(JSON.stringify({ received: true, ignored: 'missing target attrs' }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        })
      }

      // One-time products: RevenueCat sends NON_RENEWING_PURCHASE for purchases that
      // won't auto-renew, and INITIAL_PURCHASE for the first purchase of the product.
      if (eventType === 'INITIAL_PURCHASE' || eventType === 'NON_RENEWING_PURCHASE') {
        const { data: existing } = await admin
          .from('sponsorships')
          .select('id')
          .eq('revenuecat_transaction_id', transactionId)
          .maybeSingle()

        if (existing) {
          return new Response(JSON.stringify({ received: true, ignored: 'duplicate' }), {
            status: 200,
            headers: { 'Content-Type': 'application/json' },
          })
        }

        const now = new Date()
        const ends = new Date(now.getTime() + days * 24 * 60 * 60 * 1000)

        must(await admin.from('sponsorships').insert({
          target_type: targetType,
          target_id: targetId,
          sponsor_user_id: userId,
          amount_cents: 0,
          duration_days: days,
          status: 'active',
          starts_at: now.toISOString(),
          ends_at: ends.toISOString(),
          revenuecat_product_id: productId,
          revenuecat_transaction_id: transactionId,
        }), 'sponsorships insert')

        if (targetType === 'church') {
          must(await admin.from('churches').update({
            is_featured: true,
            featured_until: ends.toISOString(),
          }).eq('id', targetId), 'churches update')
        } else {
          const table =
            targetType === 'post' ? 'posts' :
            targetType === 'event' ? 'events' :
            targetType === 'teaching' ? 'teachings' : null

          if (table) {
            must(await admin.from(table).update({
              is_sponsored: true,
              sponsored_until: ends.toISOString(),
            }).eq('id', targetId), `${table} update`)
          }
        }
      }
    }

    return new Response(JSON.stringify({ received: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    })
  } catch (e) {
    console.error('RevenueCat webhook error:', e)
    return new Response(JSON.stringify({ error: (e as Error).message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    })
  }
})
