const normalizeBase = (value?: string | null) => {
  if (!value) return "";
  return String(value).trim().replace(/\/+$/, "");
};

const isLoopbackHost = (host?: string | null) =>
  ["localhost", "127.0.0.1", "0.0.0.0"].includes(String(host || "").toLowerCase());

const isLocalRuntime = () => {
  if (import.meta.dev) return true;
  if (!import.meta.client) return false;
  return isLoopbackHost(window.location.hostname);
};

const defaultProductionBase = "https://backend.verthoni.com/api/v1";
const defaultLocalBase = "http://localhost:8000/api/v1";

const normalizeApiBase = (base?: string | null) => {
  const clean = normalizeBase(base);
  if (!clean) return "";
  if (clean.endsWith("/api/v1") || clean.endsWith("/api")) return clean;
  return `${clean}/api/v1`;
};

const endpointVariants = (request: string) => {
  const endpoint = request.startsWith("/") ? request : `/${request}`;

  if (endpoint === "/homepage") return ["/homepage", "/home"];
  if (endpoint === "/home") return ["/home", "/homepage"];

  return [endpoint];
};

export const useApi = () => {
  const config = useRuntimeConfig();
  const { locale } = useI18n();

  const configuredBase = normalizeApiBase(config.public.apiBase as string);
  const baseURL =
    configuredBase || (isLocalRuntime() ? defaultLocalBase : defaultProductionBase);

  const safeBaseURL =
    !isLocalRuntime() && /^https?:\/\/(localhost|127\.0\.0\.1|0\.0\.0\.0)(:|\/|$)/i.test(baseURL)
      ? defaultProductionBase
      : baseURL;

  return async <T = unknown>(request: string, options: any = {}) => {
    const optionQuery = options.query || options.params || {};
    let lastError: unknown = null;

    for (const endpoint of endpointVariants(request)) {
      try {
        return await $fetch<T>(endpoint, {
          baseURL: safeBaseURL,
          timeout: options.timeout ?? 10000,
          retry: options.retry ?? 0,
          headers: {
            Accept: "application/json",
            ...(options.headers || {}),
          },
          ...options,
          query: {
            locale: locale.value || "hy",
            ...optionQuery,
          },
        });
      } catch (error: any) {
        lastError = error;
        const status = error?.response?.status || error?.statusCode || error?.status;

        // Only homepage has a legacy endpoint fallback. Do not try old domains or
        // unrelated API roots: that is what made category pages wait forever.
        if (Number(status) !== 404) break;
      }
    }

    throw lastError;
  };
};
