<script setup lang="ts">
definePageMeta({ layout: 'docs' })
useHead({ title: 'Testing — Poetry Unfolds documentation' })
</script>

<template>
  <div class="docs-page">
    <DocsProse>
      <span class="docs-eyebrow">Dev</span>
      <h1>Testing</h1>
      <p class="lead">
        Multi-layer test suite: pure logic, API handlers, Vue components, and E2E smoke.
      </p>

      <h2>Stack</h2>
      <table>
        <thead>
          <tr>
            <th>Layer</th>
            <th>Tool</th>
            <th>Location</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Unit</td>
            <td>Vitest (node)</td>
            <td><code>tests/unit/**</code></td>
          </tr>
          <tr>
            <td>API</td>
            <td>Vitest + h3 mocks</td>
            <td><code>tests/api/**</code></td>
          </tr>
          <tr>
            <td>Component</td>
            <td>Vitest + @nuxt/test-utils</td>
            <td><code>tests/components/**</code></td>
          </tr>
          <tr>
            <td>E2E</td>
            <td>Playwright</td>
            <td><code>tests/e2e/**</code></td>
          </tr>
        </tbody>
      </table>

      <h2>Configuration</h2>
      <ul>
        <li>
          <code>vitest.config.ts</code> — default environment <code>nuxt</code>; server files use
          <code>@vitest-environment node</code>
        </li>
        <li><code>playwright.config.ts</code> — webServer with <code>npm run build:e2e</code></li>
        <li>
          Fixtures: <code>tests/fixtures/</code> — <code>poem.ts</code>, <code>lexicon.ts</code>
        </li>
        <li>Helpers: <code>tests/helpers/nitro.ts</code></li>
      </ul>

      <h2>Commands</h2>
      <pre><code>npm test                              # All Vitest tests
npm run test:watch                      # Watch mode
npx vitest run tests/api/home.get.test.ts  # Single file
npm run test:e2e                        # Playwright (build + browser)
npm run test:all                        # Vitest + E2E</code></pre>

      <h2>Patterns</h2>
      <h3>Unit (pure logic)</h3>
      <pre><code>// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { myFn } from '~/utils/myFn'</code></pre>

      <h3>API handler</h3>
      <ul>
        <li><code>vi.mock</code> prisma / utils at the module boundary</li>
        <li><code>createEvent</code> from h3 with query string</li>
        <li>Dynamic <code>import()</code> of handler after mocks</li>
        <li>Example: <code>tests/api/words.get.test.ts</code></li>
      </ul>

      <h3>Component</h3>
      <ul>
        <li><code>mountSuspended</code> from <code>@nuxt/test-utils/runtime</code></li>
        <li><code>data-testid</code> selectors when present</li>
        <li>Example: <code>tests/components/PaginationNav.test.ts</code></li>
      </ul>

      <h3>E2E</h3>
      <ul>
        <li><code>tests/e2e/smoke.spec.ts</code> — page load + JSON API</li>
        <li>Runs against production build (<code>NITRO_PRESET=node-server</code>)</li>
      </ul>

      <h2>CI</h2>
      <p>
        GitHub Actions runs <code>npm test</code> then <code>npm run test:e2e</code> with Postgres
        and test env.
      </p>

      <h2>What we test</h2>
      <ul>
        <li>Auth, roles, input validation</li>
        <li>Rhyme engine, Romanian diacritics, normalization</li>
        <li>Public API contracts (home, poems, tags, carousel)</li>
        <li>DS components and poem cards</li>
      </ul>
    </DocsProse>
  </div>
</template>
