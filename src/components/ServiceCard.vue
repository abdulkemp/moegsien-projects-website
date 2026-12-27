<script setup>
defineProps({ service: { type: Object, required: true } })
</script>

<template>
  <RouterLink :to="'/services#' + service.id" class="group block h-full rounded-2xl border border-charcoal/10 bg-paper p-6 transition duration-300 hover:-translate-y-1 hover:border-pink hover:shadow-xl hover:shadow-charcoal/10">
    <h3 class="text-2xl group-hover:text-pink-deep">{{ service.title }}</h3>
    <p class="mt-2 text-ink-soft">{{ service.summary }}</p>
  </RouterLink>
</template>
