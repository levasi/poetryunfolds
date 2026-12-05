// GET /api/user/drafts/by-slug/:slug — load one draft for `/write/<slug>`
import { requireUser } from '~/server/utils/auth'
import { loadUserDraft } from '~/server/utils/draftBody'

export default defineEventHandler(async (event) => {
  const tokenUser = await requireUser(event)
  const slug = getRouterParam(event, 'slug')
  if (!slug?.trim()) throw createError({ statusCode: 400, statusMessage: 'Missing slug' })
  return loadUserDraft(tokenUser.id, { slug: slug.trim() })
})
