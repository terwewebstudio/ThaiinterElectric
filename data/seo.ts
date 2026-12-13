import type { Metadata } from 'next'

const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, '') || 'https://thai-interelectric.co.th'
export const siteOrigin = new URL(configuredSiteUrl).origin
export const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? '').replace(/\/+$/, '')
export const siteUrl = `${siteOrigin}${basePath}`
export const siteName = 'Thai-Inter Electric Industries'
export const brandLogoUrl = '/brand-logo.jpg'

export function sitePath(path: string) {
  if (!path.startsWith('/') || path.startsWith('//')) return path
  const suffixAt = path.search(/[?#]/)
  const pathname = suffixAt === -1 ? path : path.slice(0, suffixAt)
  const suffix = suffixAt === -1 ? '' : path.slice(suffixAt)
  const isAsset = /(?:^|\/)[^/]+\.[^/]+$/.test(pathname)
  const routePath = basePath && !isAsset && pathname !== '/' && !pathname.endsWith('/') ? `${pathname}/` : pathname
  return `${basePath}${routePath}${suffix}`
}

export function absoluteSiteUrl(path: string) {
  return new URL(sitePath(path), siteOrigin).toString()
}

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
  const pageUrl = absoluteSiteUrl(path)
  const languages = languageAlternates && Object.fromEntries(Object.entries(languageAlternates).map(([language, href]) => [language, absoluteSiteUrl(href)]))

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
      images: [{ url: absoluteSiteUrl(brandLogoUrl), width: 1024, height: 231, alt: siteName }],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [absoluteSiteUrl(brandLogoUrl)],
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
