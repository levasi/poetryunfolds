import * as Sentry from '@sentry/nuxt'

// Browser error tracking. Off until NUXT_PUBLIC_SENTRY_DSN is set.
const { sentry } = useRuntimeConfig().public

if (sentry.dsn) {
  Sentry.init({
    dsn: sentry.dsn,
    environment: sentry.environment,
    // Sample 10% of page loads/navigations for performance traces.
    tracesSampleRate: 0.1,
    // No IPs, cookies or request bodies. No session replay: the write page holds unpublished poems.
    sendDefaultPii: false,
  })
}
