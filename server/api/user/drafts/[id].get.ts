// GET /api/user/drafts/:id — load one draft for `/write`
import { requireUser } from '~/server/utils/auth'
import { loadUserDraft } from '~/server/utils/draftBody'

export default defineEventHandler(async (event) => {
  const tokenUser = await requireUser(event)
  const id = getRouterParam(event, 'id')
  if (!id?.trim()) throw createError({ statusCode: 400, statusMessage: 'Missing id' })
  return loadUserDraft(tokenUser.id, { id })
})
