<script setup lang="ts">
definePageMeta({ layout: 'docs' })
useHead({ title: 'Account & auth — Poetry Unfolds documentation' })
</script>

<template>
  <div class="docs-page">
    <DocsProse>
      <span class="docs-eyebrow">Features</span>
      <h1>Account & auth</h1>
      <p class="lead">
        User accounts for favorites, reader preferences, poet profile, and saved content.
      </p>

      <h2>Pages</h2>
      <ul>
        <li><code>/login</code>, <code>/signup</code> — email/password auth + Google</li>
        <li><code>/account</code> — profile, reader preferences, theme</li>
        <li><code>/account/poems</code> — submitted poems (poet profile)</li>
        <li><code>/account/insta-posts</code> — saved carousels</li>
      </ul>

      <h2>Authentication</h2>
      <ul>
        <li>Email + password (<code>bcryptjs</code> hash)</li>
        <li>Google OAuth — <code>GET /api/auth/google</code> → callback</li>
        <li>Google runtime config — <code>GET /api/auth/google-config</code></li>
        <li><code>useAuth</code> composable — client session state</li>
      </ul>

      <h2>Profile & preferences</h2>
      <ul>
        <li>Reader font, size, line-height, letter-spacing</li>
        <li>Color scheme (site theme)</li>
        <li><code>isPoet</code> flag — unlocks poem submission</li>
      </ul>

      <h2>User API</h2>
      <ul>
        <li><code>POST /api/user/register</code>, <code>POST /api/user/login</code></li>
        <li><code>GET /api/user/me</code>, <code>PATCH /api/user/me/*</code></li>
        <li><code>GET|POST /api/user/favorites</code></li>
        <li><code>GET|POST|DELETE /api/user/poems/*</code></li>
      </ul>

      <h2>Layout</h2>
      <p>
        Account areas use <code>layouts/account.vue</code> with a desktop sidebar and mobile tab
        bar.
      </p>
    </DocsProse>
  </div>
</template>
