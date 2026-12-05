<script setup lang="ts">
definePageMeta({ layout: 'docs' })
useHead({ title: 'Deployment — Poetry Unfolds documentation' })
</script>

<template>
  <div class="docs-page">
    <DocsProse>
      <span class="docs-eyebrow">Stack</span>
      <h1>Deployment</h1>
      <p class="lead">
        Poetry Unfolds is configured for deploy on <strong>Vercel</strong> with Nitro serverless
        functions and external PostgreSQL.
      </p>

      <h2>Vercel</h2>
      <ul>
        <li>Nitro preset: <code>vercel</code> in <code>nuxt.config.ts</code></li>
        <li>Build: <code>prisma generate && nuxt build</code></li>
        <li>Node engines: <code>^20.19.0 || >=22.12.0</code></li>
        <li>CLI helpers: <code>npm run vercel:link</code>, <code>npm run env:pull:prod</code></li>
      </ul>

      <h2>Environment variables</h2>
      <table>
        <thead>
          <tr>
            <th>Variable</th>
            <th>Purpose</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>DATABASE_URL</code></td>
            <td>PostgreSQL connection</td>
          </tr>
          <tr>
            <td><code>JWT_SECRET</code></td>
            <td>Session token signing</td>
          </tr>
          <tr>
            <td><code>NUXT_PUBLIC_APP_URL</code></td>
            <td>Public app URL</td>
          </tr>
          <tr>
            <td><code>NUXT_OAUTH_GOOGLE_*</code></td>
            <td>Google OAuth</td>
          </tr>
          <tr>
            <td><code>ANTHROPIC_API_KEY</code></td>
            <td>Optional AI enrichment</td>
          </tr>
          <tr>
            <td><code>ADMIN_EMAIL / ADMIN_PASSWORD</code></td>
            <td>Initial admin seed</td>
          </tr>
        </tbody>
      </table>

      <h2>CI (GitHub Actions)</h2>
      <p>Workflow <code>.github/workflows/ci.yml</code>:</p>
      <ol>
        <li><code>npm test</code> — Vitest (unit, API, component)</li>
        <li><code>npm run test:e2e</code> — Playwright with test Postgres</li>
        <li>Legacy CSS token check (<code>check:legacy-tokens</code>)</li>
      </ol>

      <h2>Cache & performance</h2>
      <ul>
        <li><code>/_nuxt/**</code> assets — immutable cache for 1 year</li>
        <li>Public APIs — <code>defineCachedEventHandler</code> with tag invalidation</li>
        <li>Aggregated home payload in <code>server/utils/homePagePayload.ts</code></li>
      </ul>

      <h2>Storybook (static)</h2>
      <pre><code>npm run build-storybook   # Output: storybook-static/</code></pre>
      <p>Can be hosted separately or as a static preview; not part of the main Nuxt deploy.</p>
    </DocsProse>
  </div>
</template>
