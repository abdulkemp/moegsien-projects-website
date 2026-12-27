<script setup>
// Each photograph shows the original on the left and the finished part on the right,
// so the two labels sit over the matching halves of the same picture.
import PhotoSlot from '@/components/PhotoSlot.vue'

defineProps({
  item: { type: Object, required: true },
  sizes: { type: String, default: '(min-width: 1024px) 50vw, 100vw' },
})
</script>

<template>
  <figure>
    <div class="relative">
      <PhotoSlot :name="item.photo" :alt="item.alt" :sizes="sizes" :class="[item.aspect === '4/3' ? 'aspect-[4/3]' : 'aspect-[2/1]', '[&_img]:[object-position:var(--pos)]']" :style="{ '--pos': item.position || '50% 50%' }" />
      <span class="tag absolute bottom-3 left-3 rounded-full bg-charcoal px-4 py-1.5 text-base font-semibold tracking-wide text-white uppercase">Before</span>
      <span class="tag absolute right-3 bottom-3 rounded-full bg-pink px-4 py-1.5 text-base font-semibold tracking-wide text-charcoal uppercase">After</span>
    </div>
    <figcaption class="mt-4">
      <span class="block font-heading text-2xl font-bold">{{ item.title }}</span>
      <span class="mt-1 block text-silver">{{ item.description }}</span>
    </figcaption>
  </figure>
</template>
