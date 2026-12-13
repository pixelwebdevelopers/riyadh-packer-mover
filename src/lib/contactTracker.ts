export type ContactMethod = "phone" | "whatsapp" | "form";

const SESSION_KEY = "rpm_contact_counted";
const LAST_COUNT_KEY = "rpm_last_contact_at";
const VISITOR_ID_KEY = "rpm_vid";
const COOLDOWN_MS = 24 * 60 * 60 * 1000; // 24 hours (1 day)

function getOrCreateVisitorId(): string {
  try {
    const existing = localStorage.getItem(VISITOR_ID_KEY);
    if (existing && existing.length >= 8) return existing;
    const generated =
      typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
    localStorage.setItem(VISITOR_ID_KEY, generated);
    return generated;
  } catch {
    return `anon-${Date.now().toString(36)}`;
  }
}

export function trackContactInteraction(method: ContactMethod, page?: string): void {
  if (typeof window === "undefined") return;

  try {
    // 1. Same-session guard: never count more than once in the same browser session
    if (sessionStorage.getItem(SESSION_KEY) === "1") return;

    // 2. Multi-day cooldown guard: only count again if visitor returns after >= 24 hours
    const lastRaw = localStorage.getItem(LAST_COUNT_KEY);
    if (lastRaw) {
      const lastTs = Number(lastRaw);
      if (Number.isFinite(lastTs) && Date.now() - lastTs < COOLDOWN_MS) {
        sessionStorage.setItem(SESSION_KEY, "1");
        return;
      }
    }

    const visitorId = getOrCreateVisitorId();
    const currentPage = page || window.location.pathname || "/";

    // Mark immediately so rapid clicks or cross-page clicks in this session do not double-count
    sessionStorage.setItem(SESSION_KEY, "1");
    localStorage.setItem(LAST_COUNT_KEY, String(Date.now()));

    const payload = JSON.stringify({
      visitorId,
      method,
      page: currentPage,
    });

    if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
      const blob = new Blob([payload], { type: "application/json" });
      const queued = navigator.sendBeacon("/api/contact-count", blob);
      if (queued) return;
    }

    void fetch("/api/contact-count", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: payload,
      keepalive: true,
    });
  } catch {
    // Ignore storage/network restrictions silently so user navigation is never blocked
  }
}
