// To add a project:
//   1. Put the photograph in photos-original/ (e.g. IMG_3000.jpeg).
//   2. Copy an entry below and set `photo` to the file name without its extension.
// Fill in only facts you can confirm. Empty fields are not shown on the website.
// `categories` must use names from `categories`; assign only what the work clearly shows.
export const categories = [
  'Machining',
  'Milling',
  'Turning',
  'Welding',
  'Fabrication',
  'Repairs',
  'Custom Manufacturing',
]

const blank = { materials: '', process: '', requirement: '', solution: '' }

export const projects = [
  {
    ...blank,
    photo: 'shafts-new-and-samples',
    title: 'New shafts beside the sample shafts',
    description: 'Three new shafts we made (right), beside the three sample shafts supplied for them (left).',
    alt: 'Three used sample shafts on the left and three newly machined shafts on the right, lying on a workshop rack',
    categories: ['Machining', 'Turning'],
    featured: true,
  },
  {
    ...blank,
    photo: 'lathe-long-shaft',
    title: 'Long shaft turned on the lathe',
    description: 'A long shaft held between the chuck and the tailstock end of the lathe while it is machined.',
    alt: 'A long steel shaft being machined on a lathe in the Moegsien Projects workshop',
    categories: ['Machining', 'Turning'],
    featured: false,
  },
  {
    ...blank,
    photo: 'shaft-raw-bar-and-samples',
    title: 'Raw bar and the sample shafts',
    description: 'A length of raw bar as we received it from the factory, beside three sample shafts that run from straight to slightly bent.',
    alt: 'A bright raw steel bar beside three used sample shafts on a workshop rack',
    categories: ['Machining'],
    featured: false,
  },
  {
    ...blank,
    photo: 'mill-shaft-slot',
    title: 'Slot milled near the end of a shaft',
    description: 'A shaft held in a vice on the milling machine, with a milled slot near its end.',
    alt: 'A machined shaft held in a vice on a milling machine with a cutter above it',
    categories: ['Machining', 'Milling'],
    featured: false,
  },
  {
    ...blank,
    photo: 'mill-shaft-coolant',
    title: 'Milling a shaft with coolant',
    description: 'Coolant running over a shaft while it is milled.',
    alt: 'Coolant flowing over a shaft clamped on a milling machine table during milling',
    categories: ['Machining', 'Milling'],
    featured: false,
  },
  {
    ...blank,
    photo: 'micrometer-check',
    title: 'Checking a diameter with a micrometer',
    description: 'A micrometer used to check the size of a turned part at the lathe.',
    alt: 'A hand holding a micrometer in front of a lathe and a part being turned',
    categories: ['Machining', 'Turning'],
    featured: false,
  },
  {
    ...blank,
    photo: 'IMG_2317',
    title: 'Machined components and sample parts',
    description: 'A selection of machined cylindrical components and sample parts.',
    alt: 'Machined cylindrical components and sample parts at Moegsien Projects',
    categories: ['Machining'],
    featured: true,
  },
  {
    ...blank,
    photo: 'IMG_2221',
    title: 'Lathe and machining workspace',
    description: 'The lathe and the machining workspace around it.',
    alt: 'Metal lathe and machining workspace in the Moegsien Projects workshop',
    categories: ['Machining', 'Turning'],
    featured: true,
  },
  {
    ...blank,
    photo: 'IMG_2223',
    title: 'Milling machine and workpiece setup',
    description: 'A workpiece set up on the milling machine.',
    alt: 'Milling machine with a workpiece set up at Moegsien Projects',
    categories: ['Machining', 'Milling'],
    featured: true,
  },
  {
    ...blank,
    photo: 'IMG_2226',
    title: 'Workshop overview',
    description: 'An overview of the engineering workshop and its machinery.',
    alt: 'Overview of the Moegsien Projects engineering workshop and machinery',
    categories: [],
    featured: false,
  },
]

// Before and after photographs. Each photo shows the original on the left and the
// finished or replacement part on the right. Add only what the photo and job confirm.
export const beforeAfter = [
  {
    photo: 'roller-machined-1',
    title: 'Worn roller and its machined replacement',
    description: 'The original rubber-covered roller beside the newly machined replacement.',
    alt: 'A worn rubber-covered roller on the left and a freshly machined metal replacement on the right',
  },
  {
    photo: 'roller-machined-2',
    title: 'Roller core machined to size',
    description: 'The worn roller next to the machined metal core.',
    alt: 'A worn rubber-covered roller on the left and a machined metal roller core on the right',
  },
  {
    photo: 'shafts-before-after',
    title: 'Sample shafts and the new shafts made to match',
    description: 'The sample shafts supplied to us on the left, and the new shafts we made on the right.',
    alt: 'Three used sample shafts on the left and three newly machined shafts on the right',
    aspect: '4/3',
    position: '50% 42%',
  },
]
