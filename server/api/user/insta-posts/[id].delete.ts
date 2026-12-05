// DELETE /api/user/insta-posts/:id
import { prisma } from '~/server/utils/prisma'
import { requireUser } from '~/server/utils/auth'
import { requireOwnedRow, requireRouteParam } from '~/server/utils/ownedResource'

export default defineEventHandler(async (event) => {
  const tokenUser = await requireUser(event)
  const id = requireRouteParam(event, 'id')

  await requireOwnedRow(
    () =>
      prisma.userInstaPost.findFirst({
        where: { id, userId: tokenUser.id },
        select: { id: true },
      }),
    'Instagram post not found',
  )

  await prisma.userInstaPost.delete({ where: { id } })
  return { ok: true }
})
