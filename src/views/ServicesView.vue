<script setup>
import PageHero from '@/components/PageHero.vue'
import PhotoSlot from '@/components/PhotoSlot.vue'
import BeforeAfter from '@/components/BeforeAfter.vue'
import { beforeAfter } from '@/data/projects'
import BaseButton from '@/components/BaseButton.vue'
import SectionHeading from '@/components/SectionHeading.vue'
import QuoteBanner from '@/components/QuoteBanner.vue'
import { services } from '@/data/services'
import { enquiryTypes } from '@/lib/enquiry'

// enquiryTypes is in the same order as services.
const quoteLink = (index) => ({ path: '/contact', query: { type: enquiryTypes[index] } })
</script>

<template>
  <PageHero title="Engineering services" intro="These are the main kinds of work we take on. Not sure which one fits? Describe the part or the problem and we will tell you how we would handle it." />

  <nav aria-label="Services on this page" class="border-b border-silver bg-white">
    <ul class="shell flex flex-wrap gap-x-7 gap-y-2 py-4 text-base font-semibold">
      <li v-for="service in services" :key="service.id"><RouterLink :to="'/services#' + service.id" class="hover:text-pink-deep">{{ service.title }}</RouterLink></li>
      <li><RouterLink to="/services#materials" class="hover:text-pink-deep">Materials</RouterLink></li>
    </ul>
  </nav>

  <section v-for="(service, index) in services" :id="service.id" :key="service.id" :class="['py-16 lg:py-20', index % 2 ? 'bg-white' : 'bg-paper']">
    <div class="shell grid items-start gap-10 lg:grid-cols-2 lg:gap-20">
      <div :class="index % 2 ? 'lg:order-2' : ''">
        <SectionHeading :title="service.title" :intro="service.summary" />
        <p class="mt-5 max-w-2xl">{{ service.detail }}</p>
        <BaseButton :to="quoteLink(index)" variant="dark" class="mt-7">Request a quote</BaseButton>
      </div>
      <div>
        <PhotoSlot v-if="service.photo" :name="service.photo" :alt="service.title + ' at Moegsien Projects, Cape Town'" sizes="(min-width: 1024px) 50vw, 100vw" class="mb-6 aspect-[16/10]" />
        <div class="rounded-2xl border-t-4 border-pink bg-steel p-6 text-white">
          <h3 class="text-2xl">Helpful to bring or send</h3>
          <ul class="mt-3 divide-y divide-white/15">
            <li v-for="item in service.bring" :key="item" class="py-2.5">{{ item }}</li>
          </ul>
        </div>
      </div>
    </div>
  </section>

  <section id="materials" class="section bg-charcoal">
    <div class="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
      <div>
        <SectionHeading dark title="Materials and capabilities" intro="We work with various materials and can assess projects with different material requirements." />
        <p class="mt-5 text-silver">If you know the material you need, include it in your enquiry. If you do not, tell us where the part is used and what it has to withstand, or bring in the old one.</p>
      </div>
      <div class="text-white"><BeforeAfter :item="beforeAfter[0]" /></div>
    </div>
  </section>

  <QuoteBanner />
</template>
