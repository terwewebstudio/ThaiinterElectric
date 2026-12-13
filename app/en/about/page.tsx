import sanitizeHtml from 'sanitize-html'
import { wordpressPages } from '@/data/wordpress-content'
import { pageMetadata } from '@/data/seo'

export const metadata = pageMetadata({ title: 'About Thai-Inter Electric Industries', description: 'Learn about Thai-Inter Electric Industries, a distributor of factory electrical equipment and industrial automation products established in 1988.', path: '/en/about', locale: 'en_US', languageAlternates: { 'th-TH': '/about', en: '/en/about' } })
export default function EnglishAboutPage() {
  const page = wordpressPages.find((item) => item.slug === 'abouten')!
  const html = sanitizeHtml(page.html, { allowedTags: sanitizeHtml.defaults.allowedTags.concat(['img', 'figure', 'figcaption', 'iframe', 'u', 's', 'hr']), allowedAttributes: { ...sanitizeHtml.defaults.allowedAttributes, '*': ['class', 'id'], a: ['href', 'target', 'rel'], img: ['src', 'alt', 'title', 'width', 'height', 'loading'], iframe: ['src', 'title', 'width', 'height', 'allow', 'allowfullscreen'] }, allowedIframeHostnames: ['www.youtube.com', 'youtube.com', 'www.google.com'] })
  return <main className="legacy-page wrap"><span className="eyebrow">ABOUT THAI-INTER ELECTRIC</span><article className="wordpress-body" dangerouslySetInnerHTML={{ __html: html }} /></main>
}
