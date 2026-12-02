export type DocsNavItem = {
  label: string
  to: string
  description?: string
}

export type DocsTabGroup = {
  id: 'start' | 'stack' | 'api' | 'features' | 'dev'
  label: string
  items: DocsNavItem[]
}

export const docsTabGroups: DocsTabGroup[] = [
  {
    id: 'start',
    label: 'Start',
    items: [
      { label: 'Overview', to: '/docs', description: 'Architecture and main flows' },
    ],
  },
  {
    id: 'stack',
    label: 'Stack',
    items: [
      { label: 'Frontend', to: '/docs/stack/frontend', description: 'Nuxt, Vue, Tailwind, Pinia' },
      { label: 'Backend', to: '/docs/stack/backend', description: 'Nitro, auth, validation' },
      { label: 'Database', to: '/docs/stack/database', description: 'PostgreSQL, Prisma' },
      { label: 'Deployment', to: '/docs/stack/deployment', description: 'Vercel, env, CI' },
    ],
  },
  {
    id: 'api',
    label: 'API',
    items: [
      { label: 'API routes', to: '/docs/api', description: 'All Nitro endpoints' },
    ],
  },
  {
    id: 'features',
    label: 'Features',
    items: [
      { label: 'Reading & discovery', to: '/docs/features/reading' },
      { label: 'Write', to: '/docs/features/write' },
      { label: 'Instagram carousel', to: '/docs/features/carousel' },
      { label: 'Account & auth', to: '/docs/features/account' },
      { label: 'Admin', to: '/docs/features/admin' },
    ],
  },
  {
    id: 'dev',
    label: 'Dev',
    items: [
      { label: 'Storybook', to: '/docs/development/storybook' },
      { label: 'Testing', to: '/docs/development/testing' },
      { label: 'Design system', to: '/docs/development/design-system' },
    ],
  },
]

export function docsTabForPath(path: string): DocsTabGroup['id'] {
  if (path.startsWith('/docs/stack')) return 'stack'
  if (path.startsWith('/docs/api')) return 'api'
  if (path.startsWith('/docs/features')) return 'features'
  if (path.startsWith('/docs/development')) return 'dev'
  return 'start'
}

export function docsNavIsActive(path: string, to: string): boolean {
  if (to === '/docs') return path === '/docs' || path === '/docs/'
  return path === to || path.startsWith(`${to}/`)
}
