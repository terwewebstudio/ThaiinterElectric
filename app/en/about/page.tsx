import Image from 'next/image'
import { brands, company } from '@/data/content'
import { ButtonLink, Eyebrow, PageIntro } from '@/components/ui'
import { pageMetadata } from '@/data/seo'

export const metadata = pageMetadata({ title: 'About Thai-Inter Electric Industries', description: 'Learn about Thai-Inter Electric Industries, a distributor of factory electrical equipment and industrial automation products established in 1988.', path: '/en/about', locale: 'en_US', languageAlternates: { 'th-TH': '/about', en: '/en/about' } })

const companyLabels = ['Company registration number', 'Tax identification number', 'Business commencement date', 'Registered capital', 'Authorised director / Managing director', 'Executive director', 'Number of employees']
const companyValues = [company.registration[0][1], company.registration[1][1], '17 October 1988', 'THB 4 million', company.registration[4][1], company.registration[5][1], '40']
const principles = [
  ['Product quality', 'We source equipment from respected manufacturers and importers with a strong record in industrial applications.'],
  ['Service throughout the process', 'Our team can help from product selection and quotation through after-sales support.'],
  ['A broad supply network', 'We serve industrial customers, contractors, engineers and projects across Thailand.'],
]

export default function EnglishAboutPage() {
  return <main><PageIntro label="ABOUT THAI-INTER ELECTRIC" title={<>Quality you can trust<br /><span>since 1988</span></>} description={`${company.englishName} is a comprehensive distributor of industrial electrical equipment and automation products.`} />
    <section className="about-story wrap"><div className="story-image"><Image src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1500&q=85" alt="Engineers and technicians at an industrial plant" fill sizes="(max-width: 800px) 100vw, 50vw" /></div><div className="story-copy"><Eyebrow>OUR STORY · EST. 1988</Eyebrow><h2>Quality products.<br />Reliable service.</h2><p>{company.englishName} was established in 1988, with its headquarters in Navanakorn Industrial Estate, Pathum Thani, and branches in Amata Nakorn Industrial Estate, Chonburi, and Bangkok.</p><p>We distribute industrial electrical equipment from leading manufacturers and importers in Thailand and abroad. Our range covers power systems, power distribution, production control, automation and lighting.</p><p>With more than 30 years of experience, we follow our guiding motto: “We sell quality and service.” We are committed to providing dependable products and support to customers in every industrial sector.</p></div></section>
    <section className="about-facts"><div className="wrap facts-grid"><div><strong>1988</strong><span>Year established</span></div><div><strong>30<span>+</span></strong><span>Years of experience</span></div><div><strong>40</strong><span>Team members</span></div><div><strong>30<span>+</span></strong><span>Leading global brands</span></div></div></section>
    <section className="principles wrap"><div className="section-heading"><div><Eyebrow>WHAT WE STAND FOR</Eyebrow><h2>Built on trust.<br />Driven by service.</h2></div><p>Our team offers product advice, after-sales support and nationwide delivery for industrial plants, contractors, engineers and construction projects.</p></div><div className="principle-list">{principles.map(([title, description], i) => <div key={title}><span>0{i + 1}</span><h3>{title}</h3><p>{description}</p></div>)}</div></section>
    <section className="about-brands"><div className="wrap"><div className="section-heading"><div><Eyebrow>OUR DISTRIBUTION PARTNERS</Eyebrow><h2>Brands we distribute</h2></div><p>Trusted names in power distribution, automation, industrial lighting, cables and electrical installation.</p></div><div className="brand-name-list">{brands.map((x) => <div key={x.en}><span>{x.en}</span><p>{x.names}</p></div>)}</div></div></section>
    <section className="company-record wrap"><div><Eyebrow>COMPANY RECORD</Eyebrow><h2>Company details</h2></div><dl>{companyLabels.map((label, i) => <div key={label}><dt>{label}</dt><dd>{companyValues[i]}</dd></div>)}</dl><p>We aim to serve our customers with dependable products and attentive support, guided by our principle: “We sell quality and service.”</p></section>
    <section className="about-cta"><div className="wrap about-cta-row"><div><Eyebrow>READY WHEN YOU ARE</Eyebrow><h2>Let’s work<br />together.</h2></div><ButtonLink href="/en/contact" tone="lime">Talk to our team</ButtonLink></div></section>
  </main>
}
