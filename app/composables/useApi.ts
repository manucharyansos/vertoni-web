const normalizeBase = (value?: string | null) => {
  if (!value) return "";
  return String(value).trim().replace(/\/+$/, "");
};

const isLoopbackBase = (base: string) =>
  /^https?:\/\/(localhost|127\.0\.0\.1|0\.0\.0\.0)(:|\/|$)/i.test(base);

const isLocalRuntime = () => {
  if (import.meta.dev) return true;
  if (!import.meta.client) return false;
  return ["localhost", "127.0.0.1", "0.0.0.0"].includes(window.location.hostname);
};

const withApiVariants = (base: string) => {
  const clean = normalizeBase(base);
  if (!clean) return [];

  if (clean.endsWith("/api/v1")) {
    return [clean, clean.replace(/\/v1$/, "")];
  }

  if (clean.endsWith("/api")) {
    return [`${clean}/v1`, clean];
  }

  return [`${clean}/api/v1`, `${clean}/api`];
};

export const useApi = () => {
  const config = useRuntimeConfig();
  const { locale } = useI18n();

  const configuredBase = normalizeBase(
    config.public.apiBase || "https://backend.verthoni.com/api/v1",
  );

  const productionBases = [
    configuredBase,
    "https://backend.verthoni.com/api/v1",
    "https://backend.verthoni.com/api",
    "https://api.verthoni.com/api/v1",
    "https://api.verthoni.com/api",
    "https://verthoni.com/api/v1",
    "https://verthoni.com/api",
  ];

  const apiBases = Array.from(
    new Set(productionBases.flatMap((base) => withApiVariants(base))),
  ).filter((base) => isLocalRuntime() || !isLoopbackBase(base));

  const endpointVariants = (request: string) => {
    const endpoint = request.startsWith("/") ? request : `/${request}`;

    if (endpoint === "/homepage") return ["/homepage", "/home"];
    if (endpoint === "/home") return ["/home", "/homepage"];

    return [endpoint];
  };

  return async <T = unknown>(request: string, options: any = {}) => {
    let lastError: unknown = null;

    for (const baseURL of apiBases) {
      for (const endpoint of endpointVariants(request)) {
        try {
          const optionQuery = options.query || options.params || {};

          return await $fetch<T>(endpoint, {
            baseURL,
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

          const status =
            error?.response?.status || error?.statusCode || error?.status;

          if (status && ![404, 500, 502, 503].includes(Number(status))) {
            throw error;
          }
        }
      }
    }

    throw lastError;
  };
};
