const GOOGLE_ERROR_KEYS: Record<string, string> = {
  google_denied: 'auth.googleErrorDenied',
  google_config: 'auth.googleErrorConfig',
  google_invalid: 'auth.googleErrorInvalid',
  google_state: 'auth.googleErrorState',
  google_token: 'auth.googleErrorToken',
  google_profile: 'auth.googleErrorProfile',
  google_unverified: 'auth.googleErrorUnverified',
}

/** Shared Google OAuth config + error query handling for login/signup pages. */
export async function useGoogleAuthPage() {
  const { t } = useI18n()
  const { isLoggedIn, loginWithGoogle } = useAuth()
  const route = useRoute()
  const router = useRouter()

  const { data: googleConfig } = await useFetch<{ enabled: boolean }>('/api/auth/google-config', {
    key: 'auth-google-config',
    getCachedData: () => undefined,
  })
  const googleEnabled = computed(() => googleConfig.value?.enabled ?? false)

  if (isLoggedIn.value) await navigateTo('/')

  const googleError = computed(() => {
    const e = route.query.error
    if (typeof e !== 'string' || !e.startsWith('google')) return ''
    return t(GOOGLE_ERROR_KEYS[e] ?? 'auth.googleErrorGeneric')
  })

  function startGoogle() {
    const redirect = (route.query.redirect as string) || '/'
    const query = { ...route.query }
    if ('error' in query) {
      delete query.error
      void router.replace({ query })
    }
    loginWithGoogle(redirect.startsWith('/') ? redirect : '/', {
      onError: (error) => void router.replace({ query: { ...query, error } }),
    })
  }

  return { googleEnabled, googleError, startGoogle }
}
