import type { H3Event } from 'h3'

/** Require a non-empty route param. */
export function requireRouteParam(event: H3Event, name: string): string {
  const value = getRouterParam(event, name)
  if (!value?.trim()) {
    throw createError({ statusCode: 400, statusMessage: `Missing ${name}` })
  }
  return value.trim()
}

/** Run a finder and throw 404 when no row is returned. */
export async function requireOwnedRow<T>(
  load: () => Promise<T | null>,
  notFoundMessage = 'Not found',
): Promise<T> {
  const row = await load()
  if (!row) throw createError({ statusCode: 404, statusMessage: notFoundMessage })
  return row
}
