import { brands, productGroups } from '@/data/content'
import { ButtonLink, Eyebrow, PageIntro } from '@/components/ui'
import { pageMetadata } from '@/data/seo'

export const metadata = pageMetadata({ title: 'Factory Electrical Products and Services', description: 'Explore factory electrical equipment for power distribution, motor control, automation, lighting, cables and installation.', path: '/en/products', locale: 'en_US', languageAlternates: { 'th-TH': '/products', en: '/en/products' } })

const productItems = [
  ['Main Distribution Boards (MDB)', 'Air Circuit Breakers (ACB)', 'Molded Case Circuit Breakers (MCCB)', 'Fuses in a range of sizes and brands'],
  ['Motor Control Panels', 'Magnetic Contactors', 'Overload Relays', 'Manual Motor Starters', 'Motor Breakers'],
  ['Push Buttons and Pilot Lights', 'Control, Timer and Counter Relays', 'Temperature Controllers and Thermocouples', 'Limit, Proximity and Photoelectric Switches', 'Meters, Power Factor Controllers and Heaters'],
  ['Programmable Logic Controllers (PLC) for process control', 'Inverters (Variable Speed Drives) for motor speed control'],
  ['High-efficiency LED lamps and luminaires', 'DIAlux lighting design and simulation services'],
  ['Low- and high-voltage power cables', 'Control, signal and industrial cables', 'Conduit, wire duct, wireway, cable ladder and cable tray', 'Electrical fittings and installation accessories'],
]
const brandDescriptions = [
  'Circuit breakers, contactors, overload relays, motor starters and main distribution boards for safe, efficient power management.',
  'PLCs, inverters, sensors, temperature controllers, control relays and signal lights for accurate industrial processes.',
  'Efficient LED luminaires, factory lighting, emergency lights and warning signals for industrial and commercial spaces.',
  'Low- and high-voltage power cables, control cables, signal cables and industrial cable products.',
  'Conduit, cable trunking, fittings, industrial plugs, sockets and electrical installation accessories.',
  'Machine components, specialist cables, automation and inverter systems, signal lights and temperature controllers.',
]

export default function EnglishProductsPage() {
  return <main><PageIntro label="PRODUCTS & SERVICES" title={<>Factory electrical<br /><span>equipment for every system.</span></>} description="We distribute industrial electrical products from leading manufacturers and importers, from power distribution to control and installation." />
    <section className="product-groups wrap"><div className="section-heading"><div><Eyebrow>PRODUCT CATEGORIES</Eyebrow><h2>Specified for<br />industry.</h2></div><p>Products and services for factories, industrial sites and construction projects.</p></div><div className="product-grid">{productGroups.map((group, i) => <article className="product-card" key={group.en}><div className="product-meta"><span>0{i + 1} / 06</span><span>↗</span></div><span className="product-en">{group.en}</span><h3>{group.en}</h3><ul>{productItems[i].map((item) => <li key={item}>{item}</li>)}</ul></article>)}</div></section>
    <section className="brand-categories"><div className="wrap"><div className="section-heading"><div><Eyebrow>BRANDS WE DISTRIBUTE</Eyebrow><h2>Leading brands.<br />Proven quality.</h2></div><p>More than 30 brands across circuit protection, automation, sensors, inverters, LED lighting, cables and installation.</p></div><div className="brand-category-list">{brands.map((brand, i) => <article key={brand.en}><span className="category-number">0{i + 1}</span><div><span className="category-en">{brand.en}</span><h3>{brand.en}</h3><p>{brandDescriptions[i]}</p></div><div className="brand-list">{brand.names}</div></article>)}</div><div className="product-benefits"><span>✓ More than 30 leading brands</span><span>✓ Delivery across Thailand</span><span>✓ Product advice and after-sales support</span><span>✓ For factories, contractors, engineers and projects</span></div></div></section>
    <section className="products-cta"><div className="wrap products-cta-row"><div><Eyebrow>NEED HELP FINDING A PRODUCT?</Eyebrow><h2>Tell us what you need.<br />We’ll help you find it.</h2></div><ButtonLink href="/en/contact" tone="lime">Request a quote</ButtonLink></div></section>
  </main>
}
