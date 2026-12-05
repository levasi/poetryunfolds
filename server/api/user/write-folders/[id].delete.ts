// DELETE /api/user/write-folders/:id — delete folder; drafts become unfiled
import { prisma } from '~/server/utils/prisma'
import { requireUser } from '~/server/utils/auth'
import { requireOwnedRow, requireRouteParam } from '~/server/utils/ownedResource'

export default defineEventHandler(async (event) => {
  const tokenUser = await requireUser(event)
  const id = requireRouteParam(event, 'id')

  await requireOwnedRow(
    () =>
      prisma.userWriteFolder.findFirst({
        where: { id, userId: tokenUser.id },
        select: { id: true },
      }),
    'Folder not found',
  )

  await prisma.userWriteFolder.delete({ where: { id } })
  return { ok: true }
})
