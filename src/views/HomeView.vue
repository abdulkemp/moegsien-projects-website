<script setup>
import PhotoSlot from '@/components/PhotoSlot.vue'
import BaseButton from '@/components/BaseButton.vue'
import SectionHeading from '@/components/SectionHeading.vue'
import ServiceCard from '@/components/ServiceCard.vue'
import ProjectCard from '@/components/ProjectCard.vue'
import ProjectDialog from '@/components/ProjectDialog.vue'
import StartingPoints from '@/components/StartingPoints.vue'
import QuoteBanner from '@/components/QuoteBanner.vue'
import { ref } from 'vue'
import { business } from '@/config/business'
import { services } from '@/data/services'
import BeforeAfter from '@/components/BeforeAfter.vue'
import { beforeAfter, projects } from '@/data/projects'

const featured = projects.filter((p) => p.featured).slice(0, 3)
const selected = ref(null)

const reasons = [
  ['One point of contact', 'We handle the enquiry, quotation and delivery from start to finish.'],
  ['Work shaped to your requirement', 'Manufacture, repair or modification, based on what you need the part to do.'],
  ['Flexible across materials', 'We work with various materials and assess each material requirement with the job.'],
  ['A workshop of our own', 'Milling, lathe and welding equipment in house.'],
]
const customers = [
  ['Industrial businesses', 'Replacement, modified and custom components for equipment you depend on.'],
  ['Commercial businesses', 'Made-to-requirement parts and metalwork for your products and premises.'],
  ['Walk-in customers', 'Bring the part, sample or idea to the workshop.'],
  ['Returning customers', 'Repeat and follow-on work from established business relationships.'],
]
</script>

<template>
  <section class="hero-glow bg-charcoal">
    <div class="grid lg:min-h-[calc(100svh-5rem)] lg:max-h-[52rem] lg:grid-cols-[1.05fr_0.95fr]">
      <div class="rise flex flex-col justify-center px-5 py-16 sm:px-8 lg:pr-12 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]">
        <h1 class="text-[clamp(3rem,6.4vw,5.5rem)] leading-[0.98] text-white">Engineering Solutions. Built Around Your Needs.</h1>
        <p class="mt-7 max-w-xl text-xl leading-relaxed text-silver">Machining, milling, lathe work, welding, fabrication, custom manufacturing and repairs from our engineering workshop in Cape Town.</p>
        <div class="mt-9 flex flex-col gap-3 sm:flex-row">
          <BaseButton to="/contact">Request a Quote</BaseButton>
          <BaseButton to="/services" variant="outline">Explore Our Capabilities</BaseButton>
        </div>
      </div>
      <PhotoSlot name="IMG_2221" alt="Metal lathe and machining workspace in the Moegsien Projects workshop" sizes="(min-width: 1024px) 48vw, 100vw" eager radius="rounded-none lg:rounded-l-[3rem]" class="min-h-72 sm:min-h-96" />
    </div>
  </section>

  <section class="section">
    <div class="shell grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
      <div>
        <SectionHeading title="Bring us the part, the drawing or the problem" />
        <p class="mt-6 text-xl leading-relaxed">{{ business.name }} is a Cape Town engineering workshop that manufactures, repairs, modifies and machines components and products to customer requirements.</p>
        <p class="mt-4 text-ink-soft">You do not need to know which process your job calls for. We assess it, quote it and manage it through to completion.</p>
        <RouterLink to="/about" class="mt-6 inline-block font-semibold text-pink-deep underline underline-offset-4">More about how we work</RouterLink>
      </div>
      <PhotoSlot name="IMG_2226" alt="Overview of the Moegsien Projects engineering workshop and machinery" sizes="(min-width: 1024px) 50vw, 100vw" class="aspect-[4/3]" />
    </div>
  </section>

  <section class="bg-charcoal py-16">
    <div class="shell">
      <h2 class="mb-8 text-3xl text-white sm:text-4xl">What are you starting with?</h2>
      <StartingPoints />
    </div>
  </section>

  <section class="section bg-white">
    <div class="shell">
      <SectionHeading title="Engineering capabilities" intro="The main kinds of work we take on in our workshop." />
      <ul class="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        <li v-for="service in services" :key="service.id"><ServiceCard :service="service" /></li>
        <li class="flex items-end"><BaseButton to="/services" variant="dark" class="w-full">See all services</BaseButton></li>
      </ul>
    </div>
  </section>

  <section class="section">
    <div class="shell">
      <div class="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading title="Featured work" intro="From our workshop and benches." />
        <RouterLink to="/projects" class="font-semibold text-pink-deep underline underline-offset-4">View the gallery</RouterLink>
      </div>
      <ul class="mt-12 grid gap-10 md:grid-cols-3">
        <li v-for="project in featured" :key="project.photo"><ProjectCard :project="project" @open="selected = $event" /></li>
      </ul>
    </div>
    <ProjectDialog :project="selected" @close="selected = null" />
  </section>

  <section class="section bg-charcoal" aria-labelledby="before-after-title">
    <div class="shell grid items-center gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
      <div class="text-white">
        <h2 id="before-after-title" class="text-4xl sm:text-5xl">Worn out? We make the replacement.</h2>
        <p class="mt-5 text-xl leading-relaxed text-silver">Bring us the old part. We machine a new one to fit, as shown here with a worn roller and its replacement.</p>
        <BaseButton to="/projects" class="mt-8">See before and after</BaseButton>
      </div>
      <div class="text-white"><BeforeAfter :item="beforeAfter[0]" sizes="(min-width: 1024px) 60vw, 100vw" /></div>
    </div>
  </section>

  <section class="section bg-steel">
    <div class="shell grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
      <SectionHeading dark title="Why choose Moegsien Projects?" />
      <dl class="grid gap-10 sm:grid-cols-2">
        <div v-for="reason in reasons" :key="reason[0]" class="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
          <dt class="font-heading text-2xl font-bold text-white">{{ reason[0] }}</dt>
          <dd class="mt-2 text-silver">{{ reason[1] }}</dd>
        </div>
      </dl>
    </div>
  </section>

  <section class="section bg-white">
    <div class="shell">
      <SectionHeading title="Industries and customers we serve" intro="Based in Cape Town, taking on work from businesses and individuals, including those in Western Cape industrial areas." />
      <dl class="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        <div v-for="customer in customers" :key="customer[0]" class="rounded-2xl bg-paper p-6">
          <dt class="font-heading text-2xl font-bold">{{ customer[0] }}</dt>
          <dd class="mt-2 text-ink-soft">{{ customer[1] }}</dd>
        </div>
      </dl>
      <div v-if="business.clients.length" class="mt-16">
        <h3 class="text-2xl">Businesses we have worked with</h3>
        <ul class="mt-4 flex flex-wrap gap-x-10 gap-y-3 text-xl font-semibold">
          <li v-for="client in business.clients" :key="client">{{ client }}</li>
        </ul>
      </div>
    </div>
  </section>

  <QuoteBanner />
</template>
