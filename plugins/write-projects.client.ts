/** Mark the write store ready after mount; wipe it when the signed-in user changes. */
export default defineNuxtPlugin((nuxtApp) => {
  const store = useWriteProjectsStore()
  const { user } = useAuth()

  watch(
    () => user.value?.id,
    (id, prev) => {
      if (prev && id !== prev) store.resetForSignOut()
    },
  )

  nuxtApp.hook('app:mounted', () => {
    void store.init()
  })
})
