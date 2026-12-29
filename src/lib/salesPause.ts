// Single frontend switch for new Ministry Pro and Sponsored Content sales
// (web Stripe checkout and native RevenueCat / Google Play).
// Set to false to turn sales back on. The server has its own switch in
// supabase/functions/_shared/sales-pause.ts.
export const MINISTRY_SALES_PAUSED = true;

export const SALES_PAUSED_CODE = "SALES_PAUSED";

// Ministry Pro, featured church and sponsored content store products.
// Individual plans (Premium, Plus, Pro) never match.
const PAUSED_PRODUCT_PATTERN = /^(hagion_ministry_(monthly|yearly)|featured_church_\d+_days|sponsor_content_\d+_days)$/;

export function isSalesPausedProduct(productId: string): boolean {
  return MINISTRY_SALES_PAUSED && PAUSED_PRODUCT_PATTERN.test(productId);
}
