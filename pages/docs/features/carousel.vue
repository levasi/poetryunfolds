<script setup lang="ts">
definePageMeta({ layout: 'docs' })
useHead({ title: 'Instagram carousel — Poetry Unfolds documentation' })
</script>

<template>
  <div class="docs-page">
    <DocsProse>
      <span class="docs-eyebrow">Features</span>
      <h1>Instagram carousel</h1>
      <p class="lead">
        Instagram slide generator from poems — image export, typographic themes, brand CTA.
      </p>

      <h2>Pages</h2>
      <ul>
        <li><code>/carousel-generator</code> — public editor (select poem, customize, export)</li>
        <li><code>/admin/insta-post</code> — preview/admin site defaults</li>
        <li><code>/account/insta-posts</code> — user-saved posts</li>
      </ul>

      <h2>Features</h2>
      <ul>
        <li>
          Slide templates (<code>CarouselInstaTemplate</code>, <code>CarouselSlideBrand</code>, CTA)
        </li>
        <li>Font, weight, verse layout selection — <code>useCarouselGenerator</code></li>
        <li>
          Site defaults in <code>CarouselSiteDefaults</code>; per-poem override in
          <code>carouselFontSettings</code>
        </li>
        <li>PNG export via <code>html2canvas</code>; ZIP archive with <code>jszip</code></li>
        <li>Saved posts — <code>UserInstaPost</code> (JSON payload)</li>
      </ul>

      <h2>API</h2>
      <ul>
        <li><code>GET /api/carousel/defaults</code> — public config</li>
        <li><code>PUT /api/carousel/defaults</code> — admin carousel defaults</li>
        <li><code>/api/user/insta-posts/*</code> — user post CRUD</li>
      </ul>

      <h2>Testing</h2>
      <ul>
        <li><code>tests/unit/composables/useCarouselGenerator.test.ts</code></li>
        <li>
          <code>tests/unit/utils/carousel*.test.ts</code> — defaults, font weights, written-in
        </li>
        <li><code>tests/api/carousel.defaults.get.test.ts</code></li>
      </ul>
    </DocsProse>
  </div>
</template>
