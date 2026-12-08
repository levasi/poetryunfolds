import type { AuthUser } from '~/composables/auth/useAuth'
import { DEFAULT_COLOR_SCHEME, isColorSchemeId, type ColorSchemeId } from '~/utils/site/colorScheme'

const STORAGE_KEY = 'ph-color-scheme'
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365

function schemeFromUser(u: AuthUser | null): ColorSchemeId | null {
  if (!u?.colorScheme || !isColorSchemeId(u.colorScheme)) return null
  return u.colorScheme
}

function readLocalStorage(): ColorSchemeId | null {
  if (!import.meta.client) return null
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw && isColorSchemeId(raw)) return raw
  } catch {
    /* ignore quota / private mode */
  }
  return null
}

export function useColorScheme() {
  const { user, isLoggedIn } = useAuth()
  const cookie = useCookie<string | null>(STORAGE_KEY, {
    maxAge: COOKIE_MAX_AGE,
    sameSite: 'lax',
    path: '/',
  })

  const scheme = useState<ColorSchemeId>('color_scheme', () => {
    if (cookie.value && isColorSchemeId(cookie.value)) return cookie.value
    return DEFAULT_COLOR_SCHEME
  })

  useHead({
    htmlAttrs: {
      'data-color-scheme': () => scheme.value,
    },
  })

  function persist(id: ColorSchemeId) {
    scheme.value = id
    cookie.value = id
    if (!import.meta.client) return
    document.documentElement.setAttribute('data-color-scheme', id)
    try {
      localStorage.setItem(STORAGE_KEY, id)
    } catch {
      /* ignore quota / private mode */
    }
  }

  function applyScheme(id: ColorSchemeId) {
    persist(id)
    scheduleSaveToAccount()
  }

  /** Prefer account → cookie → localStorage (migrate into cookie for next SSR). */
  function syncFromUserOrLocal() {
    const fromUser = schemeFromUser(user.value)
    if (fromUser) {
      persist(fromUser)
      return
    }

    if (cookie.value && isColorSchemeId(cookie.value)) {
      persist(cookie.value)
      return
    }

    const fromStorage = readLocalStorage()
    if (fromStorage) {
      persist(fromStorage)
      return
    }

    persist(DEFAULT_COLOR_SCHEME)
  }

  function hydrate() {
    syncFromUserOrLocal()
  }

  let saveTimer: ReturnType<typeof setTimeout> | null = null
  async function saveToAccount() {
    if (!isLoggedIn.value) return
    try {
      await $fetch('/api/user/me/preferences', {
        method: 'PATCH',
        body: { colorScheme: scheme.value },
      })
      if (user.value) {
        user.value = { ...user.value, colorScheme: scheme.value }
      }
    } catch {
      /* ignore */
    }
  }

  function scheduleSaveToAccount() {
    if (!isLoggedIn.value) return
    if (saveTimer) clearTimeout(saveTimer)
    saveTimer = setTimeout(() => {
      saveTimer = null
      void saveToAccount()
    }, 450)
  }

  watch(
    () => user.value,
    () => {
      syncFromUserOrLocal()
    },
    { immediate: true },
  )

  return { scheme, applyScheme, hydrate, syncFromUserOrLocal }
}
