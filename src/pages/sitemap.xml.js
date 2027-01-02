// Public, content-bearing routes checked on 2026-12-21.
// Dynamic routes are deliberately withheld until database health and public
// eligibility can be verified. Do not submit account pages or redirects.
export const prerender = true
const BASE = 'https://wedahub.lk'
const PUBLIC_PATHS = ['/', '/about', '/categories', '/contact', '/privacy-policy', '/terms', '/calculators/ac-service-cost', '/service-guides/bathroom-renovation', '/service-guides/waterproofing', '/service-guides/plumbing', '/service-guides/electrical', '/service-guides/house-painting']
export function GET() {
  const urls = PUBLIC_PATHS.map(path => '  <url><loc>' + BASE + path + '</loc></url>')
  return new Response('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.join('\n') + '\n</urlset>\n', {
    headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  })
}
