<script setup>
import { computed, ref, watch } from 'vue'
import PhotoSlot from '@/components/PhotoSlot.vue'
import BaseButton from '@/components/BaseButton.vue'

const props = defineProps({ project: { type: Object, default: null } })
const emit = defineEmits(['close'])
const dialog = ref(null)

// The native dialog handles focus trapping, Escape and returning focus.
watch(
  () => props.project,
  (project) => {
    if (project && !dialog.value.open) dialog.value.showModal()
    if (!project && dialog.value?.open) dialog.value.close()
  },
  { flush: 'post' },
)

const facts = computed(() =>
  [
    ['Customer requirement', props.project?.requirement],
    ['Completed solution', props.project?.solution],
    ['Materials used', props.project?.materials],
    ['Manufacturing process', props.project?.process],
  ].filter(([, value]) => value),
)
</script>

<template>
  <dialog ref="dialog" class="m-auto max-h-[90dvh] w-[min(56rem,calc(100%-2rem))] overflow-y-auto rounded-3xl bg-paper p-0 text-charcoal backdrop:bg-charcoal/80" aria-labelledby="project-title" @close="emit('close')" @click.self="dialog.close()">
    <div v-if="project">
      <PhotoSlot :name="project.photo" :alt="project.alt" sizes="56rem" radius="rounded-none" class="aspect-[3/2]" />
      <div class="p-6 sm:p-8">
        <h2 id="project-title" class="text-3xl">{{ project.title }}</h2>
        <p class="mt-3">{{ project.description }}</p>
        <dl v-if="facts.length" class="mt-6 grid gap-5 sm:grid-cols-2">
          <div v-for="[label, value] in facts" :key="label">
            <dt class="font-semibold">{{ label }}</dt>
            <dd class="text-ink-soft">{{ value }}</dd>
          </div>
        </dl>
        <div class="mt-8 flex flex-wrap gap-3">
          <BaseButton to="/contact">Request a quote</BaseButton>
          <BaseButton variant="dark" @click="dialog.close()">Close</BaseButton>
        </div>
      </div>
    </div>
  </dialog>
</template>
