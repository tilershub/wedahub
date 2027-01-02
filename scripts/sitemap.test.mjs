import test from 'node:test'
import assert from 'node:assert/strict'
import { GET, prerender } from '../src/pages/sitemap.xml.js'
test('sitemap works without database or session', async () => {
  assert.equal(prerender, true)
  const response = GET({ get locals() { throw new Error('database offline') } })
  assert.equal(response.status, 200)
  assert.match(response.headers.get('content-type'), /application\/xml/)
  const xml = await response.text()
  assert.match(xml, /^<\?xml version="1.0" encoding="UTF-8"\?>/)
  assert.match(xml, /<urlset xmlns="http:\/\/www.sitemaps.org\/schemas\/sitemap\/0.9">/)
  assert.ok(xml.trim().endsWith('</urlset>'))
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1])
  assert.deepEqual(urls, ['/', '/about', '/categories', '/contact', '/privacy-policy', '/terms', '/calculators/ac-service-cost', '/service-guides/bathroom-renovation', '/service-guides/waterproofing', '/service-guides/plumbing', '/service-guides/electrical', '/service-guides/house-painting'].map(p => 'https://wedahub.lk'+p))
  assert.doesNotMatch(xml, /<lastmod>/)
})
