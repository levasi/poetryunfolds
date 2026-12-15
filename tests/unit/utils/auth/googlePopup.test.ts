import { describe, expect, it } from 'vitest'
import {
  buildGoogleAuthStartUrl,
  createAuthAttemptId,
  GOOGLE_AUTH_MESSAGE_TYPE,
  isGoogleAuthMessage,
  isValidAuthAttemptId,
  renderGoogleAuthPopupHtml,
} from '~/utils/auth/googlePopup'

describe('googlePopup', () => {
  it('creates valid attempt ids and rejects bad ones', () => {
    expect(isValidAuthAttemptId(createAuthAttemptId())).toBe(true)
    expect(isValidAuthAttemptId('short')).toBe(false)
    expect(isValidAuthAttemptId('x'.repeat(20) + '<')).toBe(false)
    expect(isValidAuthAttemptId(undefined)).toBe(false)
  })

  it('builds start urls for redirect and popup flows', () => {
    expect(buildGoogleAuthStartUrl('/account')).toBe('/api/auth/google?redirect=%2Faccount')
    expect(buildGoogleAuthStartUrl('https://evil.test')).toBe('/api/auth/google?redirect=%2F')
    const attempt = 'a'.repeat(32)
    expect(buildGoogleAuthStartUrl('/', attempt)).toBe(
      `/api/auth/google?redirect=%2F&popup=${attempt}`,
    )
  })

  it('validates result messages', () => {
    const attempt = 'b'.repeat(32)
    expect(isGoogleAuthMessage({ type: GOOGLE_AUTH_MESSAGE_TYPE, attempt, ok: true })).toBe(true)
    expect(
      isGoogleAuthMessage({
        type: GOOGLE_AUTH_MESSAGE_TYPE,
        attempt,
        ok: false,
        error: 'google_state',
      }),
    ).toBe(true)
    expect(isGoogleAuthMessage({ type: 'other', attempt, ok: true })).toBe(false)
    expect(isGoogleAuthMessage({ type: GOOGLE_AUTH_MESSAGE_TYPE, attempt, ok: false })).toBe(false)
  })

  it('escapes the popup html payload', () => {
    const html = renderGoogleAuthPopupHtml(
      { type: GOOGLE_AUTH_MESSAGE_TYPE, attempt: 'c'.repeat(32), ok: true },
      'https://example.test/</script><script>alert(1)</script>',
    )
    expect(html).not.toContain('</script><script>alert(1)')
    expect(html).toContain('BroadcastChannel')
  })
})
