import sanitizeHtml from 'sanitize-html'
import { wordpressPages } from '@/data/wordpress-content'
import { pageMetadata } from '@/data/seo'

export const metadata = pageMetadata({ title: 'Industrial Electrical Equipment in Thailand', description: 'Thai-Inter Electric Industries supplies factory electrical equipment, automation, lighting, cables and power distribution products from leading brands across Thailand.', path: '/en', locale: 'en_US', languageAlternates: { 'th-TH': '/', en: '/en' } })
export default function EnglishHomePage() {
  const page = wordpressPages.find((item) => item.slug === 'mainen')!
  const html = sanitizeHtml(page.html, { allowedTags: sanitizeHtml.defaults.allowedTags.concat(['img', 'figure', 'figcaption', 'iframe', 'u', 's', 'hr']), allowedAttributes: { ...sanitizeHtml.defaults.allowedAttributes, '*': ['class', 'id'], a: ['href', 'target', 'rel'], img: ['src', 'alt', 'title', 'width', 'height', 'loading'], iframe: ['src', 'title', 'width', 'height', 'allow', 'allowfullscreen'] }, allowedIframeHostnames: ['www.youtube.com', 'youtube.com', 'www.google.com'] })
  return <main className="legacy-page wrap"><span className="eyebrow">THAI-INTER ELECTRIC INDUSTRIES</span><article className="wordpress-body" dangerouslySetInnerHTML={{ __html: html }} /></main>
}
