<script setup>
const points = [
  { title: 'A broken or worn part', text: 'Bring it in. We will look at repairing, modifying or remaking it.', type: 'Repairs and maintenance' },
  { title: 'A sample', text: 'Show us the part you want copied, adapted or made in quantity.', type: 'Custom manufacturing' },
  { title: 'A drawing or specification', text: 'Send it through and we will assess it and quote.', type: 'General engineering' },
  { title: 'Only a problem or an idea', text: 'Describe what needs to happen. Choosing the process is our job.', type: 'Not sure yet' },
]
</script>

<template>
  <ul class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
    <li v-for="point in points" :key="point.title" class="overflow-hidden rounded-2xl bg-steel ring-1 ring-white/10 transition duration-300 hover:-translate-y-1 hover:ring-pink/60">
      <RouterLink :to="{ path: '/contact', query: { type: point.type } }" class="group flex h-full flex-col p-6">
        <h3 class="text-2xl text-white">{{ point.title }}</h3>
        <p class="mt-2 mb-6 text-silver">{{ point.text }}</p>
        <span class="mt-auto font-semibold text-pink underline-offset-4 group-hover:underline">Start an enquiry</span>
      </RouterLink>
    </li>
  </ul>
</template>
