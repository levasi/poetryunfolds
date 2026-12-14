/**
 * Vercel Speed Insights — real-user Core Web Vitals, grouped by route pattern.
 *
 * Mirrors `@vercel/speed-insights/nuxt` (v2.1.1) without the package: npm cannot
 * install it here (an optional @sveltejs/kit peer pulls a Vite 8 conflict).
 * The script is served by Vercel at /_vercel/speed-insights/script.js once
 * Speed Insights is enabled for the project, so it only runs on Vercel builds.
 */
declare global {
  interface Window {
    si?: (...params: unknown[]) => void
    siq?: unknown[][]
  }
}

const SCRIPT_SRC = '/_vercel/speed-insights/script.js'

/** `/poems/muntele-de-foc` + `{ slug: 'muntele-de-foc' }` → `/poems/[slug]` */
function computeRoute(path: string, params: Record<string, string | string[]>): string {
  let result = path
  const toRegExp = (value: string) =>
    new RegExp(`/${value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?=[/?#]|$)`)
  for (const [key, value] of Object.entries(params)) {
    if (!Array.isArray(value) && value && toRegExp(value).test(result)) {
      result = result.replace(toRegExp(value), `/[${key}]`)
    }
  }
  for (const [key, value] of Object.entries(params)) {
    if (Array.isArray(value) && value.length && toRegExp(value.join('/')).test(result)) {
      result = result.replace(toRegExp(value.join('/')), `/[...${key}]`)
    }
  }
  return result
}

export default defineNuxtPlugin({
  name: 'speed-insights',
  setup() {
    if (!useRuntimeConfig().public.speedInsights) return
    if (document.head.querySelector(`script[src="${SCRIPT_SRC}"]`)) return

    window.si ??= (...params: unknown[]) => {
      window.siq = window.siq || []
      window.siq.push(params)
    }

    const script = document.createElement('script')
    script.src = SCRIPT_SRC
    script.defer = true
    script.dataset.sdkn = '@vercel/speed-insights/nuxt'
    script.dataset.sdkv = '2.1.1'

    const route = useRoute()
    const setRoute = () => {
      script.dataset.route = computeRoute(route.path, route.params)
    }
    setRoute()
    watch(() => route.fullPath, setRoute)

    document.head.appendChild(script)
  },
})
