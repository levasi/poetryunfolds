<script setup lang="ts">
definePageMeta({ layout: 'auth' })

const { t } = useI18n()

useSeoMeta({ title: computed(() => t('seo.loginTitle')) })

const { googleEnabled, googleError, startGoogle } = await useGoogleAuthPage()
</script>

<template>
  <AuthShell
    :title="t('auth.welcomeBack')"
    :subtitle="t('auth.welcomeBackLead')"
    verse="Nu credeam să-nvăț a muri vrodată"
    attribution="MIHAI EMINESCU — ODĂ (ÎN METRU ANTIC)"
  >
    <DsBanner v-if="googleError" variant="danger" class="auth-page__banner">
      {{ googleError }}
    </DsBanner>

    <AuthGoogleButton v-if="googleEnabled" class="auth-page__google" @click="startGoogle" />

    <p class="auth-page__footer">
      {{ t('auth.noAccount') }}
      <NuxtLink to="/signup" class="auth-page__link">
        {{ t('auth.signUpLink') }}
      </NuxtLink>
    </p>
  </AuthShell>
</template>
