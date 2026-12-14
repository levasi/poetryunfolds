<script setup lang="ts">
definePageMeta({ layout: 'docs' })
useHead({ title: 'Frontend — Poetry Unfolds documentation' })
</script>

<template>
  <div class="docs-page">
    <DocsProse>
      <span class="docs-eyebrow">Stack</span>
      <h1>Frontend</h1>
      <p class="lead">
        The Poetry Unfolds UI is a hybrid Nuxt 3 SPA/SSR, optimized for literary reading and calm
        editorial flows.
      </p>

      <h2>Framework & runtime</h2>
      <ul>
        <li>
          <strong>Nuxt 3</strong> (<code>^3.14</code>) — routing, SSR, auto-imports, Nitro
          integration
        </li>
        <li>
          <strong>Vue 3</strong> (<code>^3.5</code>) — Composition API,
          <code>&lt;script setup&gt;</code>
        </li>
        <li><strong>Vue Router 4</strong> — client navigation</li>
        <li><strong>TypeScript</strong> — typing across pages, composables, and server</li>
      </ul>

      <h2>Styling & design system</h2>
      <ul>
        <li>
          <strong>CSS</strong> — <code>assets/css/main.css</code> (preflight, tokens, design system,
          BEM partials; plain CSS with custom properties)
        </li>
        <li>
          <strong>Tokens</strong> — <code>assets/css/color-schemes.css</code> +
          <code>assets/css/design-system/tokens.css</code>
        </li>
        <li>
          <strong>Color schemes</strong> — reader themes (<code>assets/css/color-schemes.css</code>,
          <code>utils/colorScheme.ts</code>)
        </li>
        <li><strong>Fonts</strong> — Playfair (titles/poems), Inter (UI), JetBrains Mono (code)</li>
        <li><strong>Icons</strong> — <code>@iconify/vue</code> + Heroicons</li>
      </ul>

      <h2>State & data fetching</h2>
      <ul>
        <li><strong>Pinia</strong> — global state (via <code>@pinia/nuxt</code>)</li>
        <li><strong>useFetch / $fetch</strong> — API calls to <code>/api/*</code></li>
        <li>
          <strong>Composables</strong> — <code>useAuth</code>, <code>useReaderPreferences</code>,
          <code>useCarouselGenerator</code>, etc.
        </li>
      </ul>

      <h2>Internationalization</h2>
      <ul>
        <li>
          <strong>@nuxtjs/i18n</strong> — locales <code>ro</code> (default) and <code>en</code>
        </li>
        <li>Files: <code>i18n/locales/ro.json</code>, <code>en.json</code></li>
        <li><code>no_prefix</code> strategy — no language URL prefix</li>
      </ul>

      <h2>Layouts</h2>
      <ul>
        <li><code>default</code> — public site (nav + footer)</li>
        <li><code>account</code> — user area with sidebar</li>
        <li><code>admin</code> — staff panel</li>
        <li><code>auth</code> — login/signup</li>
        <li><code>docs</code> — documentation (sidebar with sections)</li>
      </ul>

      <h2>Nuxt modules</h2>
      <pre><code>@pinia/nuxt
@nuxtjs/i18n
@nuxtjs/storybook  # enabled: false in Nuxt dev; run standalone</code></pre>
    </DocsProse>
  </div>
</template>
