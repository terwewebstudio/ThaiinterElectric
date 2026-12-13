import { notFound } from 'next/navigation'
import sanitizeHtml from 'sanitize-html'
import { excerptText, normalizeSlug, wordpressPosts } from '@/data/wordpress-content'
import { ButtonLink, Eyebrow } from '@/components/ui'
import { ArticleShare } from '@/components/article-share'
import { metaDescription, pageMetadata, siteOrigin } from '@/data/seo'

export function generateStaticParams() { return wordpressPosts.map((post) => ({ slug: post.slug })) }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const article = wordpressPosts.find((x) => normalizeSlug(x.slug) === normalizeSlug(slug))
  if (!article) return { title: 'ไม่พบบทความ', robots: { index: false, follow: false } }
  return pageMetadata({ title: article.title, description: metaDescription(article.excerpt), path: `/articles/${encodeURIComponent(article.slug)}`, type: 'article' })
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const article = wordpressPosts.find((x) => normalizeSlug(x.slug) === normalizeSlug(slug))
  if (!article) notFound()
  const siteOrigin = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') ?? 'https://thai-interelectric.co.th'
  const articleUrl = new URL(`/articles/${encodeURIComponent(article.slug)}`, siteOrigin).toString()
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: metaDescription(excerptText(article.excerpt)),
    datePublished: article.date,
    publisher: { '@id': `${siteOrigin}/#organization` },
    mainEntityOfPage: articleUrl,
  }
  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'หน้าหลัก', item: siteOrigin },
      { '@type': 'ListItem', position: 2, name: 'บทความไฟฟ้าโรงงาน', item: new URL('/articles', siteOrigin).toString() },
      { '@type': 'ListItem', position: 3, name: article.title, item: articleUrl },
    ],
  }
  const structuredData = [articleJsonLd, breadcrumbJsonLd].map((item) => JSON.stringify(item).replace(/</g, '\\u003c'))
  const html = sanitizeHtml(article.html, {
    allowedTags: sanitizeHtml.defaults.allowedTags.concat(['img', 'h1', 'figure', 'figcaption', 'iframe', 'video', 'source', 'u', 's', 'hr']),
    allowedAttributes: { ...sanitizeHtml.defaults.allowedAttributes, '*': ['class', 'id'], a: ['href', 'name', 'target', 'rel'], img: ['src', 'srcset', 'alt', 'title', 'width', 'height', 'loading'], iframe: ['src', 'title', 'width', 'height', 'allow', 'allowfullscreen', 'loading'], video: ['src', 'controls', 'width', 'height', 'poster'], source: ['src', 'type'] },
    allowedIframeHostnames: ['www.youtube.com', 'youtube.com', 'www.google.com'],
    transformTags: { a: sanitizeHtml.simpleTransform('a', { rel: 'noreferrer noopener' }, true) },
  })
  return <main><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData[0] }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: structuredData[1] }} /><header className="article-detail-head"><div className="wrap"><nav className="article-breadcrumb" aria-label="เส้นทางนำทาง"><a href="/">หน้าหลัก</a><span aria-hidden="true">›</span><a href="/articles">บทความไฟฟ้าโรงงาน</a><span aria-hidden="true">›</span><span aria-current="page">{article.title}</span></nav><Eyebrow>INSIGHTS / INDUSTRIAL ELECTRICAL</Eyebrow><div className="article-detail-date">{new Date(article.date).toLocaleDateString('th-TH', { dateStyle: 'long', timeZone: 'Asia/Bangkok' })}</div><h1>{article.title}</h1></div></header><article className="article-detail-body wordpress-body" dangerouslySetInnerHTML={{ __html: html }} /><ArticleShare url={articleUrl} title={article.title} /><div className="article-back"><ButtonLink href="/articles" tone="light">กลับไปบทความทั้งหมด</ButtonLink></div></main>
}
