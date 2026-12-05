<script setup lang="ts">
import { CAROUSEL_FONT_WEIGHT_PRESETS } from '~/utils/carousel/carouselFontWeights'

const model = defineModel<number>({ required: true })

const props = defineProps<{
  /** Accessible name for the weight control group. */
  label: string
}>()
</script>

<template>
  <div class="carousel-page__font-weight-pills" role="group" :aria-label="props.label">
    <button
      v-for="w in CAROUSEL_FONT_WEIGHT_PRESETS"
      :key="w"
      type="button"
      class="carousel-page__font-weight-pill"
      :class="{ 'carousel-page__font-weight-pill--active': model === w }"
      :aria-pressed="model === w"
      @click="model = w"
    >
      {{ w }}
    </button>
  </div>
</template>
