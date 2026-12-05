<script setup lang="ts">
definePageMeta({ layout: 'auth' })

const { t } = useI18n()

useSeoMeta({ title: computed(() => t('seo.signupTitle')) })

const { googleEnabled, googleError, startGoogle } = await useGoogleAuthPage()
</script>

<template>
  <AuthShell
    :title="t('auth.startReading')"
    :subtitle="t('auth.startReadingLead')"
    verse="A fost odată ca-n povești, a fost ca niciodată"
    attribution="MIHAI EMINESCU — LUCEAFĂRUL"
  >
    <DsBanner v-if="googleError" variant="danger" class="auth-page__banner">
      {{ googleError }}
    </DsBanner>

    <AuthGoogleButton v-if="googleEnabled" class="auth-page__google" @click="startGoogle" />

    <p class="auth-page__footer">
      {{ t('auth.haveAccount') }}
      <NuxtLink to="/login" class="auth-page__link">
        {{ t('auth.signInLink') }}
      </NuxtLink>
    </p>
  </AuthShell>
</template>
