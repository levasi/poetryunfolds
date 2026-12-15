// GET /api/auth/google/callback — OAuth redirect from Google
import { UserRole } from '@prisma/client'
import type { H3Event } from 'h3'
import { deleteCookie, getCookie, getQuery, sendRedirect, setHeader } from 'h3'
import { prisma } from '~/server/utils/prisma'
import { setSessionCookie, signUserToken, USER_TOKEN_COOKIE } from '~/server/utils/auth'
import { exchangeGoogleCode, fetchGoogleUserInfo } from '~/server/utils/googleOAuth'
import { normalizeRole } from '~/utils/auth/roles'
import { getAppBaseUrl } from '~/server/utils/appBaseUrl'
import { getGoogleOAuthCredentials } from '~/server/utils/googleOAuthConfig'
import {
  GOOGLE_AUTH_MESSAGE_TYPE,
  isValidAuthAttemptId,
  renderGoogleAuthPopupHtml,
} from '~/utils/auth/googlePopup'

const STATE_COOKIE = 'oauth_google_state'
const REDIRECT_COOKIE = 'oauth_google_redirect'
const POPUP_COOKIE = 'oauth_google_popup'

/** Popup flow: hand the result to the opener and close. Redirect flow: plain 302. */
function finish(event: H3Event, popupAttempt: string | null, path: string, error?: string) {
  const url = `${getAppBaseUrl(event)}${error ? `/login?error=${error}` : path}`
  if (!popupAttempt) return sendRedirect(event, url, 302)
  setHeader(event, 'Content-Type', 'text/html; charset=utf-8')
  setHeader(event, 'Cache-Control', 'no-store')
  return renderGoogleAuthPopupHtml(
    error
      ? { type: GOOGLE_AUTH_MESSAGE_TYPE, attempt: popupAttempt, ok: false, error }
      : { type: GOOGLE_AUTH_MESSAGE_TYPE, attempt: popupAttempt, ok: true },
    url,
  )
}

export default defineEventHandler(async (event) => {
  const popupRaw = getCookie(event, POPUP_COOKIE)
  deleteCookie(event, POPUP_COOKIE, { path: '/' })
  const popupAttempt = isValidAuthAttemptId(popupRaw) ? popupRaw : null
  const fail = (error: string) => finish(event, popupAttempt, '/', error)

  const { clientId, clientSecret } = getGoogleOAuthCredentials()
  if (!clientId || !clientSecret) {
    return fail('google_config')
  }

  const q = getQuery(event)
  if (q.error) {
    return fail('google_denied')
  }

  const code = typeof q.code === 'string' ? q.code : ''
  const state = typeof q.state === 'string' ? q.state : ''
  if (!code || !state) {
    return fail('google_invalid')
  }

  const cookieState = getCookie(event, STATE_COOKIE)
  deleteCookie(event, STATE_COOKIE, { path: '/' })
  if (!cookieState || cookieState !== state) {
    return fail('google_state')
  }

  const redirectRaw = getCookie(event, REDIRECT_COOKIE)
  deleteCookie(event, REDIRECT_COOKIE, { path: '/' })
  let redirectPath = '/'
  if (redirectRaw) {
    try {
      const decoded = decodeURIComponent(redirectRaw)
      if (decoded.startsWith('/')) redirectPath = decoded
    } catch {
      /* ignore */
    }
  }

  const redirectUri = `${getAppBaseUrl(event)}/api/auth/google/callback`

  let accessToken: string
  try {
    const tokens = await exchangeGoogleCode({
      code,
      clientId,
      clientSecret,
      redirectUri,
    })
    accessToken = tokens.access_token
  } catch {
    return fail('google_token')
  }

  let info
  try {
    info = await fetchGoogleUserInfo(accessToken)
  } catch {
    return fail('google_profile')
  }

  if (!info.email_verified) {
    return fail('google_unverified')
  }

  const email = info.email.trim().toLowerCase()

  const picture = info.picture?.trim() || null

  let user = await prisma.user.findUnique({ where: { googleId: info.sub } })
  if (!user) {
    const byEmail = await prisma.user.findUnique({ where: { email } })
    if (byEmail) {
      user = await prisma.user.update({
        where: { id: byEmail.id },
        data: {
          googleId: info.sub,
          ...(picture ? { imageUrl: picture } : {}),
          ...(info.name && !byEmail.name ? { name: info.name } : {}),
        },
      })
    } else {
      user = await prisma.user.create({
        data: {
          email,
          name: info.name ?? null,
          imageUrl: picture,
          googleId: info.sub,
          passwordHash: null,
          role: UserRole.user,
        },
      })
    }
  } else if (picture) {
    user = await prisma.user.update({
      where: { id: user.id },
      data: { imageUrl: picture },
    })
  }

  const token = await signUserToken({
    id: user.id,
    email: user.email,
    name: user.name,
    role: normalizeRole(user.role),
  })

  setSessionCookie(event, USER_TOKEN_COOKIE, token)

  return finish(event, popupAttempt, redirectPath)
})
