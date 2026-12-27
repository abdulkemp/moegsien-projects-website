<script setup>
import LogoMark from '@/components/LogoMark.vue'
import ContactDetails from '@/components/ContactDetails.vue'
import { business } from '@/config/business'
import { navigation } from '@/data/navigation'
import { services } from '@/data/services'

const year = new Date().getFullYear()
// Only accounts with a web address are shown.
const socials = business.social.filter((item) => item.url)
</script>

<template>
  <footer class="bg-charcoal text-silver">
    <div class="shell grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.7fr_1.2fr_1.2fr]">
      <div>
        <LogoMark />
        <p class="mt-5 max-w-sm">{{ business.description }}</p>
        <ul v-if="socials.length" class="mt-6 space-y-1 text-base">
          <li v-for="item in socials" :key="item.label">
            <a :href="item.url" class="text-white hover:text-pink" rel="noopener" target="_blank">{{ item.label }}</a>
          </li>
        </ul>
      </div>
      <nav aria-label="Footer">
        <h2 class="text-xl text-white">Pages</h2>
        <ul class="mt-4 space-y-2">
          <li v-for="item in navigation" :key="item.to"><RouterLink :to="item.to" class="hover:text-pink">{{ item.label }}</RouterLink></li>
        </ul>
      </nav>
      <div>
        <h2 class="text-xl text-white">Services</h2>
        <ul class="mt-4 space-y-2">
          <li v-for="service in services" :key="service.id"><RouterLink :to="'/services#' + service.id" class="hover:text-pink">{{ service.title }}</RouterLink></li>
        </ul>
      </div>
      <div>
        <h2 class="mb-4 text-xl text-white">Contact</h2>
        <ContactDetails />
      </div>
    </div>
    <div class="border-t border-white/10">
      <p class="shell flex flex-wrap gap-x-6 gap-y-2 py-6 text-base">
        <span>© {{ year }} {{ business.name }}, {{ business.city }}. All rights reserved.</span>
        <RouterLink to="/privacy" class="underline underline-offset-4 hover:text-pink">Privacy notice</RouterLink>
      </p>
    </div>
  </footer>
</template>
