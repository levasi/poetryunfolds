export type ShareOrCopyResult = 'shared' | 'copied' | 'cancelled'

/** Prefer Web Share API; fall back to clipboard copy. */
export async function shareOrCopyUrl(opts: {
  title: string
  url: string
}): Promise<ShareOrCopyResult> {
  if (!import.meta.client) return 'cancelled'

  if (typeof navigator.share === 'function') {
    try {
      await navigator.share({ title: opts.title, url: opts.url })
      return 'shared'
    } catch {
      // User cancelled or share failed — fall through to copy.
    }
  }

  try {
    await navigator.clipboard.writeText(opts.url)
    return 'copied'
  } catch {
    return 'cancelled'
  }
}

/** Clipboard-only copy (e.g. share modals). */
export async function copyTextToClipboard(text: string): Promise<boolean> {
  if (!import.meta.client) return false
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    return false
  }
}
