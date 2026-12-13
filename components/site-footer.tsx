'use client'

import { usePathname } from 'next/navigation'
import { company } from '@/data/content'
import Image from 'next/image'
import { sitePath } from '@/data/seo'

export function SiteFooter() {
  const english = usePathname().startsWith('/en')
  return <footer className="site-footer"><div className="wrap footer-main"><div><a className="brand footer-brand" href={sitePath(english ? '/en' : '/')} aria-label="Thai-Inter Electric Industries"><Image src={sitePath('/footer-logo-transparent.png')} width={1024} height={231} alt="Thai-Inter Electric Industries" /></a><p className="footer-tag">{english ? company.englishName : company.name}<br />{english ? 'We sell quality and service.' : company.tagline}</p></div><div className="footer-column"><span>EXPLORE</span><a href={sitePath(english ? '/en/about' : '/about')}>{english ? 'About us' : 'เกี่ยวกับเรา'}</a><a href={sitePath(english ? '/en/products' : '/products')}>{english ? 'Factory electrical products' : 'สินค้าไฟฟ้าโรงงาน'}</a><a href={sitePath('/articles')}>{english ? 'Insights' : 'บทความ'}</a><a href={sitePath(english ? '/en/contact' : '/contact')}>{english ? 'Contact us' : 'ติดต่อเรา'}</a></div><div className="footer-column"><span>ONLINE</span><a href="https://shop.thai-interelectric.co.th/" target="_blank" rel="noreferrer">{english ? 'Shop online ↗' : 'Shop Online ↗'}</a><a href="https://drive.google.com/" target="_blank" rel="noreferrer">{english ? 'Online catalogue ↗' : 'Catalogue Online ↗'}</a></div><div className="footer-column"><span>{english ? 'GET IN TOUCH' : 'GET IN TOUCH'}</span><a href="tel:+6625293960">02 529 3960 – 4</a><a href={`mailto:${company.email}`}>{company.email}</a></div></div><div className="wrap footer-bottom"><span>© THAI-INTER ELECTRIC INDUSTRIES</span><span>DESIGN · BUILT TO POWER INDUSTRY</span></div></footer>
}
