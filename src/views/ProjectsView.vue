<script setup>
import { computed, ref } from 'vue'
import PageHero from '@/components/PageHero.vue'
import ProjectCard from '@/components/ProjectCard.vue'
import ProjectDialog from '@/components/ProjectDialog.vue'
import BaseButton from '@/components/BaseButton.vue'
import QuoteBanner from '@/components/QuoteBanner.vue'
import BeforeAfter from '@/components/BeforeAfter.vue'
import { beforeAfter, categories, projects } from '@/data/projects'

const filter = ref('All')
const selected = ref(null)
const filters = ['All', ...categories]
const visible = computed(() =>
  filter.value === 'All' ? projects : projects.filter((p) => p.categories.includes(filter.value)),
)
</script>

<template>
  <PageHero title="Workshop and project gallery" intro="Photographs of our workshop, machinery and parts. Select a photograph for a closer look." />

  <section class="bg-charcoal py-14 lg:py-20" aria-labelledby="before-after-title">
    <div class="shell text-white">
      <h2 id="before-after-title" class="text-4xl sm:text-5xl">Before and after</h2>
      <p class="mt-3 max-w-2xl text-xl text-silver">A worn part on the left, and what we machined on the right.</p>
      <ul class="mt-10 grid gap-x-8 gap-y-12 lg:grid-cols-2">
        <li v-for="item in beforeAfter" :key="item.photo" :class="item.aspect ? 'lg:col-span-2 lg:mx-auto lg:w-full lg:max-w-3xl' : ''"><BeforeAfter :item="item" /></li>
      </ul>
    </div>
  </section>

  <section class="py-14 lg:py-20">
    <div class="shell">
      <h2 class="mb-6 text-4xl sm:text-5xl">Workshop and machinery</h2>
      <div role="group" aria-label="Filter by category" class="flex flex-wrap gap-2">
        <button v-for="name in filters" :key="name" type="button" :aria-pressed="filter === name" :class="['min-h-11 rounded-full border px-5 py-2 text-base font-semibold transition-colors', filter === name ? 'border-charcoal bg-charcoal text-white' : 'border-silver bg-white hover:border-charcoal']" @click="filter = name">{{ name }}</button>
      </div>
      <p class="sr-only" aria-live="polite">{{ visible.length }} shown</p>

      <ul v-if="visible.length" class="mt-10 grid gap-x-8 gap-y-12 md:grid-cols-2">
        <li v-for="project in visible" :key="project.photo"><ProjectCard :project="project" tall @open="selected = $event" /></li>
      </ul>
      <div v-else class="mt-10 border border-dashed border-silver bg-white p-10 text-center">
        <h2 class="text-3xl">No {{ filter.toLowerCase() }} photographs yet</h2>
        <p class="mx-auto mt-2 max-w-xl text-ink-soft">We are still adding to the gallery. Ask us about this kind of work.</p>
        <BaseButton to="/contact" variant="dark" class="mt-6">Send an enquiry</BaseButton>
      </div>
    </div>
    <ProjectDialog :project="selected" @close="selected = null" />
  </section>

  <QuoteBanner />
</template>
