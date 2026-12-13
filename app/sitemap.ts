import type { MetadataRoute } from 'next'
import { wordpressPosts } from '@/data/wordpress-content'
import { absoluteSiteUrl } from '@/data/seo'

const publicPages = ['/', '/about', '/products', '/articles', '/contact', '/en', '/en/about', '/en/products', '/en/contact', '/privacy-policy']

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = publicPages.map((path) => ({ url: absoluteSiteUrl(path) }))
  const posts: MetadataRoute.Sitemap = wordpressPosts.map((post) => ({
    url: absoluteSiteUrl(`/articles/${encodeURIComponent(post.slug)}`),
  }))

  return [...pages, ...posts]
}

export const dynamic = 'force-static'
