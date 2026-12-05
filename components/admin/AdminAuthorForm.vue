<script setup lang="ts">
export type AdminAuthorFormModel = {
  name: string
  bio: string
  nationality: string
  birthYear: number | null
  deathYear: number | null
  imageUrl: string
}

const form = defineModel<AdminAuthorFormModel>({ required: true })

defineProps<{
  loading: boolean
  error: string
  submitLabel: string
  savingLabel: string
  nameLabel: string
  showPlaceholders?: boolean
}>()

const emit = defineEmits<{ submit: [] }>()
const { t } = useI18n()
</script>

<template>
  <form class="admin-page__form" @submit.prevent="emit('submit')">
    <div v-if="error" class="admin-page__error">{{ error }}</div>

    <div>
      <label class="admin-page__field-label">{{ nameLabel }}</label>
      <input
        v-model="form.name"
        type="text"
        required
        class="admin-input"
        :placeholder="showPlaceholders ? t('admin.authors.placeholderName') : undefined"
      />
    </div>

    <div>
      <label class="admin-page__field-label">{{ t('admin.authors.bio') }}</label>
      <textarea
        v-model="form.bio"
        rows="4"
        class="admin-input"
        :placeholder="showPlaceholders ? t('admin.authors.placeholderBio') : undefined"
      />
    </div>

    <div>
      <label class="admin-page__field-label">{{ t('admin.authors.nationality') }}</label>
      <input
        v-model="form.nationality"
        type="text"
        class="admin-input"
        :placeholder="showPlaceholders ? t('admin.authors.placeholderNationality') : undefined"
      />
    </div>

    <div class="admin-page__year-grid">
      <div>
        <label class="admin-page__field-label">{{ t('admin.authors.birthYear') }}</label>
        <input
          v-model.number="form.birthYear"
          type="number"
          min="500"
          max="2024"
          class="admin-input"
          :placeholder="showPlaceholders ? '1874' : undefined"
        />
      </div>
      <div>
        <label class="admin-page__field-label">{{ t('admin.authors.deathYear') }}</label>
        <input
          v-model.number="form.deathYear"
          type="number"
          min="500"
          max="2024"
          class="admin-input"
          :placeholder="showPlaceholders ? '1963' : undefined"
        />
      </div>
    </div>

    <div>
      <label class="admin-page__field-label">
        {{ t('admin.authors.photoUrl') }}
        <span v-if="showPlaceholders" class="admin-page__optional">{{
          t('admin.poemForm.optional')
        }}</span>
      </label>
      <input v-model="form.imageUrl" type="url" class="admin-input" placeholder="https://…" />
    </div>

    <div class="admin-page__form-actions">
      <button type="submit" :disabled="loading" class="admin-page__btn-brand">
        {{ loading ? savingLabel : submitLabel }}
      </button>
      <NuxtLink to="/admin/authors" class="admin-page__btn-ghost">{{
        t('admin.authors.cancel')
      }}</NuxtLink>
    </div>
  </form>
</template>
