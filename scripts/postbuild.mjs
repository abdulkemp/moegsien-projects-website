// Writes one HTML file per page (so search engines and link previews see the right
// title and description), plus sitemap.xml, robots.txt and a 404 page.
import { existsSync, readFileSync, mkdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { pages } from '../src/data/pages.js'
import { business } from '../src/config/business.js'

const env = {}
for (const file of ['.env', '.env.local']) {
  if (!existsSync(file)) continue
  for (const line of readFileSync(file, 'utf8').split('\n')) {
    const match = line.match(/^\s*(VITE_\w+)\s*=\s*(.*?)\s*$/)
    if (match) env[match[1]] = match[2].replace(/^["']|["']$/g, '')
  }
}
const siteUrl = (process.env.VITE_SITE_URL || env.VITE_SITE_URL || '').replace(/\/$/, '')

const escape = (s) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// Only confirmed details go into structured data.
const schema = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: business.name,
  description: business.description,
  address: {
    '@type': 'PostalAddress',
    addressLocality: business.city,
    addressRegion: business.region,
    addressCountry: 'ZA',
    ...(business.streetAddress && { streetAddress: business.streetAddress }),
    ...(business.postalCode && { postalCode: business.postalCode }),
  },
  areaServed: [business.city, business.region],
  ...(business.phone && { telephone: business.phone }),
  ...(business.email && { email: business.email }),
  ...(business.hours?.some((h) => !h.closed) && {
    openingHoursSpecification: business.hours
      .filter((h) => !h.closed)
      .map((h) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: h.dayOfWeek, opens: h.opens, closes: h.closes })),
  }),
  ...(siteUrl && { url: siteUrl }),
}

const shareImage = existsSync('public/photos/IMG_2226-share.jpg') && siteUrl
  ? `${siteUrl}/photos/IMG_2226-share.jpg`
  : ''

const template = readFileSync('dist/index.html', 'utf8')

function render(page, { noindex = false } = {}) {
  const url = siteUrl && !noindex ? siteUrl + page.path : ''
  const tags = [
    `<title>${escape(page.title)}</title>`,
    `<meta name="description" content="${escape(page.description)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="en_ZA" />`,
    `<meta property="og:site_name" content="${escape(business.name)}" />`,
    `<meta property="og:title" content="${escape(page.title)}" />`,
    `<meta property="og:description" content="${escape(page.description)}" />`,
    url && `<meta property="og:url" content="${url}" />`,
    url && `<link rel="canonical" href="${url}" />`,
    shareImage && `<meta property="og:image" content="${shareImage}" />`,
    noindex && `<meta name="robots" content="noindex" />`,
    `<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`,
  ].filter(Boolean)
  return template.replace(/<!--seo-->[\s\S]*<!--\/seo-->/, () => tags.join('\n    '))
}

for (const page of pages) {
  const dir = join('dist', page.path)
  mkdirSync(dir, { recursive: true })
  writeFileSync(join(dir, 'index.html'), render(page))
}
writeFileSync(
  'dist/404.html',
  render({ path: '/404', title: 'Page not found | Moegsien Projects', description: business.description }, { noindex: true }),
)

let robots = 'User-agent: *\nAllow: /\n'
if (siteUrl) {
  const urls = pages.map((p) => `  <url><loc>${siteUrl}${p.path}</loc></url>`).join('\n')
  writeFileSync(
    'dist/sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  )
  robots += `\nSitemap: ${siteUrl}/sitemap.xml\n`
} else {
  console.warn('VITE_SITE_URL is not set: sitemap.xml, canonical and og:url were skipped.')
}
writeFileSync('dist/robots.txt', robots)
