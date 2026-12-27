<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

const props = defineProps({
  to: { type: [String, Object], default: null },
  href: { type: String, default: '' },
  variant: { type: String, default: 'primary' },
  type: { type: String, default: 'button' },
})

const styles = {
  primary: 'bg-pink text-charcoal hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_10px_26px_-10px_rgb(235_33_135/0.7)]',
  outline: 'border border-silver text-white hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-charcoal',
  dark: 'bg-charcoal text-white hover:-translate-y-0.5 hover:bg-steel hover:shadow-lg',
}
const tag = computed(() => (props.to ? RouterLink : props.href ? 'a' : 'button'))
const attrs = computed(() => (props.to ? { to: props.to } : props.href ? { href: props.href } : { type: props.type }))
</script>

<template>
  <component :is="tag" v-bind="attrs" :class="['inline-flex min-h-12 items-center justify-center rounded-full px-7 py-3 text-lg font-semibold transition duration-200 active:translate-y-0 disabled:opacity-60', styles[variant]]">
    <slot />
  </component>
</template>
