<script setup lang="ts">
import { apiRouteGroups } from '~/utils/docs/docsApiRoutes'

definePageMeta({ layout: 'docs' })
useHead({ title: 'API — Poetry Unfolds documentation' })
</script>

<template>
  <div class="docs-page">
    <DocsProse>
      <span class="docs-eyebrow">API</span>
      <h1>API routes</h1>
      <p class="lead">
        All Nitro endpoints are file-based under <code>server/api/</code>. Naming conventions set
        the HTTP method and path params (<code>[slug]</code>, <code>[id]</code>).
      </p>

      <h2>Conventions</h2>
      <ul>
        <li>
          <code>*.get.ts</code> → GET, <code>*.post.ts</code> → POST, <code>*.put.ts</code> → PUT,
          etc.
        </li>
        <li>Dynamic params: <code>[slug]</code>, <code>[id]</code> folders</li>
        <li>JSON responses; errors via <code>createError({ statusCode, message })</code></li>
        <li>Auth: JWT cookie — public / user / staff / admin levels</li>
      </ul>

      <DocsApiTable :groups="apiRouteGroups" />
    </DocsProse>
  </div>
</template>
