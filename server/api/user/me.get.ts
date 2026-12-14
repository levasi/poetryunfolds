// GET /api/user/me
import { prisma } from '~/server/utils/prisma'
import { getUserFromEvent } from '~/server/utils/auth'

export default defineEventHandler(async (event) => {
  // Anonymous visitors get 200 + null (not 401) so every logged-out page load
  // does not log a failed request in the browser console.
  const tokenUser = await getUserFromEvent(event)
  if (!tokenUser) return null
  const row = await prisma.user.findUnique({ where: { id: tokenUser.id } })
  if (!row) return null
  return {
    id: row.id,
    email: row.email,
    name: row.name,
    imageUrl: row.imageUrl,
    role: row.role,
    isPoet: row.isPoet,
    createdAt: row.createdAt,
    hasPassword: row.passwordHash != null,
    poemFontFamily: row.poemFontFamily,
    poemFontSize: row.poemFontSize,
    poemLineHeight: row.poemLineHeight,
    poemLetterSpacing: row.poemLetterSpacing,
    colorScheme: row.colorScheme,
    writeAutosave: row.writeAutosave,
    writeCardFontFamily: row.writeCardFontFamily,
    writeCardFontSize: row.writeCardFontSize,
    writeCardLineHeight: row.writeCardLineHeight,
  }
})
