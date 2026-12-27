<script setup>
defineProps({
  id: { type: String, required: true },
  label: { type: String, required: true },
  error: { type: String, default: '' },
  hint: { type: String, default: '' },
  optional: { type: Boolean, default: false },
})
</script>

<template>
  <div>
    <label :for="id" class="font-semibold">{{ label }}<span v-if="optional" class="font-normal text-ink-soft"> (optional)</span></label>
    <slot :described="error ? id + '-error' : hint ? id + '-hint' : undefined" :invalid="error ? 'true' : 'false'" />
    <p v-if="error" :id="id + '-error'" class="mt-1 text-base font-semibold text-red-700">{{ error }}</p>
    <p v-else-if="hint" :id="id + '-hint'" class="mt-1 text-base text-ink-soft">{{ hint }}</p>
  </div>
</template>
