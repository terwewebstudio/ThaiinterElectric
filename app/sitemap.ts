import type { MetadataRoute } from 'next'
import { wordpressPosts } from '@/data/wordpress-content'
import { absoluteSiteUrl } from '@/data/seo'

const localizedPages = [
  ['/', '/en'],
  ['/about', '/en/about'],
  ['/products', '/en/products'],
  ['/contact', '/en/contact'],
] as const
const publicPages = ['/', '/about', '/products', '/articles', '/contact', '/en', '/en/about', '/en/products', '/en/contact', '/privacy-policy']

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = publicPages.map((path) => {
    const translation = localizedPages.find(([thai, english]) => path === thai || path === english)
    return {
      url: absoluteSiteUrl(path),
      ...(translation ? { alternates: { languages: { 'th-TH': absoluteSiteUrl(translation[0]), en: absoluteSiteUrl(translation[1]), 'x-default': absoluteSiteUrl('/') } } } : {}),
    }
  })
  const posts: MetadataRoute.Sitemap = wordpressPosts.map((post) => ({
    url: absoluteSiteUrl(`/articles/${encodeURIComponent(post.slug)}`),
    lastModified: new Date(post.date),
  }))

  return [...pages, ...posts]
}

export const dynamic = 'force-static'
