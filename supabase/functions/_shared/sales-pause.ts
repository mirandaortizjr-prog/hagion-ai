// Single server switch for new Ministry Pro and Sponsored Content checkouts.
// Set to false and redeploy create-church-pro-checkout and
// create-sponsorship-checkout to turn sales back on.
export const MINISTRY_SALES_PAUSED = true

export function salesPausedResponse(corsHeaders: Record<string, string>) {
  return new Response(
    JSON.stringify({
      error: 'New purchases are paused. Coming soon.',
      code: 'SALES_PAUSED',
    }),
    { status: 503, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
  )
}
