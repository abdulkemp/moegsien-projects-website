<script setup>
import PhotoSlot from '@/components/PhotoSlot.vue'

defineProps({
  title: { type: String, required: true },
  intro: { type: String, required: true },
  photo: { type: String, default: '' },
  alt: { type: String, default: '' },
})
</script>

<template>
  <section class="hero-glow bg-steel">
    <div :class="['grid', photo ? 'lg:grid-cols-2' : '']">
      <div :class="['py-16 lg:py-24', photo ? 'px-5 sm:px-8 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:pr-12' : 'shell']">
        <h1 class="max-w-3xl text-5xl leading-none text-white sm:text-6xl">{{ title }}</h1>
        <p class="mt-6 max-w-xl text-xl leading-relaxed text-silver">{{ intro }}</p>
      </div>
      <PhotoSlot v-if="photo" :name="photo" :alt="alt" sizes="(min-width: 1024px) 50vw, 100vw" eager radius="rounded-none lg:rounded-l-[3rem]" class="min-h-64 lg:min-h-96" />
    </div>
  </section>
</template>
