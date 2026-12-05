<script setup lang="ts">
export type AdminPoemFormModel = {
  title: string
  content: string
  authorId: string
  language: string
  source: string
  sourceUrl: string
  featured: boolean
  tagIds: string[]
}

export type AdminPoemAuthorOption = { id: string; name: string }
export type AdminPoemTagOption = {
  id: string
  name: string
  slug: string
  color?: string | null
}

const form = defineModel<AdminPoemFormModel>({ required: true })

defineProps<{
  loading: boolean
  error: string
  authors: AdminPoemAuthorOption[]
  tags: AdminPoemTagOption[]
  submitLabel: string
  savingLabel: string
  featuredLabel: string
  showPlaceholders?: boolean
  requireAuthorEmptyOption?: boolean
}>()

const emit = defineEmits<{ submit: [] }>()
const { t } = useI18n()
const { labelForTag } = useTagLabel()

function toggleTag(id: string) {
  const i = form.value.tagIds.indexOf(id)
  if (i === -1) form.value.tagIds.push(id)
  else form.value.tagIds.splice(i, 1)
}
</script>

<template>
  <form class="admin-page__form" @submit.prevent="emit('submit')">
    <div v-if="error" class="admin-page__error">{{ error }}</div>

    <div>
      <label class="admin-page__field-label">{{
        showPlaceholders ? t('admin.poemForm.titleRequired') : t('admin.poemForm.title')
      }}</label>
      <input
        v-model="form.title"
        type="text"
        required
        class="admin-input"
        :placeholder="showPlaceholders ? t('admin.poemForm.placeholderTitle') : undefined"
      />
    </div>

    <div>
      <label class="admin-page__field-label">{{
        showPlaceholders ? t('admin.poemForm.authorRequired') : t('admin.poemForm.author')
      }}</label>
      <select v-model="form.authorId" required class="admin-input">
        <option v-if="requireAuthorEmptyOption" value="">
          {{ t('admin.poemForm.selectAuthor') }}
        </option>
        <option v-for="a in authors" :key="a.id" :value="a.id">
          {{ a.name }}
        </option>
      </select>
    </div>

    <div>
      <label class="admin-page__field-label">{{
        showPlaceholders ? t('admin.poemForm.contentRequired') : t('admin.poemForm.content')
      }}</label>
      <textarea
        v-model="form.content"
        rows="14"
        required
        class="admin-input admin-input--mono"
        :placeholder="showPlaceholders ? t('admin.poemForm.placeholderContent') : undefined"
      />
      <p v-if="showPlaceholders" class="admin-page__hint-inline">
        {{ t('admin.poemForm.contentHint') }}
      </p>
    </div>

    <div class="admin-page__year-grid">
      <div>
        <label class="admin-page__field-label">{{ t('admin.poemForm.language') }}</label>
        <select v-model="form.language" class="admin-input">
          <option value="en">{{ t('lang.en') }}</option>
          <option value="ro">{{ t('lang.ro') }}</option>
          <option value="fr">{{ t('lang.fr') }}</option>
          <option value="de">{{ t('lang.de') }}</option>
          <option value="es">{{ t('lang.es') }}</option>
          <option value="ru">{{ t('lang.ru') }}</option>
        </select>
      </div>
      <div>
        <label class="admin-page__field-label">{{ t('admin.poemForm.source') }}</label>
        <select v-model="form.source" class="admin-input">
          <option value="classic">{{ t('admin.poemForm.sources.classic') }}</option>
          <option value="user-submitted">{{ t('admin.poemForm.sources.user') }}</option>
          <option value="imported">{{ t('admin.poemForm.sources.imported') }}</option>
        </select>
      </div>
    </div>

    <div>
      <label class="admin-page__field-label"
        >{{ t('admin.poemForm.sourceUrl') }}
        <span v-if="showPlaceholders" class="admin-page__optional">{{
          t('admin.poemForm.optional')
        }}</span></label
      >
      <input v-model="form.sourceUrl" type="url" class="admin-input" placeholder="https://…" />
    </div>

    <div v-if="tags.length">
      <label class="admin-page__field-label">{{ t('admin.poemForm.tags') }}</label>
      <div class="admin-page__tag-row">
        <button
          v-for="tag in tags"
          :key="tag.id"
          type="button"
          class="admin-page__tag-chip"
          :class="form.tagIds.includes(tag.id) ? 'admin-page__tag-chip--active' : ''"
          @click="toggleTag(tag.id)"
        >
          {{ labelForTag(tag.slug, tag.name) }}
        </button>
      </div>
    </div>

    <label class="admin-page__featured-row">
      <input
        v-model="form.featured"
        type="checkbox"
        :class="showPlaceholders ? 'admin-page__checkbox' : 'h-4 w-4 rounded accent-brand'"
      />
      <span class="admin-page__featured-label">{{ featuredLabel }}</span>
    </label>

    <div class="admin-page__form-actions">
      <button type="submit" :disabled="loading" class="admin-page__btn-brand">
        {{ loading ? savingLabel : submitLabel }}
      </button>
      <NuxtLink to="/admin/poems" class="admin-page__btn-ghost">
        {{ t('admin.poemForm.cancel') }}
      </NuxtLink>
    </div>
  </form>
</template>
