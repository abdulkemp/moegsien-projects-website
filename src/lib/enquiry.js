// Form rules and delivery. No Vue imports, so it can be tested on its own.
export const enquiryTypes = [
  'General engineering',
  'Milling',
  'Lathe machining',
  'Welding and fabrication',
  'Custom manufacturing',
  'Repairs and maintenance',
  'Not sure yet',
]

export const FILE_RULES = {
  extensions: ['pdf', 'jpg', 'jpeg', 'png', 'webp', 'heic', 'dwg', 'dxf', 'step', 'stp', 'iges', 'igs', 'doc', 'docx'],
  maxFiles: 5,
  maxFileBytes: 10 * 1024 * 1024,
  maxTotalBytes: 10 * 1024 * 1024, // FormSubmit allows 10 MB per enquiry in total
}

export const emptyEnquiry = () => ({
  fullName: '',
  company: '',
  email: '',
  phone: '',
  type: '',
  description: '',
  material: '',
  quantity: '',
  _honey: '', // spam trap: hidden from people, filled in by bots
})

export function fileError(files) {
  if (files.length > FILE_RULES.maxFiles) return `Attach no more than ${FILE_RULES.maxFiles} files.`
  let total = 0
  for (const file of files) {
    const extension = file.name.includes('.') ? file.name.split('.').pop().toLowerCase() : ''
    if (!FILE_RULES.extensions.includes(extension)) return `${file.name} is not a supported file type.`
    if (file.size > FILE_RULES.maxFileBytes) return `${file.name} is larger than 10 MB.`
    total += file.size
  }
  if (total > FILE_RULES.maxTotalBytes) return 'Together the files are larger than 10 MB.'
  return ''
}

export function validate(values, files = []) {
  const errors = {}
  const text = (key) => String(values[key] ?? '').trim()
  if (text('fullName').length < 2) errors.fullName = 'Enter your full name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(text('email')))
    errors.email = 'Enter an email address, such as name@company.co.za.'
  const phone = text('phone')
  const digits = phone.replace(/\D/g, '')
  if (!/^\+?[\d\s()-]+$/.test(phone) || digits.length < 9 || digits.length > 15)
    errors.phone = 'Enter a contact number with at least 9 digits.'
  if (!enquiryTypes.includes(values.type)) errors.type = 'Choose the type of enquiry.'
  if (text('description').length < 15)
    errors.description = 'Describe the job in a sentence or two (at least 15 characters).'
  const files_ = fileError(files)
  if (files_) errors.files = files_
  return errors
}

export function summarise(values, files = []) {
  const rows = [
    ['Name', values.fullName],
    ['Company', values.company],
    ['Email', values.email],
    ['Contact number', values.phone],
    ['Type of enquiry', values.type],
    ['Material', values.material],
    ['Quantity', values.quantity],
  ]
  const lines = rows.filter(([, v]) => String(v).trim()).map(([k, v]) => `${k}: ${String(v).trim()}`)
  lines.push('', 'Project description:', values.description.trim())
  if (files.length) lines.push('', `Files to attach: ${files.map((f) => f.name).join(', ')}`)
  return lines.join('\n')
}

// Resolves only when the server confirms receipt; throws otherwise.
export async function sendEnquiry(endpoint, values, files = [], fetcher = fetch) {
  if (!endpoint) throw new Error('No form endpoint is configured.')
  const body = new FormData()
  for (const [key, value] of Object.entries(values)) body.append(key, value)
  // Settings read by the FormSubmit service (other services ignore them).
  body.append('_subject', `Website enquiry: ${values.type} from ${values.fullName}`)
  body.append('_template', 'table')
  body.append('_captcha', 'false')
  // If a service drops the files, this list tells us to ask the customer to resend them.
  if (files.length) body.append('files_sent_with_enquiry', files.map((f) => f.name).join(', '))
  for (const file of files) body.append('attachments', file, file.name)
  const response = await fetcher(endpoint, {
    method: 'POST',
    body,
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(60000),
  })
  if (!response.ok) throw new Error(`The server replied with status ${response.status}.`)
  // Some services answer 200 with {"success": "false"} when they refuse an enquiry.
  const result = await response.json?.().catch(() => null)
  if (result && (result.success === false || result.success === 'false'))
    throw new Error(result.message || 'The form service did not accept the enquiry.')
}
