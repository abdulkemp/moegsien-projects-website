<script setup>
import BaseButton from '@/components/BaseButton.vue'
</script>

<template>
  <section class="section">
    <div class="shell">
      <h1 class="text-5xl">Page not found</h1>
      <p class="mt-4">The address may have changed or been typed incorrectly.</p>
      <BaseButton to="/" variant="dark" class="mt-6">Go to the home page</BaseButton>
    </div>
  </section>
</template>
