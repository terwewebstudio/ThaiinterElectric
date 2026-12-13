import type { MetadataRoute } from 'next'
import { siteOrigin } from '@/data/seo'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: new URL('/sitemap.xml', siteOrigin).toString(),
    host: siteOrigin,
  }
}
