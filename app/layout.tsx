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
  keywords: ['ไฟฟ้าโรงงาน', 'อุปกรณ์ไฟฟ้าโรงงาน', 'ระบบไฟฟ้าอุตสาหกรรม', 'ผู้จำหน่ายอุปกรณ์ไฟฟ้าโรงงาน'],
  alternates: { canonical: absoluteSiteUrl('/'), languages: { 'th-TH': absoluteSiteUrl('/'), en: absoluteSiteUrl('/en'), 'x-default': absoluteSiteUrl('/') } },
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
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${absoluteSiteUrl('/')}#website`,
      url: absoluteSiteUrl('/'),
      name: siteName,
      inLanguage: ['th-TH', 'en'],
      publisher: { '@id': `${absoluteSiteUrl('/')}#organization` },
    },
    {
      '@type': 'Organization',
      '@id': `${absoluteSiteUrl('/')}#organization`,
      name: company.englishName,
      alternateName: company.name,
      url: absoluteSiteUrl('/'),
      logo: absoluteSiteUrl(brandLogoUrl),
      email: company.email,
      telephone: '+66-2-529-3960',
      areaServed: { '@type': 'Country', name: 'Thailand' },
      contactPoint: {
        '@type': 'ContactPoint',
        telephone: '+66-2-529-3960',
        email: company.email,
        contactType: 'customer service',
        availableLanguage: ['Thai', 'English'],
      },
      subOrganization: company.branches.map((branch, index) => ({ '@id': `${absoluteSiteUrl('/')}#location-${index + 1}` })),
    },
    ...company.branches.map((branch, index) => {
      const location = [
        { streetAddress: '54/38-39 Moo 13, Phahonyothin Road', addressLocality: 'Khlong Nueng, Khlong Luang', addressRegion: 'Pathum Thani', postalCode: '12120' },
        { streetAddress: '111/66 Moo 6', addressLocality: 'Don Hua Lo, Mueang Chonburi', addressRegion: 'Chonburi', postalCode: '20000' },
        { streetAddress: '16 Nakhon Sawan Road', addressLocality: 'Wat Sommanat, Pom Prap Sattru Phai', addressRegion: 'Bangkok', postalCode: '10100' },
      ][index]
      return {
      '@type': 'LocalBusiness',
      '@id': `${absoluteSiteUrl('/')}#location-${index + 1}`,
      name: `${company.englishName} — ${branch.name}`,
      branchOf: { '@id': `${absoluteSiteUrl('/')}#organization` },
      url: absoluteSiteUrl('/contact'),
      telephone: branch.phone.replace(/[^\d+]/g, ''),
      address: {
        '@type': 'PostalAddress',
        ...location,
        addressCountry: 'TH',
      },
      }
    }),
  ],
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="th"><body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd).replace(/</g, '\\u003c') }} /><SiteHeader />{children}<SiteFooter /></body></html>
}
