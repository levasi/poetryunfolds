<script setup lang="ts">
definePageMeta({ layout: 'docs' })

useHead({
  title: 'Documentation — Poetry Unfolds',
})
</script>

<template>
  <div class="docs-page">
    <DocsProse>
      <span class="docs-eyebrow">Start</span>
      <h1>Poetry Unfolds documentation</h1>
      <p class="lead">
        Technical guide to the app stack, API routes, product features, and development tools. Use
        the vertical sidebar menu — each section has expandable submenus.
      </p>

      <h2>Architecture</h2>
      <p>
        Poetry Unfolds is a full-stack app built with <strong>Nuxt 3</strong> (Vue 3 + Nitro).
        Frontend and backend live in the same repo: pages are in <code>pages/</code>, and the
        serverless API is in <code>server/api/</code>. Persistent data lives in
        <strong>PostgreSQL</strong> via <strong>Prisma</strong>. The target deploy is
        <strong>Vercel</strong> (Nitro <code>vercel</code> preset).
      </p>

      <pre><code>Browser (Vue 3 + Pinia)
    ↓ useFetch / $fetch
Nitro API (server/api/**)
    ↓ Prisma Client
PostgreSQL (Neon / any PG provider)</code></pre>

      <h2>Documentation map</h2>
      <div class="docs-card-grid">
        <NuxtLink to="/docs/stack/frontend" class="docs-card">
          <h3>Stack → Frontend</h3>
          <p>Nuxt, Vue, Tailwind, Pinia, i18n, DS components</p>
        </NuxtLink>
        <NuxtLink to="/docs/stack/backend" class="docs-card">
          <h3>Stack → Backend</h3>
          <p>Nitro handlers, JWT, Google OAuth, Zod validation</p>
        </NuxtLink>
        <NuxtLink to="/docs/stack/database" class="docs-card">
          <h3>Stack → Database</h3>
          <p>Prisma models, relations, Write lexicon</p>
        </NuxtLink>
        <NuxtLink to="/docs/stack/deployment" class="docs-card">
          <h3>Stack → Deployment</h3>
          <p>Vercel, env vars, GitHub Actions CI</p>
        </NuxtLink>
        <NuxtLink to="/docs/api" class="docs-card">
          <h3>API</h3>
          <p>Full REST endpoint reference</p>
        </NuxtLink>
        <NuxtLink to="/docs/features/reading" class="docs-card">
          <h3>Features</h3>
          <p>Reading, Write, carousel, account, admin</p>
        </NuxtLink>
        <NuxtLink to="/docs/development/storybook" class="docs-card">
          <h3>Dev → Storybook</h3>
          <p>Isolated components, CSF3, port 6006</p>
        </NuxtLink>
        <NuxtLink to="/docs/development/testing" class="docs-card">
          <h3>Dev → Testing</h3>
          <p>Vitest, Playwright, tests/ layout</p>
        </NuxtLink>
      </div>

      <h2>Repo structure</h2>
      <ul>
        <li><code>pages/</code> — file-based routes (public, account, admin, docs)</li>
        <li>
          <code>components/</code> — reusable UI + design system (<code>components/ds/</code>)
        </li>
        <li><code>composables/</code> — shared client logic (auth, reader prefs, carousel)</li>
        <li><code>server/api/</code> — Nitro endpoints</li>
        <li><code>server/utils/</code> — server utilities (auth, cache, home payload)</li>
        <li><code>prisma/</code> — schema and migrations</li>
        <li><code>tests/</code> — unit, API, component, e2e</li>
        <li><code>.storybook/</code> — Storybook 9 config</li>
      </ul>

      <h2>Useful commands</h2>
      <pre><code>npm run dev          # Nuxt dev server (port 3000)
npm run storybook    # Storybook (port 6006)
npm test             # Vitest (unit + API + component)
npm run test:e2e     # Playwright (build + smoke)
npm run db:studio    # Prisma Studio</code></pre>
    </DocsProse>
  </div>
</template>
