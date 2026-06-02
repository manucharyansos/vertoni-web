const normalizeBase = (value?: string | null) => {
  if (!value) return "";
  return String(value).trim().replace(/\/+$/, "");
};

const normalizeApiBase = (base?: string | null) => {
  const clean = normalizeBase(base);
  if (!clean) return window.location.hostname === "localhost" ? "http://localhost:8000/api/v1" : "https://backend.verthoni.com/api/v1";
  if (clean.endsWith("/api/v1") || clean.endsWith("/api")) return clean;
  return `${clean}/api/v1`;
};

const getOrCreateId = (key: string, prefix: string) => {
  const existing = localStorage.getItem(key);
  if (existing) return existing;

  const id = `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 12)}`;
  localStorage.setItem(key, id);
  return id;
};

const getSessionId = () => {
  const key = "verthoni_analytics_session_id";
  const timestampKey = "verthoni_analytics_session_seen_at";
  const now = Date.now();
  const lastSeen = Number(sessionStorage.getItem(timestampKey) || 0);
  let sessionId = sessionStorage.getItem(key);

  if (!sessionId || now - lastSeen > 30 * 60 * 1000) {
    sessionId = `s_${now}_${Math.random().toString(36).slice(2, 12)}`;
    sessionStorage.setItem(key, sessionId);
  }

  sessionStorage.setItem(timestampKey, String(now));
  return sessionId;
};

const safeText = (value: string | null | undefined, max = 500) =>
  String(value || "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);

export default defineNuxtPlugin((nuxtApp) => {
  const config = useRuntimeConfig();
  const router = useRouter();
  if (config.public.analyticsEnabled === false) return;

  const apiBase = normalizeApiBase(config.public.apiBase as string);
  const visitorId = getOrCreateId("verthoni_analytics_visitor_id", "v");
  let currentPath = "";
  let pageStartedAt = Date.now();
  let lastPageSentAt = 0;

  const send = (endpoint: "analytics/page-view" | "analytics/event", payload: Record<string, unknown>) => {
    const url = `${apiBase}/${endpoint}`;
    const body = JSON.stringify(payload);

    const isSameOrigin = (() => {
      try {
        return new URL(url).origin === window.location.origin;
      } catch (_) {
        return false;
      }
    })();

    // navigator.sendBeacon sends cross-origin requests with credentials in some
    // browsers. That breaks local CORS. Use it only for same-origin analytics.
    try {
      if (isSameOrigin && navigator.sendBeacon) {
        const blob = new Blob([body], { type: "application/json" });
        const queued = navigator.sendBeacon(url, blob);
        if (queued) return;
      }
    } catch (_) {
      // fallback below
    }

    fetch(url, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body,
      keepalive: true,
      credentials: "omit",
    }).catch(() => {});
  };

  const getLocale = () => {
    const routeLocale = window.location.pathname.split("/").filter(Boolean)[0];
    if (["hy", "ru", "en"].includes(routeLocale)) return routeLocale;

    const storedLocale = localStorage.getItem("i18n_redirected");
    if (storedLocale && ["hy", "ru", "en"].includes(storedLocale)) return storedLocale;

    const documentLocale = document.documentElement.lang;
    if (documentLocale && ["hy", "ru", "en"].includes(documentLocale)) return documentLocale;

    return "hy";
  };

  const commonPayload = () => ({
    visitor_id: visitorId,
    session_id: getSessionId(),
    url: window.location.href,
    path: window.location.pathname + window.location.search,
    locale: getLocale(),
  });

  const sendPageView = () => {
    const now = Date.now();
    const path = window.location.pathname + window.location.search;

    // Avoid double tracking the same route during hydration.
    if (path === currentPath && now - lastPageSentAt < 2000) return;

    currentPath = path;
    pageStartedAt = now;
    lastPageSentAt = now;

    const params = new URLSearchParams(window.location.search);
    const navigation = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
    const loadedMs = navigation ? Math.round(navigation.loadEventEnd || navigation.duration || 0) : undefined;

    send("analytics/page-view", {
      ...commonPayload(),
      title: safeText(document.title, 512),
      referrer: safeText(document.referrer, 2048),
      utm_source: safeText(params.get("utm_source"), 255),
      utm_medium: safeText(params.get("utm_medium"), 255),
      utm_campaign: safeText(params.get("utm_campaign"), 255),
      utm_term: safeText(params.get("utm_term"), 255),
      utm_content: safeText(params.get("utm_content"), 255),
      screen_width: window.screen?.width || undefined,
      screen_height: window.screen?.height || undefined,
      viewport_width: window.innerWidth || undefined,
      viewport_height: window.innerHeight || undefined,
      page_loaded_ms: loadedMs,
      language: navigator.language,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    });
  };

  const sendPageLeave = () => {
    if (!currentPath) return;
    const seconds = Math.max(0, Math.round((Date.now() - pageStartedAt) / 1000));
    if (seconds < 2) return;

    send("analytics/event", {
      ...commonPayload(),
      event_name: "page_leave",
      event_label: currentPath,
      payload: {
        time_on_page_seconds: seconds,
      },
    });
  };

  nuxtApp.hook("page:finish", () => {
    window.setTimeout(sendPageView, 250);
  });

  router.beforeEach((_to, _from, next) => {
    sendPageLeave();
    next();
  });

  document.addEventListener(
    "click",
    (event) => {
      const target = event.target as HTMLElement | null;
      const element = target?.closest("a,button") as HTMLElement | null;
      if (!element) return;

      const href = element instanceof HTMLAnchorElement ? element.href : null;
      const text = safeText(element.getAttribute("aria-label") || element.textContent, 160);

      // Do not fill the database with empty icon clicks.
      if (!href && !text) return;

      send("analytics/event", {
        ...commonPayload(),
        event_name: href ? "link_click" : "button_click",
        event_label: text || href,
        payload: {
          href,
          tag: element.tagName.toLowerCase(),
          id: element.id || null,
          classes: safeText(element.className, 200),
        },
      });
    },
    { capture: true, passive: true },
  );

  window.addEventListener("beforeunload", sendPageLeave);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") sendPageLeave();
  });
});
