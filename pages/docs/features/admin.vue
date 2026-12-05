<script setup lang="ts">
definePageMeta({ layout: 'docs' })
useHead({ title: 'Admin — Poetry Unfolds documentation' })
</script>

<template>
  <div class="docs-page">
    <DocsProse>
      <span class="docs-eyebrow">Features</span>
      <h1>Admin</h1>
      <p class="lead">Staff panel for managing content, users, and imports.</p>

      <h2>Access</h2>
      <ul>
        <li>
          <code>/admin/*</code> routes — <code>admin</code> layout + <code>admin</code> middleware
        </li>
        <li>Separate login: <code>POST /api/auth/login</code> (<code>AdminUser</code> model)</li>
        <li>
          Staff roles on <code>User</code>: editor, moderator, admin — <code>utils/roles.ts</code>
        </li>
      </ul>

      <h2>Panel sections</h2>
      <ul>
        <li><code>/admin</code> — dashboard</li>
        <li><code>/admin/poems</code> — poem CRUD</li>
        <li><code>/admin/authors</code> — author CRUD + portraits</li>
        <li><code>/admin/users</code> — user role management</li>
        <li><code>/admin/setari</code> — site settings</li>
        <li><code>/admin/insta-post</code> — carousel defaults</li>
        <li><code>/admin/import</code> — PoetryDB, Romanian corpus, bulk import</li>
      </ul>

      <h2>Admin API</h2>
      <ul>
        <li><code>GET /api/admin/users</code></li>
        <li><code>PATCH /api/admin/users/:id/role</code></li>
        <li><code>POST /api/import/*</code> — imports</li>
        <li><code>POST /api/admin/enrich-poems</code> — AI data enrichment</li>
        <li><code>PUT /api/site/settings</code>, <code>PUT /api/carousel/defaults</code></li>
      </ul>

      <h2>Import & scripts</h2>
      <p>
        CLI scripts in <code>scripts/</code> for seed, poem import, lexicon, author portraits — run
        locally or in CI, not from the public UI.
      </p>
    </DocsProse>
  </div>
</template>
