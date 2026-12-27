<script setup>
const steps = [
  ['Enquiry', 'Walk in, or send us the details with drawings or photographs.'],
  ['Assessment', 'We look at the requirement and work out how it can be done.'],
  ['Quotation', 'You receive a quote before work goes ahead.'],
  ['Work', 'The job is done in our workshop.'],
  ['Delivery', 'We hand over the completed work and remain your point of contact.'],
]
</script>

<template>
  <ol class="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
    <li v-for="(step, index) in steps" :key="step[0]" class="rounded-2xl border border-charcoal/10 bg-white p-5 shadow-sm">
      <span class="font-heading text-4xl font-bold text-pink-deep" aria-hidden="true">{{ index + 1 }}</span>
      <h3 class="mt-2 text-2xl">{{ step[0] }}</h3>
      <p class="mt-2 text-ink-soft">{{ step[1] }}</p>
    </li>
  </ol>
</template>
