import sanitizeHtml from 'sanitize-html'
import { wordpressPages } from '@/data/wordpress-content'
import { pageMetadata } from '@/data/seo'

export const metadata = pageMetadata({ title: 'Contact for Factory Electrical Equipment', description: 'Contact Thai-Inter Electric Industries to request a quotation or ask about factory electrical equipment, industrial control systems and nationwide delivery.', path: '/en/contact', locale: 'en_US', languageAlternates: { 'th-TH': '/contact', en: '/en/contact' } })
export default function EnglishContactPage() {
  const page = wordpressPages.find((item) => item.slug === 'contacten')!
  const html = sanitizeHtml(page.html, { allowedTags: sanitizeHtml.defaults.allowedTags.concat(['img', 'figure', 'figcaption', 'iframe', 'u', 's', 'hr']), allowedAttributes: { ...sanitizeHtml.defaults.allowedAttributes, '*': ['class', 'id'], a: ['href', 'target', 'rel'], img: ['src', 'alt', 'title', 'width', 'height', 'loading'], iframe: ['src', 'title', 'width', 'height', 'allow', 'allowfullscreen'] }, allowedIframeHostnames: ['www.youtube.com', 'youtube.com', 'www.google.com'] })
  return <main className="legacy-page wrap"><span className="eyebrow">CONTACT THAI-INTER ELECTRIC</span><article className="wordpress-body" dangerouslySetInnerHTML={{ __html: html }} /></main>
}
