<script setup lang="ts">
definePageMeta({ layout: 'docs' })
useHead({ title: 'Backend — Poetry Unfolds documentation' })
</script>

<template>
  <div class="docs-page">
    <DocsProse>
      <span class="docs-eyebrow">Stack</span>
      <h1>Backend</h1>
      <p class="lead">
        The Poetry Unfolds API runs on Nitro — Nuxt’s server framework — with file-based handlers in
        <code>server/api/</code>.
      </p>

      <h2>Nitro & framework</h2>
      <ul>
        <li>
          <strong>Nitro</strong> — Nuxt server engine; each
          <code>server/api/foo.get.ts</code> becomes <code>GET /api/foo</code>
        </li>
        <li>
          <strong>Vercel preset</strong> — <code>nitro.preset: 'vercel'</code> in
          <code>nuxt.config.ts</code>
        </li>
        <li>
          <strong>Cache</strong> — <code>defineCachedEventHandler</code> on frequent public routes;
          headers on <code>/_nuxt/**</code>
        </li>
        <li>
          <strong>Runtime config</strong> — server-only secrets (<code>databaseUrl</code>,
          <code>jwtSecret</code>, OAuth keys)
        </li>
      </ul>

      <h2>Authentication</h2>
      <h3>Public users</h3>
      <ul>
        <li>Email + password register/login (<code>bcryptjs</code>)</li>
        <li>Google OAuth (<code>jose</code> for JWT, flow in <code>/api/auth/google</code>)</li>
        <li>JWT session in httpOnly cookie</li>
        <li>
          Roles: <code>user</code>, <code>editor</code>, <code>moderator</code>, <code>admin</code>
        </li>
      </ul>
      <h3>Admin panel</h3>
      <ul>
        <li>Separate <code>AdminUser</code> model + login <code>POST /api/auth/login</code></li>
        <li><code>admin</code> middleware on <code>/admin/*</code> routes</li>
      </ul>

      <h2>Validation & errors</h2>
      <ul>
        <li><strong>Zod</strong> — input validation on critical endpoints</li>
        <li>
          <strong>createError</strong> (h3) — HTTP responses with correct status (401, 403, 404,
          422)
        </li>
        <li>Utilities in <code>server/utils/</code> — auth, slug, cache keys, home payload</li>
      </ul>

      <h2>External integrations</h2>
      <ul>
        <li><strong>PoetryDB</strong> — classic corpus import (<code>POETRY_DB_URL</code>)</li>
        <li>
          <strong>Anthropic</strong> — optional poem data enrichment
          (<code>ANTHROPIC_API_KEY</code>)
        </li>
        <li>
          <strong>Google OAuth</strong> — <code>NUXT_OAUTH_GOOGLE_CLIENT_ID</code> /
          <code>SECRET</code>
        </li>
      </ul>

      <h2>Server structure</h2>
      <pre><code>server/
├── api/           # Route handlers (public API)
├── utils/         # Shared server logic
├── middleware/    # Nitro middleware (if any)
└── plugins/       # Nitro plugins</code></pre>

      <p>See the <NuxtLink to="/docs/api">API reference</NuxtLink> for the full endpoint list.</p>
    </DocsProse>
  </div>
</template>
