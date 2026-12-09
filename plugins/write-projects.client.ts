/**
 * Clear legacy write-projects localStorage and mark the store ready after mount.
 * Wipes write state whenever the signed-in user goes away or changes, so poems
 * never stay visible after logout (or leak into another account on this device).
 */
export default defineNuxtPlugin((nuxtApp) => {
  const store = useWriteProjectsStore()
  const { user } = useAuth()

  watch(
    () => user.value?.id ?? null,
    (id, prev) => {
      if (prev && id !== prev) store.resetForSignOut()
    },
  )

  nuxtApp.hook('app:mounted', () => {
    // Session expired while away: drop the previous account's remembered project.
    if (!user.value) store.resetForSignOut()
    void store.init()
  })
})
