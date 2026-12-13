import { company } from '@/data/content'
import Image from 'next/image'
import { sitePath } from '@/data/seo'

export function SiteFooter() {
  return <footer className="site-footer"><div className="wrap footer-main"><div><a className="brand footer-brand" href={sitePath('/')} aria-label="Thai-Inter Electric Industries"><Image src={sitePath('/footer-logo-transparent.png')} width={1024} height={231} alt="Thai-Inter Electric Industries" /></a><p className="footer-tag">{company.name}<br />{company.tagline}</p></div><div className="footer-column"><span>EXPLORE</span><a href={sitePath('/about')}>เกี่ยวกับเรา</a><a href={sitePath('/products')}>สินค้าไฟฟ้าโรงงาน</a><a href={sitePath('/articles')}>บทความ</a><a href={sitePath('/contact')}>ติดต่อเรา</a></div><div className="footer-column"><span>ONLINE</span><a href="https://shop.thai-interelectric.co.th/" target="_blank" rel="noreferrer">Shop Online ↗</a><a href="https://drive.google.com/" target="_blank" rel="noreferrer">Catalogue Online ↗</a></div><div className="footer-column"><span>GET IN TOUCH</span><a href="tel:+6625293960">02 529 3960 – 4</a><a href={`mailto:${company.email}`}>{company.email}</a></div></div><div className="wrap footer-bottom"><span>© THAI-INTER ELECTRIC INDUSTRIES</span><span>DESIGN · BUILT TO POWER INDUSTRY</span></div></footer>
}
