// Daily AI message limits. The server enforces them (check_and_increment_message_count);
// these copies only drive what the app displays.
export const DAILY_MESSAGE_LIMITS: Record<string, number> = {
  free: 5,
  premium: 25,
  premium_plus: 40,
  pro: 100,
};

export function dailyLimitFor(tier?: string | null): number {
  return DAILY_MESSAGE_LIMITS[tier ?? "free"] ?? DAILY_MESSAGE_LIMITS.free;
}

type Lang = "en" | "es";

export const DAILY_LIMIT_TITLE: Record<Lang, string> = {
  en: "Daily message limit reached",
  es: "Límite diario de mensajes alcanzado",
};

export const DAILY_LIMIT_MESSAGE: Record<Lang, string> = {
  en: "You've used all of today's AI messages for your plan. Your limit resets 24 hours after your first message of the day.",
  es: "Usaste todos los mensajes de IA de hoy de tu plan. Tu límite se reinicia 24 horas después de tu primer mensaje del día.",
};

export interface ChatLimitInfo {
  /** true when the user's daily plan limit was hit; false for a temporary "too many requests". */
  daily: boolean;
  tier: string | null;
  limit: number | null;
}

/** Reads a 429 response from the chat function. */
export async function readChatLimit(response: Response): Promise<ChatLimitInfo> {
  const body = await response.json().catch(() => null);
  return {
    daily: body?.code === "daily_limit",
    tier: typeof body?.tier === "string" ? body.tier : null,
    limit: typeof body?.limit === "number" ? body.limit : null,
  };
}

/** Title and description to show for a 429 from the chat function. */
export function chatLimitToast(info: ChatLimitInfo, language: string) {
  const lang: Lang = language === "es" ? "es" : "en";
  if (info.daily) {
    return { title: DAILY_LIMIT_TITLE[lang], description: DAILY_LIMIT_MESSAGE[lang] };
  }
  return lang === "es"
    ? { title: "Demasiadas solicitudes", description: "Espera un momento e inténtalo de nuevo." }
    : { title: "Too many requests", description: "Please wait a moment and try again." };
}

/** Whether a higher plan exists for a user who hit the daily limit. */
export function canUpgradeFrom(tier?: string | null): boolean {
  return tier !== "pro";
}
