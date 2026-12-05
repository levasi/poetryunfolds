/** Prefer configured public app URL unless it points at localhost. */
export function useSiteOrigin() {
  const config = useRuntimeConfig()
  const requestUrl = useRequestURL()

  const siteOrigin = computed(() => {
    const configuredOrigin = String(config.public.appUrl || '')
    return configuredOrigin && !configuredOrigin.includes('localhost')
      ? configuredOrigin
      : requestUrl.origin || configuredOrigin
  })

  function canonicalUrl(path: string) {
    return new URL(path.startsWith('/') ? path : `/${path}`, siteOrigin.value).href
  }

  return { siteOrigin, canonicalUrl }
}
