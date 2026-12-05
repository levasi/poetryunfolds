/** Romanian (and related) diacritics → ASCII for URL slugs. */
const DIACRITIC_MAP: Record<string, string> = {
  ă: 'a',
  â: 'a',
  î: 'i',
  ș: 's',
  ş: 's',
  ț: 't',
  ţ: 't',
  á: 'a',
  à: 'a',
  é: 'e',
  è: 'e',
  í: 'i',
  ó: 'o',
  ö: 'o',
  ú: 'u',
  ü: 'u',
}

export function foldSlugDiacritics(s: string): string {
  let out = ''
  for (const ch of s.toLowerCase()) {
    out += DIACRITIC_MAP[ch] ?? ch
  }
  return out
}

/** URL-safe kebab slug; folds Romanian diacritics first. */
export function slugify(text: string): string {
  return foldSlugDiacritics(text)
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

/** Append a short random suffix to ensure uniqueness when needed. */
export function uniqueSlug(text: string): string {
  const base = slugify(text)
  const suffix = Math.random().toString(36).slice(2, 7)
  return `${base || 'item'}-${suffix}`
}

/** Estimate reading time in seconds (average 200 wpm). */
export function estimateReadingTime(content: string): number {
  const words = content.trim().split(/\s+/).filter(Boolean).length
  return Math.ceil((words / 200) * 60)
}

/** Extract excerpt: first N non-empty lines. */
export function extractExcerpt(content: string, lines = 2): string {
  return content
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .slice(0, lines)
    .join('\n')
}
