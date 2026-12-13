import type { MetadataRoute } from 'next'
import { wordpressPosts } from '@/data/wordpress-content'
import { siteOrigin } from '@/data/seo'

const publicPages = ['/', '/about', '/products', '/articles', '/contact', '/en', '/en/about', '/en/contact', '/privacy-policy']

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = publicPages.map((path) => ({ url: new URL(path, siteOrigin).toString() }))
  const posts: MetadataRoute.Sitemap = wordpressPosts.map((post) => ({
    url: new URL(`/articles/${encodeURIComponent(post.slug)}`, siteOrigin).toString(),
  }))

  return [...pages, ...posts]
}
