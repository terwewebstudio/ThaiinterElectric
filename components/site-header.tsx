'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import Image from 'next/image'
import { sitePath } from '@/data/seo'

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [mobileScrolled, setMobileScrolled] = useState(false)
  const pathname = usePathname()
  const english = pathname.startsWith('/en')
  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [])
  useEffect(() => {
    const updateStickyState = () => {
      setMobileScrolled(window.matchMedia('(max-width: 720px)').matches && window.scrollY >= 34)
    }
    updateStickyState()
    window.addEventListener('scroll', updateStickyState, { passive: true })
    window.addEventListener('resize', updateStickyState)
    return () => {
      window.removeEventListener('scroll', updateStickyState)
      window.removeEventListener('resize', updateStickyState)
    }
  }, [])
  const links = english
    ? [['Home', '/en'], ['Products & Services', '/en/products'], ['Online Catalogue', 'https://drive.google.com/'], ['Shop', 'https://shop.thai-interelectric.co.th/'], ['About us', '/en/about'], ['Insights', '/articles']]
    : [['หน้าหลัก', '/'], ['สินค้าไฟฟ้าโรงงาน', '/products'], ['แคตตาล็อกออนไลน์', 'https://drive.google.com/'], ['Shop', 'https://shop.thai-interelectric.co.th/'], ['เกี่ยวกับเรา', '/about'], ['บทความ', '/articles']]
  return <>
    <div className="topbar"><b>อุปกรณ์ไฟฟ้าอุตสาหกรรม</b><span>ครบครัน พร้อมส่ง · ส่งคำขอใบเสนอราคาได้เลย</span><a href={sitePath('/contact')}>ติดต่อทีมงาน <span>↗</span></a></div>
    <div className="site-header-shell">
    <header className={mobileScrolled ? 'site-header wrap is-mobile-fixed' : 'site-header wrap'}>
      <a className="brand" href={sitePath('/')} aria-label="Thai-inter Electric หน้าแรก"><Image src={sitePath('/brand-logo.jpg')} width={1024} height={231} alt="Thai-Inter Electric Industries" priority /></a>
      <nav id="primary-navigation" className={open ? 'nav-links is-open' : 'nav-links'} aria-label={english ? 'Main menu' : 'เมนูหลัก'}>{links.map(([label, href]) => <a key={label} href={href.startsWith('http') ? href : sitePath(href)} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noreferrer' : undefined} onClick={() => setOpen(false)}>{label}{href.startsWith('http') && <span className="external"> ↗</span>}</a>)}</nav>
      <div className="nav-actions"><a href={sitePath(english ? '/' : '/en')} className="language-link" aria-label={english ? 'ภาษาไทย' : 'English'}>{english ? 'TH' : 'EN'}</a><a href={sitePath(english ? '/en/contact' : '/contact')} className="quote-nav">{english ? 'Request a quote' : 'ขอใบเสนอราคา'} <span>↗</span></a><button type="button" className={open ? 'menu-toggle is-open' : 'menu-toggle'} onClick={() => setOpen(!open)} aria-label={open ? (english ? 'Close menu' : 'ปิดเมนู') : (english ? 'Open menu' : 'เปิดเมนู')} aria-controls="primary-navigation" aria-expanded={open}><span /><span /></button></div>
    </header>
    </div>
  </>
}
