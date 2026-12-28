<script setup>
import { computed, nextTick, onMounted, onUnmounted, reactive, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import FormField from '@/components/FormField.vue'
import BaseButton from '@/components/BaseButton.vue'
import { business } from '@/config/business'
import { FILE_RULES, emptyEnquiry, enquiryTypes, summarise, validate } from '@/lib/enquiry'

const endpoint = import.meta.env.VITE_FORM_ENDPOINT || ''
const accept = FILE_RULES.extensions.map((e) => '.' + e).join(',')
const route = useRoute()
const router = useRouter()

const values = reactive(emptyEnquiry())
const files = ref([])
const errors = ref({})
const status = ref('idle') // idle | sending | sent | not-sent
const copied = ref('')
const form = ref(null)
const result = ref(null)

watch(
  () => route.query.type,
  (type) => {
    if (enquiryTypes.includes(type)) values.type = type
  },
  { immediate: true },
)

// FormSubmit sends the visitor back with ?sent=1
watch(
  () => route.query.sent,
  (sent) => {
    if (sent === '1') status.value = 'sent'
  },
  { immediate: true },
)

// If the visitor presses Back from FormSubmit, re-enable the button
function restore(event) {
  if (event.persisted) status.value = 'idle'
}
onMounted(() => window.addEventListener('pageshow', restore))
onUnmounted(() => window.removeEventListener('pageshow', restore))

const summary = computed(() => summarise(values, files.value))
const mailto = computed(() =>
  business.email
    ? `mailto:${business.email}?subject=${encodeURIComponent('Quote request: ' + values.type)}&body=${encodeURIComponent(summary.value)}`
    : '',
)
const whatsapp = computed(() =>
  business.whatsapp ? `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(summary.value)}` : '',
)

function chooseFiles(event) {
  files.value = [...event.target.files]
  const message = validate(values, files.value).files
  errors.value = { ...errors.value, files: message }
}

function postToFormSubmit() {
  const post = document.createElement('form')
  post.action = endpoint.replace('/ajax/', '/')
  post.method = 'POST'
  post.enctype = 'multipart/form-data'
  post.hidden = true

  const add = (name, value) => {
    post.append(Object.assign(document.createElement('input'), { type: 'hidden', name, value }))
  }

  Object.entries(values).forEach(([name, value]) => add(name, value))
  add('_subject', `Website enquiry: ${values.type} from ${values.fullName}`)
  add('_template', 'table')
  add('_next', `${window.location.origin}${route.path}?sent=1`)

  // one input per file
  files.value.forEach((file, i) => {
    const input = Object.assign(document.createElement('input'), { type: 'file', name: `attachment${i + 1}` })
    const transfer = new DataTransfer()
    transfer.items.add(file)
    input.files = transfer.files
    post.append(input)
  })

  document.body.append(post)
  post.submit()
  post.remove()
}

async function submit() {
  if (status.value === 'sending') return
  copied.value = ''
  errors.value = validate(values, files.value)
  if (Object.keys(errors.value).length) {
    status.value = 'idle'
    await nextTick()
    form.value.querySelector('[aria-invalid="true"]')?.focus()
    return
  }
  if (values._honey) {
    status.value = 'sent' // a bot filled the hidden field: pretend it worked and send nothing
  } else if (!endpoint) {
    status.value = 'not-sent'
  } else {
    status.value = 'sending'
    postToFormSubmit()
    return
  }
  await nextTick()
  result.value?.focus()
}

async function copy() {
  try {
    await navigator.clipboard.writeText(summary.value)
    copied.value = 'Copied. Paste it into an email or message to us.'
  } catch {
    copied.value = 'Copying is blocked in this browser. Select the text above and copy it.'
  }
}

function startAgain() {
  Object.assign(values, emptyEnquiry())
  files.value = []
  errors.value = {}
  status.value = 'idle'
  router.replace({ query: {}, hash: route.hash })
}
</script>

<template>
  <div v-if="status === 'sent'" ref="result" tabindex="-1" role="status" class="rounded-xl border-l-4 border-green-700 bg-white p-6">
    <h3 class="text-3xl">Enquiry sent</h3>
    <p class="mt-2">Thank you. We will reply using the details you gave.</p>
    <BaseButton variant="dark" class="mt-5" @click="startAgain">Send another enquiry</BaseButton>
  </div>

  <form v-else ref="form" novalidate class="space-y-5" @submit.prevent="submit">
    <div class="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
      <label>Leave this field empty <input v-model="values._honey" name="_honey" type="text" tabindex="-1" autocomplete="off" /></label>
    </div>
    <p v-if="!endpoint" class="rounded-xl border-l-4 border-pink bg-white p-4 text-base">Online sending is not set up yet. This form checks your details and prepares your enquiry, but it does not send it.</p>

    <div class="grid gap-5 sm:grid-cols-2">
      <FormField id="fullName" label="Full name" :error="errors.fullName" v-slot="{ described, invalid }">
        <input id="fullName" v-model="values.fullName" class="field" autocomplete="name" required :aria-describedby="described" :aria-invalid="invalid" />
      </FormField>
      <FormField id="company" label="Company name" optional>
        <input id="company" v-model="values.company" class="field" autocomplete="organization" />
      </FormField>
      <FormField id="email" label="Email address" :error="errors.email" v-slot="{ described, invalid }">
        <input id="email" v-model="values.email" type="email" class="field" autocomplete="email" required :aria-describedby="described" :aria-invalid="invalid" />
      </FormField>
      <FormField id="phone" label="Contact number" :error="errors.phone" v-slot="{ described, invalid }">
        <input id="phone" v-model="values.phone" type="tel" class="field" autocomplete="tel" required :aria-describedby="described" :aria-invalid="invalid" />
      </FormField>
    </div>

    <FormField id="type" label="Type of enquiry" :error="errors.type" v-slot="{ described, invalid }">
      <select id="type" v-model="values.type" class="field" required :aria-describedby="described" :aria-invalid="invalid">
        <option value="" disabled>Choose one</option>
        <option v-for="type in enquiryTypes" :key="type" :value="type">{{ type }}</option>
      </select>
    </FormField>

    <FormField id="description" label="Project description" :error="errors.description" hint="What is the part or job, and what does it need to do?" v-slot="{ described, invalid }">
      <textarea id="description" v-model="values.description" rows="5" class="field" required :aria-describedby="described" :aria-invalid="invalid"></textarea>
    </FormField>

    <div class="grid gap-5 sm:grid-cols-2">
      <FormField id="material" label="Material, if known" optional>
        <input id="material" v-model="values.material" class="field" />
      </FormField>
      <FormField id="quantity" label="Quantity" optional>
        <input id="quantity" v-model="values.quantity" class="field" />
      </FormField>
    </div>

    <FormField id="files" label="Drawings, photographs or documents" optional :error="errors.files" hint="Up to 5 files and 10 MB in total. PDF, images, DWG, DXF, STEP, IGES or Word." v-slot="{ described, invalid }">
      <input id="files" type="file" multiple :accept="accept" class="field" :aria-describedby="described" :aria-invalid="invalid" @change="chooseFiles" />
    </FormField>

    <p v-if="Object.values(errors).some(Boolean)" role="alert" class="font-semibold text-red-700">Please correct the highlighted fields.</p>

    <div v-if="status === 'not-sent'" ref="result" tabindex="-1" role="status" class="rounded-xl border-l-4 border-pink bg-white p-5">
      <p class="font-semibold">Your enquiry has not been sent.</p>
      <p class="text-base">Copy the text below and send it to us yourself. Attach any files separately.</p>
      <pre class="mt-3 max-h-56 overflow-auto bg-paper p-3 font-sans text-base whitespace-pre-wrap">{{ summary }}</pre>
      <div class="mt-4 flex flex-wrap gap-3">
        <BaseButton variant="dark" @click="copy">Copy enquiry</BaseButton>
        <BaseButton v-if="mailto" :href="mailto" variant="dark">Open in email</BaseButton>
        <BaseButton v-if="whatsapp" :href="whatsapp" variant="dark">Open in WhatsApp</BaseButton>
      </div>
      <p v-if="copied" class="mt-3 text-base">{{ copied }}</p>
    </div>

    <BaseButton type="submit" :disabled="status === 'sending'" class="w-full sm:w-auto">{{ status === 'sending' ? 'Sending…' : endpoint ? 'Send enquiry' : 'Prepare enquiry' }}</BaseButton>
    <p class="text-base text-ink-soft">We use these details only to respond to your enquiry. Read our <RouterLink to="/privacy" class="font-semibold text-pink-deep underline underline-offset-4">privacy notice</RouterLink>.</p>
  </form>
</template>