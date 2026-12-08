<script setup lang="ts">
import type { Poem } from '~/composables/reader/usePoems'
import { authorAvatarUrl } from '~/utils/poem/authorAvatar'

type SearchPoet = {
  id: string
  name: string
  slug: string
  imageUrl?: string | null
  poemCount?: number
}

interface HomeBrowsePayload {
  featured: Poem[]
  spotlightAuthors: Array<{
    id: string
    name: string
    slug: string
    imageUrl: string | null
    _count: { poems: number }
  }>
}

const { t } = useI18n()
const route = useRoute()
const router = useRouter()

useSeoMeta({ title: computed(() => t('seo.searchTitle')) })

const { query, results, loading, error, searched, clear } = useSearch()

const { data: browse } = await useFetch<HomeBrowsePayload>('/api/home', {
  key: 'search-browse',
})

const browsePoets = computed<SearchPoet[]>(() =>
  (browse.value?.spotlightAuthors ?? []).map((a) => ({
    id: a.id,
    name: a.name,
    slug: a.slug,
    imageUrl: a.imageUrl,
    poemCount: a._count.poems,
  })),
)

const browsePoems = computed(() => browse.value?.featured ?? [])

const authorResults = ref<SearchPoet[]>([])
const authorsLoading = ref(false)
let authorsTimer: ReturnType<typeof setTimeout> | null = null

const isBrowsing = computed(() => !query.value.trim())

async function fetchAuthors(term: string) {
  const q = term.trim()
  if (!q) {
    authorResults.value = []
    return
  }
  authorsLoading.value = true
  try {
    const res = await $fetch<{
      data: Array<{
        id: string
        name: string
        slug: string
        imageUrl?: string | null
        _count?: { poems: number }
      }>
    }>('/api/authors', {
      params: { search: q, limit: 20, page: 1 },
    })
    authorResults.value = res.data.map((a) => ({
      id: a.id,
      name: a.name,
      slug: a.slug,
      imageUrl: a.imageUrl,
      poemCount: a._count?.poems,
    }))
  } catch {
    authorResults.value = []
  } finally {
    authorsLoading.value = false
  }
}

/** Poets from author search, then any authors only present on poem hits. */
const searchedPoets = computed(() => {
  const map = new Map<string, SearchPoet>()
  for (const a of authorResults.value) map.set(a.id, a)
  for (const poem of results.value) {
    const a = poem.author
    if (!a?.id || map.has(a.id)) continue
    map.set(a.id, {
      id: a.id,
      name: a.name,
      slug: a.slug,
      imageUrl: a.imageUrl,
    })
  }
  return [...map.values()]
})

const poets = computed(() => (isBrowsing.value ? browsePoets.value : searchedPoets.value))
const poems = computed(() => (isBrowsing.value ? browsePoems.value : results.value))

const hasAnyResults = computed(() => poets.value.length > 0 || poems.value.length > 0)
const showSkeleton = computed(
  () => !isBrowsing.value && (loading.value || authorsLoading.value) && !hasAnyResults.value,
)
const showBrowseOrResults = computed(() => isBrowsing.value || searched.value)

// Keep local query in sync with ?q= (header search, shared URLs)
watch(
  () => route.query.q,
  (q) => {
    const next = typeof q === 'string' ? q : ''
    if (query.value === next) return
    query.value = next
  },
  { immediate: true },
)

watch(query, (q) => {
  const trimmed = q.trim()
  const current = typeof route.query.q === 'string' ? route.query.q : ''
  if (trimmed === current) return
  router.replace({ query: trimmed ? { q: trimmed } : {} })
})

watch(query, (val) => {
  if (authorsTimer) clearTimeout(authorsTimer)
  const trimmed = val.trim()
  if (!trimmed) {
    authorResults.value = []
    return
  }
  authorsTimer = setTimeout(() => {
    void fetchAuthors(trimmed)
  }, 350)
})

function onClear() {
  if (authorsTimer) clearTimeout(authorsTimer)
  authorResults.value = []
  clear()
}

onMounted(() => {
  const q = query.value.trim()
  if (q) void fetchAuthors(q)
})
</script>

<template>
  <div class="search-page">
    <div class="search-page__header">
      <h1 class="search-page__title">
        {{ t('search.title') }}
      </h1>
      <p class="search-page__prompt">
        {{ t('search.prompt') }}
      </p>
    </div>

    <SearchBar v-model="query" autofocus class="search-page__bar" @clear="onClear" />

    <p v-if="error" class="search-page__alert" role="alert">
      {{ error }}
    </p>

    <div v-if="showSkeleton" class="search-page__skeleton">
      <DsSkeleton v-for="n in 3" :key="n" :lines="4" />
    </div>

    <template v-else-if="showBrowseOrResults">
      <p v-if="!isBrowsing && hasAnyResults" class="search-page__meta search-page__meta--desktop">
        {{ t('search.resultsLine', { count: poems.length, q: query.trim() }) }}
      </p>

      <!-- Mobile: horizontal poet + poem carousels -->
      <div v-if="hasAnyResults" class="search-page__mobile">
        <section v-if="poets.length" class="search-page__section" :aria-label="t('search.poets')">
          <h2 class="search-page__section-title">
            {{ t('search.poets') }}
          </h2>
          <div class="search-page__carousel">
            <div class="search-page__carousel-spacer" aria-hidden="true" />
            <NuxtLink
              v-for="poet in poets"
              :key="poet.id"
              :to="`/authors/${poet.slug}`"
              class="search-page__poet-chip"
            >
              <img
                :src="authorAvatarUrl(poet)"
                :alt="poet.name"
                width="56"
                height="56"
                loading="lazy"
                class="search-page__poet-avatar"
              />
              <span class="search-page__poet-name">{{ poet.name }}</span>
              <span v-if="poet.poemCount != null" class="search-page__poet-count">
                {{ t('authors.poemCount', poet.poemCount) }}
              </span>
            </NuxtLink>
            <div class="search-page__carousel-spacer" aria-hidden="true" />
          </div>
        </section>

        <section v-if="poems.length" class="search-page__section" :aria-label="t('search.poems')">
          <div class="search-page__section-head">
            <h2 class="search-page__section-title">
              {{ t('search.poems') }}
            </h2>
            <p v-if="!isBrowsing" class="search-page__section-meta">
              {{ t('search.resultsLine', { count: poems.length, q: query.trim() }) }}
            </p>
          </div>
          <div class="search-page__carousel search-page__carousel--poems">
            <div class="search-page__carousel-spacer" aria-hidden="true" />
            <div v-for="poem in poems" :key="poem.id" class="search-page__poem-slide">
              <PoetryCard :poem="poem" :quick-read-list="poems" />
            </div>
            <div class="search-page__carousel-spacer" aria-hidden="true" />
          </div>
        </section>
      </div>

      <!-- Desktop: poem grid -->
      <div v-if="poems.length" class="search-page__desktop">
        <div class="search-page__grid">
          <PoetryCard v-for="poem in poems" :key="poem.id" :poem="poem" :quick-read-list="poems" />
        </div>
      </div>

      <DsEmpty
        v-if="!isBrowsing && !hasAnyResults"
        :title="t('search.noResults', { q: query.trim() })"
        :description="t('search.tryBrowse')"
      >
        <NuxtLink to="/descopera" class="ds-btn-primary">
          {{ t('nav.discover') }}
        </NuxtLink>
      </DsEmpty>
    </template>
  </div>
</template>
