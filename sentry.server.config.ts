import * as Sentry from '@sentry/nuxt'

// Server (Nitro / API routes) error tracking. Off until NUXT_PUBLIC_SENTRY_DSN is set.
const dsn = process.env.NUXT_PUBLIC_SENTRY_DSN

if (dsn) {
  Sentry.init({
    dsn,
    environment: process.env.VERCEL_ENV || process.env.NODE_ENV,
    tracesSampleRate: 0.1,
    sendDefaultPii: false,
  })
}
