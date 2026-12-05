<script setup lang="ts">
definePageMeta({ layout: 'docs' })
useHead({ title: 'Storybook — Poetry Unfolds documentation' })
</script>

<template>
  <div class="docs-page">
    <DocsProse>
      <span class="docs-eyebrow">Dev</span>
      <h1>Storybook</h1>
      <p class="lead">
        Visual documentation of UI components in isolation, with Storybook 9 and Nuxt integration.
      </p>

      <h2>Stack</h2>
      <ul>
        <li><strong>Storybook 9</strong> (<code>~9.0.5</code>)</li>
        <li><strong>@nuxtjs/storybook</strong> + <strong>@storybook-vue/nuxt</strong></li>
        <li>Addons: <code>@storybook/addon-docs</code>, <code>@storybook/addon-links</code></li>
        <li>Autodocs via <code>autodocs</code> tag</li>
      </ul>

      <h2>Configuration</h2>
      <ul>
        <li>
          <code>.storybook/main.ts</code> — stories from <code>components/**/*.stories.ts</code>
        </li>
        <li>
          <code>.storybook/preview.ts</code> — decorator with <code>bg-surface-page</code>,
          <code>data-color-scheme="paper"</code>
        </li>
        <li>
          Nuxt module: <code>storybook.enabled: false</code> — run standalone, not inside Nuxt dev
        </li>
      </ul>

      <h2>Commands</h2>
      <pre><code>npm run storybook        # Dev server port 6006
npm run build-storybook   # Static build → storybook-static/</code></pre>

      <h2>Story conventions</h2>
      <ul>
        <li>Colocate: <code>Component.vue</code> + <code>Component.stories.ts</code></li>
        <li>CSF3 with <code>satisfies Meta&lt;typeof Component&gt;</code></li>
        <li>Title hierarchy: <code>UI/…</code>, <code>Carousel/…</code>, etc.</li>
        <li>Cover: Default, edge states (loading, empty, disabled), Interactive when needed</li>
      </ul>

      <h2>Existing stories</h2>
      <ul>
        <li>
          DS: <code>DsBanner</code>, <code>DsEmpty</code>, <code>DsFleuron</code>,
          <code>DsSheet</code>, <code>DsTabs</code>
        </li>
        <li>
          UI: <code>PoetryCard</code>, <code>TagBadge</code>, <code>AppNav</code>,
          <code>PaginationNav</code>, <code>Alert</code>
        </li>
        <li><code>Buttons</code>, <code>ColorSchemeSwitch</code>, <code>CloseButton</code></li>
      </ul>

      <h2>Workflow</h2>
      <ol>
        <li>Start Nuxt: <code>npm run dev</code> (port 3000)</li>
        <li>Start Storybook: <code>npm run storybook</code> (port 6006)</li>
        <li>Storybook proxies Nuxt assets for full context</li>
      </ol>
    </DocsProse>
  </div>
</template>
