<script setup lang="ts">
definePageMeta({ layout: 'docs' })
useHead({ title: 'Reading & discovery — Poetry Unfolds documentation' })
</script>

<template>
  <div class="docs-page">
    <DocsProse>
      <span class="docs-eyebrow">Features</span>
      <h1>Reading & discovery</h1>
      <p class="lead">
        The core Poetry Unfolds experience: comfortable reading, editorial discovery, and reader
        personalization.
      </p>

      <h2>Pages</h2>
      <ul>
        <li><code>/</code> — homepage with featured poems, authors, thematic navigation</li>
        <li><code>/descopera</code> — discovery flow (random, filters)</li>
        <li><code>/poems</code> — catalog with filters, search, tags</li>
        <li>
          <code>/poems/:slug</code> — poem reader (<code>PoemReader</code>,
          <code>PoetryViewer</code>)
        </li>
        <li><code>/authors</code>, <code>/authors/:slug</code> — authors and works</li>
        <li><code>/favorites</code> — favorites list (authenticated)</li>
      </ul>

      <h2>Reader</h2>
      <ul>
        <li>
          Font, size, line-height, letter-spacing preferences — <code>useReaderPreferences</code>
        </li>
        <li>Color themes (paper, ink, night…) — <code>ColorSchemeSwitch</code></li>
        <li>Settings sidebar on desktop; mobile actions — <code>ReaderMobileActions</code></li>
        <li>Word definitions on click — <code>/api/word-definition</code></li>
      </ul>

      <h2>Relevant APIs</h2>
      <ul>
        <li><code>GET /api/home</code> — aggregated homepage payload</li>
        <li><code>GET /api/home/for-you</code> — user recommendations</li>
        <li><code>GET /api/poems</code> — list with query params</li>
        <li><code>GET /api/poems/:slug</code> — details + author + tags</li>
        <li><code>POST /api/user/favorites/:poemId</code> — toggle favorite</li>
      </ul>

      <h2>Key components</h2>
      <ul>
        <li><code>PoetryCard</code>, <code>PoemTitle</code>, <code>TagBadge</code></li>
        <li><code>SearchBar</code>, <code>HomeAuthorsColumn</code></li>
      </ul>
    </DocsProse>
  </div>
</template>
