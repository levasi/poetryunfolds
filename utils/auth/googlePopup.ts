/**
 * Contract between the Google OAuth popup (callback response) and the page that opened it.
 * Safe to import from both server and client code.
 */

/** BroadcastChannel name: works even when Google's COOP header severs `window.opener`. */
export const GOOGLE_AUTH_CHANNEL = 'pu-google-auth'

export const GOOGLE_AUTH_MESSAGE_TYPE = 'pu:google-auth'

/** Window name, so a second click focuses the existing popup instead of opening another. */
export const GOOGLE_AUTH_POPUP_NAME = 'pu-google-signin'

/**
 * Each popup sign-in carries a random attempt id (URL -> cookie -> result message), so a tab
 * only acts on the result of the attempt it started: not another tab's, not a stale one.
 */
export type GoogleAuthMessage =
  | { type: typeof GOOGLE_AUTH_MESSAGE_TYPE; attempt: string; ok: true }
  | { type: typeof GOOGLE_AUTH_MESSAGE_TYPE; attempt: string; ok: false; error: string }

const ATTEMPT_ID_PATTERN = /^[A-Za-z0-9_-]{16,64}$/

export function isValidAuthAttemptId(value: unknown): value is string {
  return typeof value === 'string' && ATTEMPT_ID_PATTERN.test(value)
}

export function createAuthAttemptId(): string {
  const bytes = new Uint8Array(16)
  crypto.getRandomValues(bytes)
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')
}

export function isGoogleAuthMessage(value: unknown): value is GoogleAuthMessage {
  if (!value || typeof value !== 'object') return false
  const message = value as Record<string, unknown>
  if (message.type !== GOOGLE_AUTH_MESSAGE_TYPE) return false
  if (!isValidAuthAttemptId(message.attempt)) return false
  return message.ok === true || (message.ok === false && typeof message.error === 'string')
}

/** `attempt` set: popup flow for that attempt. Omitted: full-page redirect flow. */
export function buildGoogleAuthStartUrl(redirect: string, attempt?: string): string {
  const params = new URLSearchParams()
  params.set('redirect', redirect.startsWith('/') ? redirect : '/')
  if (attempt) params.set('popup', attempt)
  return `/api/auth/google?${params.toString()}`
}

/** Centered popup sized for Google's account chooser. */
export function googleAuthPopupFeatures(): string {
  const width = 500
  const height = 640
  const left = Math.max(0, Math.round(window.screenX + (window.outerWidth - width) / 2))
  const top = Math.max(0, Math.round(window.screenY + (window.outerHeight - height) / 2))
  return `popup=yes,width=${width},height=${height},left=${left},top=${top}`
}

/**
 * HTML the callback returns inside the popup: posts the result to the opener (and over
 * BroadcastChannel), then closes. If it cannot close, it falls back to `fallbackUrl`.
 */
export function renderGoogleAuthPopupHtml(message: GoogleAuthMessage, fallbackUrl: string): string {
  const payload = JSON.stringify(message).replace(/</g, '\\u003c')
  const fallback = JSON.stringify(fallbackUrl).replace(/</g, '\\u003c')
  const channel = JSON.stringify(GOOGLE_AUTH_CHANNEL)
  return `<!DOCTYPE html>
<html><head><meta charset="utf-8"><title>Signing in…</title><meta name="robots" content="noindex"></head>
<body style="font-family:system-ui,sans-serif;text-align:center;padding:3rem 1rem;color:#444">
<p>You can close this window.</p>
<script>
(function () {
  var msg = ${payload};
  try { if (window.opener) window.opener.postMessage(msg, window.location.origin); } catch (e) {}
  try { var bc = new BroadcastChannel(${channel}); bc.postMessage(msg); bc.close(); } catch (e) {}
  setTimeout(function () {
    window.close();
    setTimeout(function () { window.location.replace(${fallback}); }, 300);
  }, 50);
})();
</script>
</body></html>`
}
