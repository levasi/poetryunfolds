import { slugify } from '~/utils/poem/slug'
import { prisma } from '~/server/utils/prisma'

export {
  slugify,
  foldSlugDiacritics,
  uniqueSlug,
  estimateReadingTime,
  extractExcerpt,
} from '~/utils/poem/slug'

/**
 * Pick a per-user unique draft slug from a title (`base`, `base-2`, …).
 * Pass `excludeId` when updating so the draft can keep its current slug.
 */
export async function ensureUniqueDraftSlug(
  userId: string,
  title: string,
  excludeId?: string,
): Promise<string> {
  const base = slugify(title) || 'proiect'
  const rows = await prisma.userPoemDraft.findMany({
    where: {
      userId,
      ...(excludeId ? { id: { not: excludeId } } : {}),
    },
    select: { slug: true },
  })
  const taken = new Set(rows.map((r) => r.slug).filter(Boolean))
  if (!taken.has(base)) return base
  let n = 2
  while (taken.has(`${base}-${n}`)) n++
  return `${base}-${n}`
}
