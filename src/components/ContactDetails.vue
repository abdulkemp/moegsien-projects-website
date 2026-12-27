<script setup>
import { business } from '@/config/business'

const address = business.streetAddress
  ? [business.streetAddress, business.city, business.postalCode].filter(Boolean).join(', ')
  : ''
const directions = address ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(address + ', South Africa') : ''
const rows = [
  { label: 'Phone', value: business.phone, href: 'tel:' + business.phone.replace(/\s/g, ''), missing: '[Contact number to be confirmed]' },
  { label: 'Email', value: business.email, href: 'mailto:' + business.email, missing: '[Email address to be confirmed]' },
  { label: 'Workshop', value: address, href: '', missing: '[Street address to be confirmed], Cape Town' },
]
</script>

<template>
  <dl class="space-y-4">
    <div v-for="row in rows" :key="row.label">
      <dt class="text-base text-silver">{{ row.label }}</dt>
      <dd class="font-semibold break-words text-white">
        <a v-if="row.value && row.href" :href="row.href" class="underline decoration-pink underline-offset-4">{{ row.value }}</a>
        <span v-else-if="row.value">{{ row.value }}</span>
        <span v-else class="font-normal">{{ row.missing }}</span>
        <a v-if="row.label === 'Workshop' && directions" :href="directions" target="_blank" rel="noopener" class="mt-1 block font-normal text-pink underline underline-offset-4">Get directions (opens Google Maps)</a>
      </dd>
    </div>
    <div v-if="business.hours?.length">
      <dt class="text-base text-silver">Opening hours</dt>
      <dd class="text-white">
        <ul class="space-y-1">
          <li v-for="day in business.hours" :key="day.label" class="flex flex-wrap justify-between gap-x-4">
            <span>{{ day.label }}</span>
            <span class="font-semibold">{{ day.closed ? 'Closed' : day.opens + ' to ' + day.closes }}</span>
          </li>
        </ul>
      </dd>
    </div>
  </dl>
</template>
