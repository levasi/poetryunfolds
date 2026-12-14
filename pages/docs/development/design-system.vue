<script setup lang="ts">
definePageMeta({ layout: 'docs' })
useHead({ title: 'Design system — Poetry Unfolds documentation' })
</script>

<template>
  <div class="docs-page">
    <DocsProse>
      <span class="docs-eyebrow">Dev</span>
      <h1>Design system</h1>
      <p class="lead">
        Semantic tokens, DS components, and visual conventions for a calm, accessible literary
        product.
      </p>

      <h2>Sources of truth</h2>
      <ul>
        <li><code>assets/css/main.css</code> — global CSS entry (plain CSS, no preprocessor)</li>
        <li>
          <code>assets/css/design-system/design-system.css</code> — <code>.ds-*</code> classes,
          masonry, poem body
        </li>
        <li>
          <code>assets/css/design-system/tokens.css</code> +
          <code>assets/css/color-schemes.css</code> — theme variables
        </li>
        <li>
          <code>assets/css/design-system/carousel-export.css</code> — static utilities for carousel
          canvas export only
        </li>
        <li><code>components/ds/</code> — reusable Vue primitives</li>
      </ul>

      <h2>Semantic colors</h2>
      <table>
        <thead>
          <tr>
            <th>Token</th>
            <th>Use</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>surface-page</code>, <code>surface-raised</code></td>
            <td>Backgrounds</td>
          </tr>
          <tr>
            <td><code>content</code>, <code>content-muted</code>, <code>content-soft</code></td>
            <td>Text hierarchy</td>
          </tr>
          <tr>
            <td><code>edge</code>, <code>edge-subtle</code></td>
            <td>Borders</td>
          </tr>
          <tr>
            <td><code>brand</code>, <code>brand-soft</code></td>
            <td>Gold accent / CTA</td>
          </tr>
          <tr>
            <td><code>danger</code>, <code>danger-soft</code></td>
            <td>Errors, destructive actions</td>
          </tr>
        </tbody>
      </table>

      <h2>DS components</h2>
      <ul>
        <li><code>DsBanner</code> — informative messages</li>
        <li><code>DsEmpty</code> — empty states</li>
        <li><code>DsFleuron</code> — decorative ornament</li>
        <li><code>DsSheet</code> — mobile panel (drawer)</li>
        <li><code>DsTabs</code> / <code>DsTab</code> — tab navigation</li>
        <li><code>DsSkeleton</code> — loading placeholders</li>
      </ul>

      <h2>CSS classes</h2>
      <ul>
        <li><code>.ds-card</code>, <code>.ds-btn-primary</code>, <code>.ds-btn-secondary</code></li>
        <li><code>.ds-input</code>, <code>.ds-link</code>, <code>.ds-icon-btn</code></li>
        <li><code>.poem-body</code>, <code>.poem-text</code> — poem body</li>
        <li><code>.section-title</code>, <code>.ds-eyebrow</code> — section titles</li>
      </ul>

      <h2>Typography & spacing</h2>
      <ul>
        <li><code>max-w-content</code> (72rem) — page shell</li>
        <li><code>max-w-reading</code> — optimal reading measure</li>
        <li><code>text-display-sm</code> — fluid hero titles</li>
        <li>
          Shadows: <code>shadow-ds-nav</code>, <code>shadow-ds-card</code>,
          <code>shadow-ds-popover</code>
        </li>
        <li>Radius: <code>rounded-ds-sm</code> … <code>rounded-ds-xl</code></li>
      </ul>

      <h2>Storybook</h2>
      <p>
        DS components have colocated stories for visual documentation. See the
        <NuxtLink to="/docs/development/storybook">Storybook section</NuxtLink>.
      </p>

      <h2>Token checks</h2>
      <pre><code>npm run check:legacy-tokens   # scripts/check-legacy-tokens.mjs</code></pre>
      <p>
        CI script that prevents reintroducing legacy <code>ink</code> / <code>gold</code> /
        <code>rose</code> scales.
      </p>
    </DocsProse>
  </div>
</template>
