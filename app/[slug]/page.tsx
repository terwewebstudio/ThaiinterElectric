import { notFound, permanentRedirect } from 'next/navigation'
import sanitizeHtml from 'sanitize-html'
import { wordpressPages } from '@/data/wordpress-content'
import { metaDescription, pageMetadata } from '@/data/seo'

const remapped = new Set(['main', 'about-2', 'contact-2', 'request-a-quote', 'requestprice', 'blog', 'mainen', 'abouten', 'contacten', 'contact-list', 'testsss'])
const commerce = new Map([['shop', 'https://shop.thai-interelectric.co.th/'], ['cart', 'https://shop.thai-interelectric.co.th/cart/'], ['checkout', 'https://shop.thai-interelectric.co.th/checkout/'], ['my-account', 'https://shop.thai-interelectric.co.th/my-account/']])
const aliases = new Map([['main', '/'], ['about-2', '/about'], ['contact-2', '/contact'], ['request-a-quote', '/contact'], ['requestprice', '/contact'], ['blog', '/articles'], ['mainen', '/en'], ['abouten', '/en/about'], ['contacten', '/en/contact'], ['contact-list', '/contact'], ['testsss', '/']])
export const dynamicParams = false
export function generateStaticParams() { return wordpressPages.filter((page) => !remapped.has(page.slug) && !commerce.has(page.slug)).map((page) => ({ slug: page.slug })) }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const page = wordpressPages.find((item) => item.slug === slug)
  if (!page) return { title: 'ไม่พบหน้า', robots: { index: false, follow: false } }
  return pageMetadata({ title: page.title, description: metaDescription(page.html), path: `/${encodeURIComponent(page.slug)}` })
}

export default async function LegacyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const destination = commerce.get(slug)
  if (destination) permanentRedirect(destination)
  const alias = aliases.get(slug)
  if (alias) permanentRedirect(alias)
  const page = wordpressPages.find((x) => x.slug === slug)
  if (!page) notFound()
  const html = sanitizeHtml(page.html, { allowedTags: sanitizeHtml.defaults.allowedTags.concat(['img', 'figure', 'figcaption', 'iframe', 'u', 's', 'hr']), allowedAttributes: { ...sanitizeHtml.defaults.allowedAttributes, '*': ['class', 'id'], a: ['href', 'target', 'rel'], img: ['src', 'alt', 'title', 'width', 'height', 'loading'], iframe: ['src', 'title', 'width', 'height', 'allow', 'allowfullscreen'] }, allowedIframeHostnames: ['www.youtube.com', 'youtube.com', 'www.google.com'], transformTags: { h1: sanitizeHtml.simpleTransform('h2', {}, false) } })
  return <main className="legacy-page wrap"><span className="eyebrow">THAI-INTER ELECTRIC · ARCHIVE</span><h1>{page.title}</h1><article className="wordpress-body" dangerouslySetInnerHTML={{ __html: html }} /></main>
}
