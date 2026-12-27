<script setup>
import BaseButton from '@/components/BaseButton.vue'
</script>

<template>
  <section class="hero-glow bg-steel">
    <div class="shell flex flex-col gap-8 py-16 lg:flex-row lg:items-center lg:justify-between">
      <div class="max-w-2xl">
        <span class="mb-5 block h-1.5 w-16 rounded-full bg-pink" aria-hidden="true"></span>
        <h2 class="text-4xl text-white sm:text-5xl">Have a part, repair or project in mind?</h2>
        <p class="mt-3 text-xl text-silver">Tell us what you need. Drawings and photographs help, but you can start without them.</p>
      </div>
      <BaseButton to="/contact" class="shrink-0">Request a quote</BaseButton>
    </div>
  </section>
</template>
