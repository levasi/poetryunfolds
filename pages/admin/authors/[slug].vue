<script setup lang="ts">
import { getFetchErrorMessage } from '~/utils/site/fetchApiError'
import type { AdminAuthorFormModel } from '~/components/admin/AdminAuthorForm.vue'

definePageMeta({ layout: 'admin', middleware: ['admin'] })

const { t } = useI18n()

const route = useRoute()
const router = useRouter()
const slug = route.params.slug as string
const loading = ref(false)
const error = ref('')

type AuthorDetail = {
  author: {
    name: string
    bio: string | null
    nationality: string | null
    birthYear: number | null
    deathYear: number | null
    imageUrl: string | null
  }
}

const { data } = await useFetch<AuthorDetail>(`/api/authors/${slug}`)
if (!data.value) throw createError({ statusCode: 404 })

const author = computed(() => data.value?.author)
useSeoMeta({ title: computed(() => t('seo.adminEditAuthor', { name: author.value?.name ?? '' })) })

const form = reactive<AdminAuthorFormModel>({
  name: author.value?.name ?? '',
  bio: author.value?.bio ?? '',
  nationality: author.value?.nationality ?? '',
  birthYear: author.value?.birthYear ?? null,
  deathYear: author.value?.deathYear ?? null,
  imageUrl: author.value?.imageUrl ?? '',
})

async function submit() {
  loading.value = true
  error.value = ''
  try {
    await $fetch(`/api/authors/${slug}`, {
      method: 'PUT',
      body: {
        ...form,
        birthYear: form.birthYear || null,
        deathYear: form.deathYear || null,
        imageUrl: form.imageUrl || null,
      },
    })
    router.push('/admin/authors')
  } catch (err: unknown) {
    error.value = getFetchErrorMessage(err) ?? t('admin.authors.updateFailed')
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="admin-page">
    <div class="admin-page__header admin-page__header--form">
      <NuxtLink to="/admin/authors" class="admin-page__back">{{
        t('admin.authors.backList')
      }}</NuxtLink>
      <h1 class="admin-page__title admin-page__title--truncate">
        {{ t('admin.authors.editTitle', { name: form.name }) }}
      </h1>
    </div>

    <AdminAuthorForm
      v-model="form"
      :loading="loading"
      :error="error"
      :name-label="t('admin.authors.name')"
      :submit-label="t('admin.authors.save')"
      :saving-label="t('admin.authors.saving')"
      @submit="submit"
    />
  </div>
</template>
