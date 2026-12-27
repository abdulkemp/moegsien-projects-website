// The one place to enter confirmed business details.
// Leave a value empty until it is confirmed: the site shows a labelled placeholder.
export const business = {
  name: 'Moegsien Projects',
  city: 'Cape Town',
  region: 'Western Cape',
  tagline: 'From concept to completion.',
  description:
    'General engineering, machining, manufacturing, fabrication and repair work in Cape Town, South Africa.',

  phone: '021 001 0325',
  email: 'moegsien.projects@gmail.com',
  whatsapp: '', // international format, digits only, e.g. '27820000000'
  streetAddress: 'H1 Millenium Park, 42 Stellenberg Road, Parow',
  postalCode: '7493',

  // Opening hours. `dayOfWeek` is used for search engines; closed days are listed for visitors only.
  hours: [
    { label: 'Monday to Thursday', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], opens: '07:00', closes: '16:00' },
    { label: 'Friday', dayOfWeek: ['Friday'], opens: '07:00', closes: '13:00' },
    { label: 'Saturday and Sunday', closed: true },
  ],

  // Add accounts as { label: 'Facebook', url: 'https://...' }. The footer lists only those with a url.
  social: [],

  // Add a client name ONLY once that business has given written permission.
  // The section stays hidden while this list is empty.
  clients: [],
}
