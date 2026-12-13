import type { Metadata } from 'next'
import './globals.css'
import './archive.css'
import './language.css'
import './identity.css'
import './article-share.css'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { company } from '@/data/content'
import { absoluteSiteUrl, brandLogoUrl, siteName, sitePath } from '@/data/seo'

export const metadata: Metadata = {
  metadataBase: new URL(absoluteSiteUrl('/')),
  title: { default: 'ไฟฟ้าโรงงาน ครบวงจร | Thai-Inter Electric Industries', template: '%s | Thai-Inter Electric Industries' },
  description: 'ศูนย์รวมอุปกรณ์ไฟฟ้าโรงงานอุตสาหกรรมจากแบรนด์ชั้นนำ พร้อมให้คำปรึกษาและจัดส่งทั่วประเทศโดย Thai-Inter Electric Industries ผู้แทนจำหน่ายตั้งแต่ปี พ.ศ. 2531',
  alternates: { canonical: absoluteSiteUrl('/') },
  openGraph: {
    title: 'ไฟฟ้าโรงงาน ครบวงจร | Thai-Inter Electric Industries',
    description: 'ศูนย์รวมอุปกรณ์ไฟฟ้าโรงงานอุตสาหกรรมจากแบรนด์ชั้นนำ พร้อมให้คำปรึกษาและจัดส่งทั่วประเทศ',
    url: absoluteSiteUrl('/'),
    siteName,
    locale: 'th_TH',
    type: 'website',
    images: [{ url: absoluteSiteUrl(brandLogoUrl), width: 1024, height: 231, alt: siteName }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ไฟฟ้าโรงงาน ครบวงจร | Thai-Inter Electric Industries',
    description: 'ศูนย์รวมอุปกรณ์ไฟฟ้าโรงงานอุตสาหกรรม พร้อมให้คำปรึกษาและจัดส่งทั่วประเทศ',
    images: [absoluteSiteUrl(brandLogoUrl)],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
  icons: { icon: [{ url: sitePath('/favicon.jpg'), sizes: '192x192', type: 'image/jpeg' }], apple: sitePath('/apple-touch-icon.jpg') },
}

const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${absoluteSiteUrl('/')}#organization`,
  name: company.englishName,
  alternateName: company.name,
  url: absoluteSiteUrl('/'),
  logo: absoluteSiteUrl(brandLogoUrl),
  email: company.email,
  telephone: '+66-2-529-3960',
  areaServed: { '@type': 'Country', name: 'Thailand' },
  address: {
    '@type': 'PostalAddress',
    streetAddress: '54/38-39 หมู่ 13 ถนนพหลโยธิน',
    addressLocality: 'ตำบลคลองหนึ่ง อำเภอคลองหลวง',
    addressRegion: 'ปทุมธานี',
    postalCode: '12120',
    addressCountry: 'TH',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+66-2-529-3960',
    email: company.email,
    contactType: 'customer service',
    availableLanguage: ['Thai', 'English'],
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="th"><body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd).replace(/</g, '\\u003c') }} /><SiteHeader />{children}<SiteFooter /></body></html>
}
