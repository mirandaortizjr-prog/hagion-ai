// Authorizes cron-only functions: the caller must present either the service
// role key as a Bearer token, or the x-cron-secret header matching the
// story_cron_secret row in public.internal_cron_config.

function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

// deno-lint-ignore no-explicit-any
export async function isAuthorizedCronCall(req: Request, serviceClient: any, serviceRoleKey: string): Promise<boolean> {
  const authHeader = req.headers.get("Authorization") ?? "";
  if (serviceRoleKey && authHeader.startsWith("Bearer ")) {
    if (safeEqual(authHeader.slice(7).trim(), serviceRoleKey)) return true;
  }

  const provided = req.headers.get("x-cron-secret");
  if (!provided) return false;

  const { data, error } = await serviceClient
    .from("internal_cron_config")
    .select("value")
    .eq("key", "story_cron_secret")
    .maybeSingle();
  if (error || !data?.value) {
    if (error) console.error("cron secret lookup failed:", error.message);
    return false;
  }
  return safeEqual(provided, data.value);
}
