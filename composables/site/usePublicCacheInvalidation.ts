import type { Poem } from '~/composables/reader/usePoems'
import { isStaffRole } from '~/utils/auth/roles'

/** Staff-only: bust public Nitro caches and clear client feed state after catalog edits. */
export function usePublicCacheInvalidation() {
  const { user } = useAuth()

  async function invalidatePublicCachesIfStaff(opts?: { poemSlug?: string; authorSlug?: string }) {
    if (!isStaffRole(user.value?.role)) return
    await $fetch('/api/admin/invalidate-cache', {
      method: 'POST',
      body: {
        ...(opts?.poemSlug ? { poemSlug: opts.poemSlug } : {}),
        ...(opts?.authorSlug ? { authorSlug: opts.authorSlug } : {}),
      },
    })
    useState<Poem[]>('home-for-you-poems', () => []).value = []
    useState<Poem[]>('discover-newest-poems', () => []).value = []
  }

  return { invalidatePublicCachesIfStaff }
}
