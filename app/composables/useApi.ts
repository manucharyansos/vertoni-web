export const useApi = () => {
  const config = useRuntimeConfig()

  const configuredBase = String(config.public.apiBase || '').replace(/\/$/, '')

  const apiBases = Array.from(new Set([
    configuredBase,
    configuredBase.replace(/\/v1$/, ''),
    'https://api.verthoni.com/api',
    'https://api.verthoni.com/api/v1',
  ].filter(Boolean)))

  const endpointVariants = (request: string) => {
    const endpoint = request.startsWith('/') ? request : `/${request}`

    if (endpoint === '/homepage') return ['/homepage', '/home']
    if (endpoint === '/home') return ['/home', '/homepage']

    return [endpoint]
  }

  return async <T = unknown>(request: string, options: any = {}) => {
    let lastError: unknown = null

    for (const baseURL of apiBases) {
      for (const endpoint of endpointVariants(request)) {
        try {
          return await $fetch<T>(endpoint, {
            baseURL,
            headers: {
              Accept: 'application/json',
              ...(options.headers || {}),
            },
            ...options,
          })
        } catch (error: any) {
          lastError = error

          const status = error?.response?.status || error?.statusCode || error?.status
          if (status && ![404, 500, 502, 503].includes(Number(status))) {
            throw error
          }
        }
      }
    }

    throw lastError
  }
}
