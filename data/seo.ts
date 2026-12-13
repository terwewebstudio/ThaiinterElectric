import type { Metadata } from 'next'

export const siteOrigin = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, '') || 'https://thai-interelectric.co.th'
export const siteName = 'Thai-Inter Electric Industries'
export const brandLogoUrl = '/brand-logo.jpg'

type PageMetadataInput = {
  title: string
  description: string
  path: string
  locale?: 'th_TH' | 'en_US'
  type?: 'website' | 'article'
  languageAlternates?: Partial<Record<'th-TH' | 'en', string>>
}

export function pageMetadata({ title, description, path, locale = 'th_TH', type = 'website', languageAlternates }: PageMetadataInput): Metadata {
  const fullTitle = `${title} | ${siteName}`
  const pageUrl = new URL(path, siteOrigin).toString()
  const languages = languageAlternates && Object.fromEntries(Object.entries(languageAlternates).map(([language, href]) => [language, new URL(href, siteOrigin).toString()]))

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: pageUrl, ...(languages ? { languages } : {}) },
    openGraph: {
      title: fullTitle,
      description,
      url: pageUrl,
      siteName,
      locale,
      type,
      images: [{ url: brandLogoUrl, width: 1024, height: 231, alt: siteName }],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [brandLogoUrl],
    },
  }
}

export function metaDescription(value: string, maxLength = 160) {
  const text = value
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/\s+/g, ' ')
    .trim()
  const characters = Array.from(text)
  return characters.length > maxLength ? `${characters.slice(0, maxLength - 1).join('')}…` : text
}
