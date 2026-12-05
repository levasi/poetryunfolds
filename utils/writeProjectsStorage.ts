/** Remembers only which project/draft was active — not full project payloads. */
export const WRITE_ACTIVE_KEY = 'poetry-unfolds-write-active-v1'
export const WRITE_FOLDER_COLLAPSE_KEY = 'poetry-unfolds-write-folder-collapse-v1'
export const WRITE_PROJECT_ORDER_KEY = 'poetry-unfolds-write-project-order-v1'

export type WriteActivePreference = {
  token: string
  name: string
}

export function readActivePreference(): WriteActivePreference | null {
  if (!import.meta.client) return null
  try {
    const raw = localStorage.getItem(WRITE_ACTIVE_KEY)
    if (!raw || !raw.trim()) return null
    const trimmed = raw.trim()
    if (trimmed === 'project-default') return null
    // Legacy: plain token string
    if (!trimmed.startsWith('{')) {
      return { token: trimmed, name: '' }
    }
    const parsed = JSON.parse(trimmed) as { token?: unknown; name?: unknown }
    const token = typeof parsed.token === 'string' ? parsed.token.trim() : ''
    if (!token || token === 'project-default') return null
    const name = typeof parsed.name === 'string' ? parsed.name.trim() : ''
    return { token, name }
  } catch {
    return null
  }
}

export function writeActivePreference(token: string, name: string) {
  if (!import.meta.client) return
  try {
    localStorage.setItem(WRITE_ACTIVE_KEY, JSON.stringify({ token, name }))
  } catch {
    /* ignore */
  }
}

export function clearActivePreferenceStorage() {
  if (!import.meta.client) return
  try {
    localStorage.removeItem(WRITE_ACTIVE_KEY)
  } catch {
    /* ignore */
  }
}

export function readCollapsedFolders(): Set<string> {
  if (!import.meta.client) return new Set()
  try {
    const raw = localStorage.getItem(WRITE_FOLDER_COLLAPSE_KEY)
    if (!raw) return new Set()
    const parsed = JSON.parse(raw) as unknown
    if (!Array.isArray(parsed)) return new Set()
    return new Set(parsed.filter((x): x is string => typeof x === 'string'))
  } catch {
    return new Set()
  }
}

export function writeCollapsedFolders(ids: Set<string>) {
  if (!import.meta.client) return
  try {
    localStorage.setItem(WRITE_FOLDER_COLLAPSE_KEY, JSON.stringify([...ids]))
  } catch {
    /* ignore */
  }
}

function projectOrderStorageKey(userId?: string | null): string {
  return userId ? `${WRITE_PROJECT_ORDER_KEY}:${userId}` : WRITE_PROJECT_ORDER_KEY
}

export function readProjectOrder(userId?: string | null): string[] {
  if (!import.meta.client) return []
  try {
    const raw = localStorage.getItem(projectOrderStorageKey(userId))
    if (!raw) return []
    const parsed = JSON.parse(raw) as unknown
    if (!Array.isArray(parsed)) return []
    return parsed.filter((x): x is string => typeof x === 'string' && x.length > 0)
  } catch {
    return []
  }
}

export function writeProjectOrder(order: string[], userId?: string | null) {
  if (!import.meta.client) return
  try {
    localStorage.setItem(projectOrderStorageKey(userId), JSON.stringify(order))
  } catch {
    /* ignore */
  }
}
