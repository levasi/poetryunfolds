<script setup lang="ts">
definePageMeta({ layout: 'docs' })
useHead({ title: 'Database — Poetry Unfolds documentation' })
</script>

<template>
  <div class="docs-page">
    <DocsProse>
      <span class="docs-eyebrow">Stack</span>
      <h1>Database</h1>
      <p class="lead">
        Poetry Unfolds uses <strong>PostgreSQL</strong> with <strong>Prisma ORM</strong>. The schema
        lives in <code>prisma/schema.prisma</code>.
      </p>

      <h2>Provider & connection</h2>
      <ul>
        <li>Provider: <code>postgresql</code></li>
        <li>URL: <code>DATABASE_URL</code> (env)</li>
        <li>Compatible: Neon, Supabase, any managed Postgres</li>
        <li>
          Prisma binary targets: <code>native</code>,
          <code>rhel-openssl-3.0.x</code> (Vercel/Lambda)
        </li>
      </ul>

      <h2>Main models</h2>
      <h3>Content</h3>
      <ul>
        <li>
          <strong>Author</strong> — authors (slug, bio, lifespan years, nationality, portrait)
        </li>
        <li>
          <strong>Poem</strong> — poems (text content, excerpt, language, source, featured, carousel
          JSON settings)
        </li>
        <li>
          <strong>Tag</strong> + <strong>PoemTag</strong> — tags by category (mood, theme, era…)
        </li>
      </ul>
      <h3>Users</h3>
      <ul>
        <li>
          <strong>User</strong> — public account (email, Google ID, role, reader preferences, poet
          profile)
        </li>
        <li><strong>Favorite</strong> — favorite poems (many-to-many user ↔ poem)</li>
        <li><strong>UserPoemDraft</strong> — drafts from the Write workspace</li>
        <li><strong>UserInstaPost</strong> — saved carousel posts (JSON payload)</li>
        <li><strong>AdminUser</strong> — separate admin panel accounts</li>
      </ul>
      <h3>Site configuration</h3>
      <ul>
        <li><strong>SiteSettings</strong> — singleton (e.g. language switch visibility)</li>
        <li><strong>CarouselSiteDefaults</strong> — Instagram generator defaults</li>
        <li><strong>ImportLog</strong> — bulk import journal</li>
      </ul>
      <h3>Write lexicon</h3>
      <ul>
        <li>
          <strong>WriteLexiconWord</strong> — Romanian words (syllables, rhymes, definitions,
          synonyms)
        </li>
        <li><strong>WriteCachedLookup</strong> — external definition cache</li>
      </ul>

      <h2>Prisma commands</h2>
      <pre><code>npm run db:push      # Sync schema (dev)
npm run db:migrate   # Dev migrations
npm run db:seed      # Seed data
npm run db:studio    # Data explorer UI</code></pre>

      <h2>Indexing</h2>
      <p>
        The schema includes composite indexes for common patterns: listings by language + publish
        date, featured, slugs, lexicon lookups on <code>endingKey</code> and
        <code>syllableCount</code>.
      </p>
    </DocsProse>
  </div>
</template>
