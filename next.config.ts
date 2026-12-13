import type { NextConfig } from 'next'
import { wordpressPosts } from './data/wordpress-content'

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: { remotePatterns: [{ protocol: 'https', hostname: 'images.unsplash.com' }] },
  async redirects() {
    return wordpressPosts.map((post) => ({
      source: `/${encodeURIComponent(post.slug)}`,
      destination: `/articles/${encodeURIComponent(post.slug)}`,
      permanent: true,
    }))
  },
}
export default nextConfig
