<script setup lang="ts">
import { getFetchErrorMessage } from '~/utils/site/fetchApiError'
import type { AdminAuthorFormModel } from '~/components/admin/AdminAuthorForm.vue'

definePageMeta({ layout: 'admin', middleware: ['admin'] })

const { t } = useI18n()
useSeoMeta({ title: computed(() => t('seo.adminNewAuthor')) })

const router = useRouter()
const loading = ref(false)
const error = ref('')

const form = reactive<AdminAuthorFormModel>({
  name: '',
  bio: '',
  nationality: '',
  birthYear: null,
  deathYear: null,
  imageUrl: '',
})

async function submit() {
  if (!form.name) {
    error.value = t('admin.authors.nameRequiredError')
    return
  }
  loading.value = true
  error.value = ''
  try {
    const author = await $fetch<{ slug: string }>('/api/authors', {
      method: 'POST',
      body: {
        ...form,
        birthYear: form.birthYear || undefined,
        deathYear: form.deathYear || undefined,
        imageUrl: form.imageUrl || undefined,
      },
    })
    router.push(`/admin/authors/${author.slug}`)
  } catch (err: unknown) {
    error.value = getFetchErrorMessage(err) ?? t('admin.authors.createFailed')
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
      <h1 class="admin-page__title">{{ t('admin.authors.newTitle') }}</h1>
    </div>

    <AdminAuthorForm
      v-model="form"
      :loading="loading"
      :error="error"
      :name-label="t('admin.authors.nameRequired')"
      :submit-label="t('admin.authors.create')"
      :saving-label="t('admin.authors.saving')"
      show-placeholders
      @submit="submit"
    />
  </div>
</template>
