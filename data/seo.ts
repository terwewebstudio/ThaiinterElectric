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
  const routePath = !isAsset && pathname !== '/' && !pathname.endsWith('/') ? `${pathname}/` : pathname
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
  languageAlternates?: Partial<Record<'th-TH' | 'en' | 'x-default', string>>
}

export function pageMetadata({ title, description, path, locale = 'th_TH', type = 'website', languageAlternates }: PageMetadataInput): Metadata {
  const fullTitle = `${title} | ${siteName}`
  const pageUrl = absoluteSiteUrl(path)
  const languages = languageAlternates && Object.fromEntries(Object.entries(languageAlternates).map(([language, href]) => [language, absoluteSiteUrl(href)]))

  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: pageUrl, ...(languages ? { languages: { ...languages, 'x-default': languages['x-default'] ?? absoluteSiteUrl('/') } } : {}) },
    keywords: locale === 'th_TH'
      ? ['ไฟฟ้าโรงงาน', 'อุปกรณ์ไฟฟ้าโรงงาน', 'ระบบไฟฟ้าอุตสาหกรรม', 'อุปกรณ์ไฟฟ้าอุตสาหกรรม', 'ผู้จำหน่ายอุปกรณ์ไฟฟ้าโรงงาน']
      : ['factory electrical equipment', 'industrial electrical supplies', 'factory power distribution', 'industrial automation'],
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
  const namedEntities: Record<string, string> = {
    nbsp: ' ', amp: '&', quot: '"', apos: "'", lt: '<', gt: '>',
    hellip: '…', ndash: '–', mdash: '—', lsquo: '‘', rsquo: '’',
    ldquo: '“', rdquo: '”', bull: '•', trade: '™', copy: '©', reg: '®',
  }
  let text = value.replace(/<[^>]*>/g, ' ')
  // WordPress excerpts can contain double-encoded entities, so decode a few passes.
  for (let pass = 0; pass < 3; pass++) {
    text = text
      .replace(/&(#\d+|#x[\da-f]+|[a-z]+);/gi, (entity, code: string) => {
        if (code[0] === '#') {
          const numeric = code[1]?.toLowerCase() === 'x' ? parseInt(code.slice(2), 16) : Number(code.slice(1))
          return Number.isFinite(numeric) && numeric <= 0x10ffff ? String.fromCodePoint(numeric) : entity
        }
        return namedEntities[code.toLowerCase()] ?? entity
      })
  }
  text = text.replace(/\s+/g, ' ').trim()
  const characters = Array.from(text)
  return characters.length > maxLength ? `${characters.slice(0, maxLength - 1).join('')}…` : text
}
