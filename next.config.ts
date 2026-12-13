import type { NextConfig } from 'next'
import { wordpressPosts } from './data/wordpress-content'

const isGitHubPagesBuild = process.env.GITHUB_PAGES_BUILD === 'true'
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

const nextConfig: NextConfig = {
  ...(isGitHubPagesBuild ? { output: 'export' as const, basePath, trailingSlash: true } : {}),
  poweredByHeader: false,
  images: { unoptimized: isGitHubPagesBuild, remotePatterns: [{ protocol: 'https', hostname: 'images.unsplash.com' }] },
  ...(!isGitHubPagesBuild ? {
    async redirects() {
      return wordpressPosts.map((post) => ({
        source: `/${encodeURIComponent(post.slug)}`,
        destination: `/articles/${encodeURIComponent(post.slug)}`,
        permanent: true,
      }))
    },
  } : {}),
}
export default nextConfig
