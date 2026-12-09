export interface ConsentState {
  essential: true;
  preferences: boolean;
  analytics: boolean;
  updatedAt: string;
}

export const CONSENT_COOKIE = "malabar_consent";
export const THEME_COOKIE = "malabar_theme";
export const LAST_STOP_COOKIE = "malabar_last_stop";
export const VISITS_COOKIE = "malabar_visits";

export function readCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const parts = document.cookie ? document.cookie.split("; ") : [];
  for (const part of parts) {
    const eq = part.indexOf("=");
    if (eq === -1) continue;
    const key = decodeURIComponent(part.slice(0, eq));
    if (key === name) {
      return decodeURIComponent(part.slice(eq + 1));
    }
  }
  return null;
}

export function writeCookie(name: string, value: string, maxAgeDays = 180): void {
  if (typeof document === "undefined") return;
  const maxAge = maxAgeDays * 86400;
  document.cookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)}; Path=/; Max-Age=${maxAge}; SameSite=Lax`;
}

export function deleteCookie(name: string): void {
  if (typeof document === "undefined") return;
  document.cookie = `${encodeURIComponent(name)}=; Path=/; Max-Age=0; SameSite=Lax`;
}

export function readConsent(): ConsentState | null {
  const raw = readCookie(CONSENT_COOKIE);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Partial<ConsentState>;
    return {
      essential: true,
      preferences: Boolean(parsed.preferences),
      analytics: Boolean(parsed.analytics),
      updatedAt: typeof parsed.updatedAt === "string" ? parsed.updatedAt : new Date().toISOString()
    };
  } catch {
    return null;
  }
}

export function saveConsent(state: Omit<ConsentState, "essential" | "updatedAt">): ConsentState {
  const full: ConsentState = {
    essential: true,
    preferences: state.preferences,
    analytics: state.analytics,
    updatedAt: new Date().toISOString()
  };
  writeCookie(CONSENT_COOKIE, JSON.stringify(full), 180);

  if (!full.preferences) {
    deleteCookie(THEME_COOKIE);
    deleteCookie(LAST_STOP_COOKIE);
  }
  if (!full.analytics) {
    deleteCookie(VISITS_COOKIE);
  } else {
    const current = Number(readCookie(VISITS_COOKIE) || "0");
    writeCookie(VISITS_COOKIE, String((Number.isFinite(current) ? current : 0) + 1), 90);
  }

  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("malabar:consent-updated", { detail: full }));
  }
  return full;
}

export function clearAllOptionalCookies(): void {
  deleteCookie(THEME_COOKIE);
  deleteCookie(LAST_STOP_COOKIE);
  deleteCookie(VISITS_COOKIE);
  deleteCookie(CONSENT_COOKIE);
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("malabar:consent-updated", { detail: null }));
  }
}

export function listAllCookies(): Array<{ name: string; value: string }> {
  if (typeof document === "undefined" || !document.cookie) return [];
  return document.cookie
    .split("; ")
    .filter(Boolean)
    .map((entry) => {
      const idx = entry.indexOf("=");
      if (idx === -1) return { name: entry, value: "" };
      return {
        name: decodeURIComponent(entry.slice(0, idx)),
        value: decodeURIComponent(entry.slice(idx + 1))
      };
    });
}
