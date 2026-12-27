<script setup>
import PageHero from '@/components/PageHero.vue'
import { business } from '@/config/business'

const updated = '13 December 2026'
</script>

<template>
  <PageHero title="Privacy notice" intro="What we do with the personal information you send us, in plain language." />

  <section class="section">
    <div class="shell max-w-3xl space-y-10 leading-relaxed">
      <p class="text-base text-ink-soft">Last updated {{ updated }}</p>

      <div>
        <h2 class="text-3xl">Who we are</h2>
        <p class="mt-3">{{ business.name }} is the responsible party for the personal information collected on this website, as defined in the Protection of Personal Information Act, 2013 (POPIA). You can reach us at <a :href="'mailto:' + business.email" class="font-semibold text-pink-deep underline underline-offset-4">{{ business.email }}</a> or on {{ business.phone }}.</p>
      </div>

      <div>
        <h2 class="text-3xl">What we collect</h2>
        <p class="mt-3">Only what you choose to send us in an enquiry: your name, company, email address, phone number, a description of the job, and any drawings or photographs you attach.</p>
      </div>

      <div>
        <h2 class="text-3xl">Why we use it</h2>
        <p class="mt-3">To answer your enquiry, prepare a quotation, carry out the work if you go ahead, and keep a record of it. We do not sell your information, and we do not use it for advertising.</p>
      </div>

      <div>
        <h2 class="text-3xl">Who sees it</h2>
        <p class="mt-3">Your enquiry is sent to us by email through an online form service that delivers it to our inbox. That service handles your information only to pass it on to us. We do not share your details with anyone else unless the law requires it or you ask us to.</p>
      </div>

      <div>
        <h2 class="text-3xl">How long we keep it</h2>
        <p class="mt-3">For as long as we need it to deal with your enquiry and any work that follows, and as long as the law requires us to keep business records. After that we delete it.</p>
      </div>

      <div>
        <h2 class="text-3xl">Cookies and tracking</h2>
        <p class="mt-3">This website does not use advertising or tracking cookies.</p>
      </div>

      <div>
        <h2 class="text-3xl">Your rights</h2>
        <p class="mt-3">You may ask us what personal information we hold about you, ask us to correct it, or ask us to delete it. You may also object to us using it. Email us and we will respond. If you are not satisfied, you can complain to the Information Regulator (South Africa) at <a href="https://inforegulator.org.za" target="_blank" rel="noopener" class="font-semibold text-pink-deep underline underline-offset-4">inforegulator.org.za</a>.</p>
      </div>
    </div>
  </section>
</template>
