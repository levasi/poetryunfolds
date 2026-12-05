// Nitro server plugin — in-memory rate limiter for sensitive auth endpoints.
// Limits: 10 attempts per IP per 60 seconds on login/register (and selected write publishes).
// Uses an in-memory Map (per serverless instance); suitable for low-to-medium traffic.
// For high-scale production, replace with Upstash Redis or Vercel KV.

const LIMITED_POST_PATHS = new Set(['/api/user/login', '/api/user/register', '/api/user/poems'])

export default defineNitroPlugin((nitroApp) => {
  const attempts = new Map<string, { count: number; resetAt: number }>()

  nitroApp.hooks.hook('request', (event) => {
    if (event.method !== 'POST' || !LIMITED_POST_PATHS.has(event.path)) return

    const ip = getRequestIP(event, { xForwardedFor: true }) ?? 'unknown'
    const key = `${event.path}:${ip}`
    const now = Date.now()
    const record = attempts.get(key)

    if (!record || now > record.resetAt) {
      attempts.set(key, { count: 1, resetAt: now + 60_000 })
      return
    }

    record.count++
    if (record.count > 10) {
      throw createError({
        statusCode: 429,
        statusMessage: 'Too many attempts. Please wait a minute and try again.',
      })
    }
  })
})
