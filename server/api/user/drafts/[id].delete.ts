// DELETE /api/user/drafts/:id — delete a draft
import { prisma } from '~/server/utils/prisma'
import { requireUser } from '~/server/utils/auth'
import { requireOwnedRow, requireRouteParam } from '~/server/utils/ownedResource'

export default defineEventHandler(async (event) => {
  const tokenUser = await requireUser(event)
  const id = requireRouteParam(event, 'id')

  await requireOwnedRow(
    () =>
      prisma.userPoemDraft.findFirst({
        where: { id, userId: tokenUser.id },
        select: { id: true },
      }),
    'Draft not found',
  )

  await prisma.userPoemDraft.delete({ where: { id } })
  return { ok: true }
})
