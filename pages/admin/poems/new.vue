<script setup lang="ts">
import {
  getFetchErrorDataCode,
  getFetchErrorMessage,
  getFetchErrorStatus,
} from '~/utils/site/fetchApiError'
import type { AdminPoemFormModel } from '~/components/admin/AdminPoemForm.vue'

definePageMeta({ layout: 'admin', middleware: ['admin'] })

const { t } = useI18n()
useSeoMeta({ title: computed(() => t('seo.adminNewPoem')) })

const router = useRouter()
const loading = ref(false)
const error = ref('')

const { data: authors } = await useFetch<{ data: { id: string; name: string }[] }>('/api/authors', {
  params: { limit: 200 },
})
const { data: tags } =
  await useFetch<{ id: string; name: string; slug: string; color: string | null }[]>('/api/tags')

const form = reactive<AdminPoemFormModel>({
  title: '',
  content: '',
  authorId: '',
  language: 'en',
  source: 'classic',
  sourceUrl: '',
  featured: false,
  tagIds: [],
})

const authorOptions = computed(() => authors.value?.data ?? [])
const tagOptions = computed(() => tags.value ?? [])

async function submit() {
  if (!form.title || !form.content || !form.authorId) {
    error.value = t('admin.poemForm.requiredFields')
    return
  }
  loading.value = true
  error.value = ''
  try {
    const poem = await $fetch<{ slug: string }>('/api/poems', { method: 'POST', body: form })
    router.push(`/admin/poems/${poem.slug}`)
  } catch (err: unknown) {
    const status = getFetchErrorStatus(err)
    const code = getFetchErrorDataCode(err)
    if (status === 409 || code === 'DUPLICATE_POEM_TITLE') {
      error.value = t('authors.duplicatePoemTitle')
    } else {
      error.value = getFetchErrorMessage(err) ?? t('admin.poemForm.createFailed')
    }
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="admin-page">
    <div class="admin-page__header admin-page__header--form">
      <NuxtLink to="/admin/poems" class="admin-page__back">{{
        t('admin.poemForm.backPoems')
      }}</NuxtLink>
      <h1 class="admin-page__title">{{ t('admin.poemForm.newTitle') }}</h1>
    </div>

    <AdminPoemForm
      v-model="form"
      :loading="loading"
      :error="error"
      :authors="authorOptions"
      :tags="tagOptions"
      :submit-label="t('admin.poemForm.create')"
      :saving-label="t('admin.poemForm.saving')"
      :featured-label="t('admin.poemForm.featuredNew')"
      show-placeholders
      require-author-empty-option
      @submit="submit"
    />
  </div>
</template>
