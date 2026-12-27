<script setup>
// Shows the optimised photograph, or a labelled slot until the file is added.
import { computed } from 'vue'
import manifest from '@/data/photos.generated.json'

const props = defineProps({
  name: { type: String, required: true },
  alt: { type: String, required: true },
  sizes: { type: String, default: '100vw' },
  eager: { type: Boolean, default: false },
  radius: { type: String, default: 'rounded-2xl' },
})

const photo = computed(() => manifest[props.name])
const src = computed(() => (photo.value ? `${import.meta.env.BASE_URL}photos/${props.name}-${photo.value.widths.at(-1)}.webp` : ''))
const srcset = computed(() =>
  photo.value ? photo.value.widths.map((w) => `${import.meta.env.BASE_URL}photos/${props.name}-${w}.webp ${w}w`).join(', ') : '',
)
</script>

<template>
  <div :class="['relative overflow-hidden bg-steel', radius]">
    <img v-if="photo" :src="src" :srcset="srcset" :sizes="sizes" :alt="alt" :width="photo.width" :height="photo.height" :loading="eager ? 'eager' : 'lazy'" :fetchpriority="eager ? 'high' : 'auto'" class="absolute inset-0 size-full object-cover transition-transform duration-700 ease-out" />
    <div v-else class="hatch absolute inset-0 flex items-center justify-center p-4 text-center" role="img" :aria-label="'Photograph not yet added: ' + alt">
      <p class="bg-steel px-3 py-2 text-base text-silver">Photo to be added<br /><span class="font-semibold text-white">{{ name }}.jpeg</span></p>
    </div>
  </div>
</template>
