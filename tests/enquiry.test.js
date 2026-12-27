import { test } from 'node:test'
import assert from 'node:assert/strict'
import { emptyEnquiry, validate, fileError, summarise, sendEnquiry } from '../src/lib/enquiry.js'

const good = {
  ...emptyEnquiry(),
  fullName: 'Test Person',
  email: 'test@example.co.za',
  phone: '021 000 0000',
  type: 'Milling',
  description: 'A sample description of the work.',
}
const file = (name, size = 100) => ({ name, size })

test('empty form reports every required field', () => {
  assert.deepEqual(Object.keys(validate(emptyEnquiry())), ['fullName', 'email', 'phone', 'type', 'description'])
})
test('a complete enquiry passes; optional fields stay optional', () => {
  assert.deepEqual(validate(good), {})
})
test('bad email and phone are rejected', () => {
  assert.ok(validate({ ...good, email: 'a@b' }).email)
  assert.ok(validate({ ...good, phone: 'call me' }).phone)
})
test('file type, size and count limits apply', () => {
  assert.equal(fileError([file('drawing.PDF')]), '')
  assert.match(fileError([file('virus.exe')]), /not a supported/)
  assert.match(fileError([file('a.jpg', 11 * 1024 * 1024)]), /larger than 10 MB/)
  assert.match(fileError(Array(6).fill(file('a.jpg'))), /no more than 5/)
  assert.match(fileError(Array(3).fill(file('a.jpg', 4 * 1024 * 1024))), /10 MB/)
})
test('summary skips empty fields and lists files', () => {
  const text = summarise(good, [file('part.dxf')])
  assert.ok(!text.includes('Company:'))
  assert.ok(text.includes('part.dxf'))
})
test('nothing is reported as sent without an endpoint or on server error', async () => {
  await assert.rejects(sendEnquiry('', good), /No form endpoint/)
  await assert.rejects(sendEnquiry('https://x.test', good, [], async () => ({ ok: false, status: 500 })), /500/)
  await sendEnquiry('https://x.test', good, [], async () => ({ ok: true }))
  await assert.rejects(
    sendEnquiry('https://x.test', good, [], async () => ({ ok: true, json: async () => ({ success: 'false', message: 'Needs activation' }) })),
    /Needs activation/,
  )
  await sendEnquiry('https://x.test', good, [], async () => ({ ok: true, json: async () => ({ success: 'true' }) }))
})
