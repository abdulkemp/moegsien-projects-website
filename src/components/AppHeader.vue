<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import LogoMark from '@/components/LogoMark.vue'
import BaseButton from '@/components/BaseButton.vue'
import { navigation } from '@/data/navigation'

const route = useRoute()
const open = ref(false)
watch(() => route.fullPath, () => (open.value = false))
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-white/10 bg-charcoal" @keydown.esc="open = false">
    <div class="shell flex h-20 items-center justify-between gap-4">
      <RouterLink to="/" aria-label="Moegsien Projects, home"><LogoMark /></RouterLink>

      <nav aria-label="Main" class="hidden items-center gap-8 lg:flex">
        <RouterLink v-for="item in navigation" :key="item.to" :to="item.to" class="border-b-2 border-transparent py-1 text-silver transition-colors duration-200 hover:border-white/30 hover:text-white" exact-active-class="!border-pink !text-white">{{ item.label }}</RouterLink>
        <BaseButton to="/contact">Request a quote</BaseButton>
      </nav>

      <button type="button" class="inline-flex size-11 shrink-0 items-center justify-center rounded-xl border border-white/25 text-white lg:hidden" :aria-expanded="open" aria-controls="mobile-menu" @click="open = !open">
        <span class="sr-only">Menu</span>
        <svg viewBox="0 0 24 24" class="size-6" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
          <path v-if="open" d="M6 6l12 12M18 6L6 18" />
          <path v-else d="M3 7h18M3 12h18M3 17h18" />
        </svg>
      </button>
    </div>

    <nav v-if="open" id="mobile-menu" aria-label="Mobile" class="menu-in border-t border-white/10 bg-charcoal lg:hidden">
      <div class="shell flex max-h-[calc(100dvh-5rem)] flex-col overflow-y-auto py-3">
        <RouterLink v-for="item in navigation" :key="item.to" :to="item.to" class="border-b border-white/10 py-3.5 text-xl text-silver" exact-active-class="!text-pink" @click="open = false">{{ item.label }}</RouterLink>
        <BaseButton to="/contact" class="mt-4 mb-2" @click="open = false">Request a quote</BaseButton>
      </div>
    </nav>
  </header>
</template>
