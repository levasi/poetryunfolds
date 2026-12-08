<script setup lang="ts">
import { Icon } from '@iconify/vue'
import type { Poem } from '~/composables/reader/usePoems'
import { authorAvatarUrl } from '~/utils/poem/authorAvatar'
import { useFavorites } from '~/composables/reader/useFavorites'
import { copyTextToClipboard } from '~/utils/poem/shareUrl'

const props = defineProps<{
  poem: Poem
  loading?: boolean
  /** Shared across random poems — persists when the user expands/collapses. */
  expanded?: boolean
}>()

const emit = defineEmits<{
  'update:expanded': [value: boolean]
}>()

const { t } = useI18n()
const { poemBodyStyle } = useReaderPreferences()
const { toggle, isFavorite } = useFavorites()

const liked = computed(() => isFavorite(props.poem.id))

const poemHref = computed(() => {
  const authorSlug = props.poem.author?.slug
  if (authorSlug) return { path: `/authors/${authorSlug}`, query: { poem: props.poem.slug } }
  return `/poems/${props.poem.slug}`
})

const authorHref = computed(() =>
  props.poem.author?.slug ? `/authors/${props.poem.author.slug}` : null,
)

const authorAvatar = computed(() => (props.poem.author ? authorAvatarUrl(props.poem.author) : ''))

/** Collapse long random poems so the hero stays short; expand in place. */
const HERO_POEM_MAX_LINES = 19

const isExpanded = computed({
  get: () => props.expanded ?? false,
  set: (value: boolean) => emit('update:expanded', value),
})

const poemLines = computed(() => props.poem.content.split('\n'))
const needsShowMore = computed(() => poemLines.value.length > HERO_POEM_MAX_LINES)
const displayedContent = computed(() => {
  if (!needsShowMore.value || isExpanded.value) return props.poem.content
  return poemLines.value.slice(0, HERO_POEM_MAX_LINES).join('\n')
})

const shareOpen = ref(false)
const copied = ref(false)
let copiedTimer: ReturnType<typeof setTimeout> | null = null
const requestUrl = useRequestURL()

const shareUrl = computed(() => {
  const href = poemHref.value
  const path =
    typeof href === 'string'
      ? href
      : `${href.path}?${new URLSearchParams(
          Object.entries(href.query ?? {}).map(([k, v]) => [k, String(v)]),
        ).toString()}`
  const origin = import.meta.client ? window.location.origin : requestUrl.origin
  return `${origin}${path}`
})

function openShare() {
  shareOpen.value = true
  copied.value = false
}

function closeShare() {
  shareOpen.value = false
}

function onShareKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') {
    event.preventDefault()
    closeShare()
  }
}

async function copyShareLink() {
  const ok = await copyTextToClipboard(shareUrl.value)
  if (!ok) return
  copied.value = true
  if (copiedTimer) clearTimeout(copiedTimer)
  copiedTimer = setTimeout(() => {
    copied.value = false
  }, 2000)
}

watch(shareOpen, (isOpen) => {
  if (!import.meta.client) return
  document.body.style.overflow = isOpen ? 'hidden' : ''
})

onUnmounted(() => {
  if (copiedTimer) clearTimeout(copiedTimer)
  if (import.meta.client) document.body.style.overflow = ''
})
</script>

<template>
  <article
    class="home-page__hero-poem"
    :class="{ 'home-page__hero-poem--loading': loading }"
    aria-live="polite"
    :aria-busy="loading"
  >
    <h2 class="home-page__hero-poem-title">
      <NuxtLink :to="poemHref" class="home-page__hero-poem-title-link">
        {{ poem.title }}
      </NuxtLink>
    </h2>
    <NuxtLink v-if="poem.author && authorHref" :to="authorHref" class="home-page__hero-poem-poet">
      <img
        :src="authorAvatar"
        :alt="poem.author.name"
        width="56"
        height="56"
        loading="lazy"
        class="home-page__hero-poem-avatar"
      />
      <span class="home-page__hero-poem-author">
        {{ poem.author.name }}
      </span>
    </NuxtLink>
    <div class="poem-body home-page__hero-poem-body" :style="poemBodyStyle">
      {{ displayedContent }}
    </div>
    <button
      v-if="needsShowMore"
      type="button"
      class="home-page__hero-poem-more"
      :aria-expanded="isExpanded"
      @click="isExpanded = !isExpanded"
    >
      {{ isExpanded ? t('home.showLess') : t('home.showMore') }}
    </button>

    <div class="home-page__hero-poem-actions">
      <PoemCarouselIcon :slug="poem.slug" size="sm" />
      <button
        type="button"
        class="home-page__hero-poem-action"
        :class="{ 'home-page__hero-poem-action--liked': liked }"
        :aria-label="liked ? t('card.favoriteRemove') : t('card.favoriteAdd')"
        @click="toggle(poem.id)"
      >
        <Icon
          :icon="liked ? 'heroicons:heart-solid' : 'heroicons:heart'"
          class="home-page__hero-poem-action-icon"
          aria-hidden="true"
        />
      </button>
      <button
        type="button"
        class="home-page__hero-poem-action"
        :aria-label="t('viewer.sharePoem')"
        @click="openShare"
      >
        <Icon icon="heroicons:share" class="home-page__hero-poem-action-icon" aria-hidden="true" />
      </button>
    </div>

    <Teleport to="body">
      <div v-if="shareOpen" class="home-page__hero-share-modal" @keydown="onShareKeydown">
        <button
          type="button"
          class="home-page__hero-share-backdrop"
          :aria-label="t('a11y.close')"
          @click="closeShare"
        />
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="home-hero-share-title"
          class="home-page__hero-share-panel"
        >
          <div class="home-page__hero-share-header">
            <h2 id="home-hero-share-title" class="home-page__hero-share-title">
              {{ t('viewer.sharePoem') }}
            </h2>
            <CloseButton :label="t('a11y.close')" @click="closeShare" />
          </div>
          <div class="home-page__hero-share-row">
            <input
              id="home-hero-share-url"
              class="ds-input home-page__hero-share-input"
              type="text"
              readonly
              :value="shareUrl"
              :aria-label="t('viewer.copyLink')"
              @focus="($event.target as HTMLInputElement).select()"
            />
            <button
              type="button"
              class="home-page__hero-share-copy"
              :aria-label="copied ? t('viewer.linkCopied') : t('viewer.copyLink')"
              :title="copied ? t('viewer.linkCopied') : t('viewer.copyLink')"
              @click="copyShareLink"
            >
              <Icon
                :icon="copied ? 'heroicons:check' : 'heroicons:clipboard-document'"
                class="home-page__hero-share-copy-icon"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </div>
    </Teleport>
  </article>
</template>
