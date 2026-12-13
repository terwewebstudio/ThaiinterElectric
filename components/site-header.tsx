'use client'

import { useState } from 'react'
import { usePathname } from 'next/navigation'
import Image from 'next/image'
import { sitePath } from '@/data/seo'

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const english = usePathname().startsWith('/en')
  const links = english
    ? [['Home', '/en'], ['Products & Services', '/en/about'], ['Online Catalogue', 'https://drive.google.com/'], ['Shop', 'https://shop.thai-interelectric.co.th/'], ['About us', '/en/about'], ['Insights', '/articles']]
    : [['หน้าหลัก', '/'], ['สินค้าไฟฟ้าโรงงาน', '/products'], ['แคตตาล็อกออนไลน์', 'https://drive.google.com/'], ['Shop', 'https://shop.thai-interelectric.co.th/'], ['เกี่ยวกับเรา', '/about'], ['บทความ', '/articles']]
  return <>
    <div className="topbar"><b>อุปกรณ์ไฟฟ้าอุตสาหกรรม</b><span>ครบครัน พร้อมส่ง · ส่งคำขอใบเสนอราคาได้เลย</span><a href={sitePath('/contact')}>ติดต่อทีมงาน <span>↗</span></a></div>
    <header className="site-header wrap">
      <a className="brand" href={sitePath('/')} aria-label="Thai-inter Electric หน้าแรก"><Image src={sitePath('/brand-logo.jpg')} width={1024} height={231} alt="Thai-Inter Electric Industries" priority /></a>
      <nav className={open ? 'nav-links is-open' : 'nav-links'} aria-label="เมนูหลัก">{links.map(([label, href]) => <a key={label} href={href.startsWith('http') ? href : sitePath(href)} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noreferrer' : undefined}>{label}{href.startsWith('http') && <span className="external"> ↗</span>}</a>)}</nav>
      <div className="nav-actions"><a href={sitePath(english ? '/' : '/en')} className="language-link" aria-label={english ? 'ภาษาไทย' : 'English'}>{english ? 'TH' : 'EN'}</a><a href={sitePath(english ? '/en/contact' : '/contact')} className="quote-nav">{english ? 'Request a quote' : 'ขอใบเสนอราคา'} <span>↗</span></a><button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={english ? 'Open menu' : 'เปิดเมนู'} aria-expanded={open}>{open ? '×' : '☰'}</button></div>
    </header>
  </>
}
