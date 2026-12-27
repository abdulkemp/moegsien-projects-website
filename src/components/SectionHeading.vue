<script setup>
defineProps({
  title: { type: String, required: true },
  intro: { type: String, default: '' },
  dark: { type: Boolean, default: false },
})
</script>

<template>
  <div class="max-w-2xl">
    <h2 :class="['text-4xl leading-[1.05] sm:text-5xl', dark ? 'text-white' : 'text-charcoal']">{{ title }}</h2>
    <p v-if="intro" :class="['mt-4 text-xl leading-relaxed', dark ? 'text-silver' : 'text-ink-soft']">{{ intro }}</p>
  </div>
</template>
