import type { ReactNode } from 'react'
import { sitePath } from '@/data/seo'

export function Eyebrow({ children }: { children: ReactNode }) { return <span className="eyebrow">{children}</span> }
export function ButtonLink({ href, children, tone = 'dark' }: { href: string; children: ReactNode; tone?: 'dark' | 'lime' | 'light' }) { return <a className={`button ${tone}`} href={sitePath(href)}>{children}<span className="button-arrow">↗</span></a> }
export function PageIntro({ label, title, description }: { label: string; title: ReactNode; description?: string }) { return <div className="page-intro wrap"><Eyebrow>{label}</Eyebrow><h1>{title}</h1>{description && <p>{description}</p>}</div> }
