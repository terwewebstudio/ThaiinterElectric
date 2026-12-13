import { mkdir, readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

if (process.env.GITHUB_PAGES_BUILD !== 'true') {
  throw new Error('Set GITHUB_PAGES_BUILD=true before generating GitHub Pages redirects.')
}

const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? '').replace(/\/+$/, '')
const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://terwewebstudio.github.io/ThaiinterElectric').replace(/\/+$/, '')
const origin = new URL(baseUrl).origin
const exportDir = path.resolve('out')
const wordpress = JSON.parse(await readFile(path.resolve('data/wordpress-export.json'), 'utf8'))
const redirects = new Map()

for (const post of wordpress.posts) {
  redirects.set(post.slug, `/articles/${encodeURIComponent(post.slug)}`)
}

for (const [slug, destination] of Object.entries({
  main: '/',
  'about-2': '/about',
  'contact-2': '/contact',
  'request-a-quote': '/contact',
  requestprice: '/contact',
  blog: '/articles',
  mainen: '/en',
  abouten: '/en/about',
  contacten: '/en/contact',
  'contact-list': '/contact',
  testsss: '/',
  shop: 'https://shop.thai-interelectric.co.th/',
  cart: 'https://shop.thai-interelectric.co.th/cart/',
  checkout: 'https://shop.thai-interelectric.co.th/checkout/',
  'my-account': 'https://shop.thai-interelectric.co.th/my-account/',
})) {
  redirects.set(slug, destination)
}

function escapeHtml(value) {
  return value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

function siteDestination(destination) {
  if (/^https?:\/\//i.test(destination)) return destination
  const route = destination === '/' ? '/' : `${destination.replace(/\/+$/, '')}/`
  return `${origin}${basePath}${route}`
}

for (const [slug, destination] of redirects) {
  if (!/^[a-z0-9-]+$/i.test(slug)) continue
  const target = siteDestination(destination)
  const escapedTarget = escapeHtml(target)
  const scriptTarget = JSON.stringify(target).replaceAll('<', '\\u003c')
  const html = `<!doctype html><html lang="th"><head><meta charset="utf-8"><meta name="robots" content="noindex,follow"><meta http-equiv="refresh" content="0;url=${escapedTarget}"><link rel="canonical" href="${escapedTarget}"><title>กำลังเปลี่ยนเส้นทาง</title><script>location.replace(${scriptTarget})</script></head><body><p>หน้านี้ถูกย้ายแล้ว <a href="${escapedTarget}">ไปยังหน้าปัจจุบัน</a></p></body></html>`
  const redirectDir = path.join(exportDir, slug)
  await mkdir(redirectDir, { recursive: true })
  await writeFile(path.join(redirectDir, 'index.html'), html, 'utf8')
}

console.log(`Created ${redirects.size} static redirect pages for GitHub Pages.`)
