import type { MetadataRoute } from 'next'
import { absoluteSiteUrl, siteOrigin } from '@/data/seo'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: absoluteSiteUrl('/sitemap.xml'),
    host: siteOrigin,
  }
}

export const dynamic = 'force-static'
