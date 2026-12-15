import type { Role } from '~/utils/auth/roles'
import { getFetchErrorMessage } from '~/utils/site/fetchApiError'
import {
  buildGoogleAuthStartUrl,
  createAuthAttemptId,
  GOOGLE_AUTH_CHANNEL,
  GOOGLE_AUTH_POPUP_NAME,
  googleAuthPopupFeatures,
  isGoogleAuthMessage,
  type GoogleAuthMessage,
} from '~/utils/auth/googlePopup'

/** Stop listening for a popup result after this long (user abandoned the popup). */
const GOOGLE_POPUP_TIMEOUT_MS = 10 * 60 * 1000

let stopPendingGoogleAttempt: (() => void) | null = null

// User auth composable
export interface AuthUser {
  id: string
  email: string
  name?: string
  /** Profile photo (e.g. Google avatar after OAuth login) */
  imageUrl?: string | null
  /** Set in DB; JWT refreshed on login */
  role?: Role
  /** User profile flag (DB: User.isPoet) */
  isPoet?: boolean
  createdAt?: string | Date
  poemFontFamily?: string
  poemFontSize?: number
  poemLineHeight?: number
  poemLetterSpacing?: number
  colorScheme?: string
  /** Write page quiet autosave preference (DB: User.writeAutosave) */
  writeAutosave?: boolean
  /** Write page verse-card typeface (DB: User.writeCardFontFamily) */
  writeCardFontFamily?: string
  writeCardFontSize?: number
  writeCardLineHeight?: number
  /** False for Google-only accounts until they set a password */
  hasPassword?: boolean
}

export function useAuth() {
  const user = useState<AuthUser | null>('auth_user', () => null)
  const loading = ref(false)
  /** SSR: forward cookies so /api/user/me matches the client; avoids AppNav hydration mismatch (fragment vs div). */
  const requestFetch = import.meta.server ? useRequestFetch() : null

  async function fetchMe() {
    try {
      const fetcher = requestFetch ?? $fetch
      user.value = await fetcher<AuthUser>('/api/user/me')
    } catch {
      user.value = null
    }
  }

  async function register(email: string, password: string, name?: string) {
    loading.value = true
    try {
      const res = await $fetch<{ ok: boolean; user: AuthUser }>('/api/user/register', {
        method: 'POST',
        body: { email, password, name },
      })
      user.value = res.user
      return { ok: true }
    } catch (err: unknown) {
      return {
        ok: false,
        message: getFetchErrorMessage(err) ?? 'Registration failed',
      }
    } finally {
      loading.value = false
    }
  }

  async function login(email: string, password: string) {
    loading.value = true
    try {
      const res = await $fetch<{ ok: boolean; user: AuthUser }>('/api/user/login', {
        method: 'POST',
        body: { email, password },
      })
      user.value = res.user
      return { ok: true }
    } catch (err: unknown) {
      return {
        ok: false,
        message: getFetchErrorMessage(err) ?? 'Login failed',
      }
    } finally {
      loading.value = false
    }
  }

  async function logout() {
    await $fetch('/api/user/logout', { method: 'POST' })
    user.value = null
    await navigateTo('/')
  }

  const isLoggedIn = computed(() => user.value !== null)

  /**
   * Google OAuth in a popup window; on success the session cookie is set, the user is
   * reloaded and we navigate to `redirectPath`. Falls back to a full-page redirect when
   * the popup is blocked (or on the server).
   */
  function loginWithGoogle(
    redirectPath = '/',
    options: { onError?: (error: string) => void } = {},
  ) {
    const path = redirectPath.startsWith('/') ? redirectPath : '/'
    if (!import.meta.client) return navigateTo(buildGoogleAuthStartUrl(path), { external: true })

    stopPendingGoogleAttempt?.()
    const attempt = createAuthAttemptId()
    const popup = window.open(
      buildGoogleAuthStartUrl(path, attempt),
      GOOGLE_AUTH_POPUP_NAME,
      googleAuthPopupFeatures(),
    )
    if (!popup) {
      window.location.assign(buildGoogleAuthStartUrl(path))
      return
    }
    popup.focus()

    let channel: BroadcastChannel | null = null
    let timer: ReturnType<typeof setTimeout> | null = null

    const stop = () => {
      window.removeEventListener('message', onWindowMessage)
      channel?.close()
      channel = null
      if (timer) clearTimeout(timer)
      timer = null
      if (stopPendingGoogleAttempt === stop) stopPendingGoogleAttempt = null
    }

    const handle = async (data: unknown) => {
      if (!isGoogleAuthMessage(data) || data.attempt !== attempt) return
      stop()
      const message: GoogleAuthMessage = data
      if (message.ok) {
        await fetchMe()
        await navigateTo(path)
      } else {
        options.onError?.(message.error)
      }
    }

    function onWindowMessage(event: MessageEvent) {
      if (event.origin !== window.location.origin) return
      void handle(event.data)
    }

    window.addEventListener('message', onWindowMessage)
    if (typeof BroadcastChannel !== 'undefined') {
      channel = new BroadcastChannel(GOOGLE_AUTH_CHANNEL)
      channel.onmessage = (event) => void handle(event.data)
    }
    timer = setTimeout(stop, GOOGLE_POPUP_TIMEOUT_MS)
    stopPendingGoogleAttempt = stop
  }

  return { user, loading, isLoggedIn, fetchMe, register, login, logout, loginWithGoogle }
}
