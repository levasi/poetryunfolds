/**
 * POST /api/admin/invalidate-cache
 * Admin-only: bust all public Nitro handler caches (home, lists, settings, carousel defaults).
 * Optional body `{ poemSlug?, authorSlug? }` also clears those detail caches.
 */
import { requireAdmin } from '~/server/utils/auth'
import { invalidateCatalogCaches } from '~/server/utils/invalidatePublicCache'

export default defineEventHandler(async (event) => {
  await requireAdmin(event)
  setHeader(event, 'cache-control', 'no-store')

  const body = await readBody(event).catch(() => null)
  const poemSlug =
    body &&
    typeof body === 'object' &&
    typeof (body as { poemSlug?: unknown }).poemSlug === 'string'
      ? (body as { poemSlug: string }).poemSlug
      : undefined
  const authorSlug =
    body &&
    typeof body === 'object' &&
    typeof (body as { authorSlug?: unknown }).authorSlug === 'string'
      ? (body as { authorSlug: string }).authorSlug
      : undefined

  await invalidateCatalogCaches({
    home: true,
    poemsList: true,
    authorsList: true,
    tags: true,
    siteSettings: true,
    carouselDefaults: true,
    poemSlug,
    authorSlug,
  })

  return { ok: true }
})
