<script setup>
import PageHero from '@/components/PageHero.vue'
import PhotoSlot from '@/components/PhotoSlot.vue'
import SectionHeading from '@/components/SectionHeading.vue'
import ProcessSteps from '@/components/ProcessSteps.vue'
import QuoteBanner from '@/components/QuoteBanner.vue'

const equipment = ['Milling machines', 'Metal lathe machines', 'Welding equipment', 'General engineering and fabrication equipment']
</script>

<template>
  <PageHero title="A workshop built to take on varied work" intro="Moegsien Projects is a general engineering, machining, manufacturing, fabrication and repair business in Cape Town." photo="IMG_2226" alt="Overview of the Moegsien Projects engineering workshop and machinery" />

  <section class="section">
    <div class="shell grid gap-12 lg:grid-cols-2 lg:gap-20">
      <div>
        <SectionHeading title="Who we are" />
        <p class="mt-6 text-xl leading-relaxed">We manufacture, repair, modify and machine a wide variety of components and products to suit what each customer needs.</p>
        <p class="mt-4">Some jobs are a single worn part. Others combine several processes, materials and suppliers. In both cases you deal with us, from the first enquiry to delivery.</p>
      </div>
      <div>
        <SectionHeading title="In the workshop" />
        <ul class="mt-6 divide-y divide-silver border-y border-silver">
          <li v-for="item in equipment" :key="item" class="py-4 font-heading text-2xl font-bold">{{ item }}</li>
        </ul>
      </div>
    </div>
    <div class="shell mt-16 grid gap-4 md:grid-cols-2">
      <PhotoSlot name="IMG_2221" alt="Metal lathe and machining workspace in the Moegsien Projects workshop" sizes="(min-width: 768px) 50vw, 100vw" class="aspect-[4/3]" />
      <PhotoSlot name="IMG_2223" alt="Milling machine with a workpiece set up at Moegsien Projects" sizes="(min-width: 768px) 50vw, 100vw" class="aspect-[4/3]" />
    </div>
  </section>

  <section class="section bg-charcoal">
    <div class="shell">
      <SectionHeading dark title="Done in our own workshop" intro="Milling, lathe work, welding and fabrication are done in our workshop, and you deal with us from the first enquiry to delivery." />
    </div>
  </section>

  <section class="section">
    <div class="shell">
      <SectionHeading title="How we approach your project" />
      <div class="mt-12"><ProcessSteps /></div>
    </div>
  </section>

  <section class="section bg-white">
    <div class="shell grid gap-10 lg:grid-cols-2 lg:gap-20">
      <SectionHeading title="Quality and practical problem-solving" />
      <div class="space-y-4 text-xl leading-relaxed">
        <p>We start with what the part has to do, because that decides what good work looks like for your job.</p>
        <p>Where there is a simpler or more practical way to solve the problem, we would rather talk it through with you before the work starts.</p>
      </div>
    </div>
  </section>

  <QuoteBanner />
</template>
