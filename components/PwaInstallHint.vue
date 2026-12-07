<script setup lang="ts">
const DISMISS_KEY = 'ph-pwa-install-dismissed'
const IOS_HINT_KEY = 'ph-pwa-ios-hint-dismissed'

const { t } = useI18n()
const { $pwa } = useNuxtApp()

type HintMode = 'chrome' | 'ios' | null
const mode = ref<HintMode>(null)

function isStandaloneDisplay(): boolean {
  if (typeof window === 'undefined') return false
  const mq = window.matchMedia('(display-mode: standalone)').matches
  const iosStandalone =
    'standalone' in navigator &&
    Boolean((navigator as Navigator & { standalone?: boolean }).standalone)
  return mq || iosStandalone
}

function isIosSafari(): boolean {
  if (typeof navigator === 'undefined') return false
  const ua = navigator.userAgent
  const iOS =
    /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)
  const webkit = /WebKit/.test(ua)
  const notOther = !/CriOS|FxiOS|EdgiOS|OPiOS|DuckDuckGo/.test(ua)
  return iOS && webkit && notOther
}

function wasDismissed(): boolean {
  try {
    return localStorage.getItem(DISMISS_KEY) === '1'
  } catch {
    return false
  }
}

onMounted(() => {
  if (isStandaloneDisplay() || wasDismissed()) return

  const stop = watch(
    () => Boolean($pwa?.showInstallPrompt),
    (show) => {
      if (show && !isStandaloneDisplay() && !wasDismissed()) mode.value = 'chrome'
    },
    { immediate: true },
  )

  if (!$pwa?.showInstallPrompt && isIosSafari()) {
    try {
      if (localStorage.getItem(IOS_HINT_KEY) !== '1') mode.value = 'ios'
    } catch {
      mode.value = 'ios'
    }
  }

  onBeforeUnmount(() => stop())
})

async function install() {
  await $pwa?.install()
  mode.value = null
}

function dismiss() {
  const current = mode.value
  mode.value = null
  if (current === 'chrome') $pwa?.cancelInstall()
  try {
    localStorage.setItem(DISMISS_KEY, '1')
    if (current === 'ios') localStorage.setItem(IOS_HINT_KEY, '1')
  } catch {
    /* ignore */
  }
}
</script>

<template>
  <Teleport to="body">
    <Transition name="pwa-install">
      <div v-if="mode" class="ds-banner ds-banner-info pwa-install-hint" role="status">
        <p class="pwa-install-hint__message">
          {{ mode === 'chrome' ? t('pwa.installMessage') : t('pwa.iosHint') }}
        </p>
        <div class="pwa-install-hint__actions">
          <button
            v-if="mode === 'chrome'"
            type="button"
            class="pwa-install-hint__primary"
            @click="install"
          >
            {{ t('pwa.install') }}
          </button>
          <button type="button" class="pwa-install-hint__dismiss" @click="dismiss">
            {{ t('pwa.dismiss') }}
          </button>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
