<script setup lang="ts">
definePageMeta({ layout: 'docs' })
useHead({ title: 'Write — Poetry Unfolds documentation' })
</script>

<template>
  <div class="docs-page">
    <DocsProse>
      <span class="docs-eyebrow">Features</span>
      <h1>Write</h1>
      <p class="lead">
        Workspace for composing poetry in Romanian, with dictionary, rhymes, and draft saving.
      </p>

      <h2>Page</h2>
      <ul>
        <li>
          <code>/write</code> / <code>/write/&lt;slug&gt;</code> — editor + tools panel
          (<code>WriteToolsBar</code>)
        </li>
      </ul>

      <h2>Features</h2>
      <ul>
        <li><strong>Lexicon search</strong> — minimum 2 characters; rhymes by ending/syllables</li>
        <li>
          <strong>Rhyme engine</strong> — <code>lib/rhyme/</code> (syllable parser, rhyme engine)
        </li>
        <li>
          <strong>Definitions</strong> — DEX/Wiktionary with cache in <code>WriteCachedLookup</code>
        </li>
        <li><strong>Drafts</strong> — saved to <code>UserPoemDraft</code> (authenticated)</li>
        <li>
          <strong>Diacritics</strong> — Romanian normalization (<code>js-romanian-diacritics</code>)
        </li>
      </ul>

      <h2>API</h2>
      <ul>
        <li><code>GET /api/words</code> — lexicon corpus search</li>
        <li><code>GET /api/word-definition</code> — word definition</li>
        <li><code>GET|POST|PUT|DELETE /api/user/drafts/*</code> — draft CRUD</li>
      </ul>

      <h2>Data</h2>
      <p>
        The <code>WriteLexiconWord</code> table is populated via scripts in
        <code>scripts/</code> (<code>write:lexicon</code>, <code>write:dex</code>, etc.).
      </p>

      <h2>Testing</h2>
      <ul>
        <li><code>tests/unit/lib/rhyme/*</code> — rhyme engine</li>
        <li><code>tests/api/words.get.test.ts</code> — API contract</li>
        <li><code>tests/components/WriteSearchActions.test.ts</code> — search UI</li>
      </ul>
    </DocsProse>
  </div>
</template>
