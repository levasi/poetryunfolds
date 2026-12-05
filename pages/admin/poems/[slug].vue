<script setup lang="ts">
import type { Poem } from '~/composables/reader/usePoems'
import { getFetchErrorMessage } from '~/utils/site/fetchApiError'
import type { AdminPoemFormModel } from '~/components/admin/AdminPoemForm.vue'

definePageMeta({ layout: 'admin', middleware: ['admin'] })

const { t } = useI18n()

const route = useRoute()
const router = useRouter()
const slug = route.params.slug as string
const loading = ref(false)
const error = ref('')

const { data: poem } = await useFetch<Poem>(`/api/poems/${slug}`)
if (!poem.value) throw createError({ statusCode: 404 })

useSeoMeta({ title: computed(() => t('seo.adminEditPoem', { title: poem.value?.title ?? '' })) })

const { data: authors } = await useFetch<{ data: { id: string; name: string }[] }>('/api/authors', {
  params: { limit: 200 },
})
const { data: tags } = await useFetch<{ id: string; name: string; slug: string }[]>('/api/tags')

const form = reactive<AdminPoemFormModel>({
  title: poem.value?.title ?? '',
  content: poem.value?.content ?? '',
  authorId: poem.value?.authorId ?? '',
  language: poem.value?.language ?? 'en',
  source: poem.value?.source ?? 'classic',
  sourceUrl: poem.value?.sourceUrl ?? '',
  featured: poem.value?.featured ?? false,
  tagIds: poem.value?.poemTags?.map((pt) => pt.tag.id) ?? [],
})

const authorOptions = computed(() => authors.value?.data ?? [])
const tagOptions = computed(() => tags.value ?? [])

async function submit() {
  loading.value = true
  error.value = ''
  try {
    // Typed $fetch routes only expose GET for this path; mutate via cast.
    await $fetch(`/api/poems/${encodeURIComponent(slug)}`, {
      method: 'PUT',
      body: { ...form },
    } as never)
    router.push('/admin/poems')
  } catch (err: unknown) {
    error.value = getFetchErrorMessage(err) ?? t('admin.poemForm.updateFailed')
  } finally {
    loading.value = false
  }
}

async function deletePoem() {
  if (!confirm(t('admin.poemForm.deleteConfirm'))) return
  await $fetch(`/api/poems/${encodeURIComponent(slug)}`, { method: 'DELETE' } as never)
  router.push('/admin/poems')
}
</script>

<template>
  <div class="admin-page">
    <div class="admin-page__header">
      <div class="admin-page__cell-row" style="flex: 1; min-width: 0">
        <NuxtLink to="/admin/poems" class="admin-page__back">{{
          t('admin.poemForm.backPoems')
        }}</NuxtLink>
        <h1 class="admin-page__title admin-page__title--truncate">
          {{ t('admin.poemForm.editTitle', { title: form.title }) }}
        </h1>
      </div>
      <button
        type="button"
        class="admin-page__action admin-page__action--danger"
        @click="deletePoem"
      >
        {{ t('admin.poemForm.delete') }}
      </button>
    </div>

    <AdminPoemForm
      v-model="form"
      :loading="loading"
      :error="error"
      :authors="authorOptions"
      :tags="tagOptions"
      :submit-label="t('admin.poemForm.save')"
      :saving-label="t('admin.poemForm.saving')"
      :featured-label="t('admin.poemForm.featuredEdit')"
      @submit="submit"
    />
  </div>
</template>
