/** Full-screen loading overlay during client-side route changes. */
export default defineNuxtPlugin((nuxtApp) => {
  const isLoading = useState('page-loading', () => false)
  let showTimer: ReturnType<typeof setTimeout> | null = null
  let isFirstNavigation = true

  const clearShowTimer = () => {
    if (showTimer) {
      clearTimeout(showTimer)
      showTimer = null
    }
  }

  const startLoading = () => {
    clearShowTimer()
    showTimer = setTimeout(() => {
      isLoading.value = true
      showTimer = null
    }, 120)
  }

  const stopLoading = () => {
    clearShowTimer()
    isLoading.value = false
  }

  const router = useRouter()
  router.beforeEach((to, from) => {
    if (isFirstNavigation) return
    // Query-only updates on the same page (e.g. carousel ?slug=) must not remount the overlay.
    if (from.path === to.path) return
    startLoading()
  })

  router.afterEach(() => {
    isFirstNavigation = false
    stopLoading()
  })

  nuxtApp.hook('app:error', stopLoading)
})
