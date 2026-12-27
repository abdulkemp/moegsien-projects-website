<script setup>
import PhotoSlot from '@/components/PhotoSlot.vue'

defineProps({
  project: { type: Object, required: true },
  tall: { type: Boolean, default: false },
})
defineEmits(['open'])
</script>

<template>
  <button type="button" class="group block w-full text-left" aria-haspopup="dialog" @click="$emit('open', project)">
    <PhotoSlot :name="project.photo" :alt="project.alt" sizes="(min-width: 768px) 50vw, 100vw" :class="[tall ? 'aspect-[4/3] lg:aspect-[16/11]' : 'aspect-[4/3]', 'card-zoom']" />
    <span class="mt-4 block font-heading text-2xl font-bold group-hover:text-pink-deep">{{ project.title }}</span>
    <span class="mt-1 block text-ink-soft">{{ project.description }}</span>
    <span v-if="project.categories.length" class="mt-3 flex flex-wrap gap-2">
      <span v-for="category in project.categories" :key="category" class="rounded-full border border-silver px-3 py-0.5 text-base">{{ category }}</span>
    </span>
  </button>
</template>
