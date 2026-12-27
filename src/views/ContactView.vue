<script setup>
import ContactForm from '@/components/ContactForm.vue'
import ContactDetails from '@/components/ContactDetails.vue'
import BaseButton from '@/components/BaseButton.vue'
import PageHero from '@/components/PageHero.vue'
import { business } from '@/config/business'

const whatsapp = business.whatsapp
  ? `https://wa.me/${business.whatsapp}?text=${encodeURIComponent('Hello Moegsien Projects, I would like to enquire about a job.')}`
  : ''
</script>

<template>
  <PageHero title="Request a quote" intro="Tell us about the part, repair or project. The more you can show us, the easier it is to assess." />

  <section class="py-14 lg:py-20">
    <div class="shell grid items-start gap-12 lg:grid-cols-[1.4fr_0.8fr]">
      <div>
        <h2 class="mb-6 text-3xl">Your enquiry</h2>
        <ContactForm />
      </div>
      <aside class="bg-charcoal p-7">
        <h2 class="mb-6 text-3xl text-white">Contact us directly</h2>
        <ContactDetails />
        <BaseButton v-if="whatsapp" :href="whatsapp" class="mt-7 w-full">Enquire on WhatsApp</BaseButton>
        <p class="mt-6 text-silver">Walk-in customers are welcome. Bring the part or sample with you.</p>
      </aside>
    </div>
  </section>
</template>
