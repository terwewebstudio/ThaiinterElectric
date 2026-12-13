import { brands, productGroups } from '@/data/content'
import { ButtonLink, Eyebrow, PageIntro } from '@/components/ui'
import { pageMetadata } from '@/data/seo'

export const metadata = pageMetadata({ title: 'อุปกรณ์ไฟฟ้าโรงงานและระบบอุตสาหกรรม', description: 'รวมอุปกรณ์ไฟฟ้าโรงงานอุตสาหกรรม ระบบจ่ายไฟและตู้ MDB, Circuit Breaker, Motor Control, PLC, Inverter, สายไฟ และไฟส่องสว่าง พร้อมบริการให้คำปรึกษา', path: '/products', languageAlternates: { 'th-TH': '/products', en: '/en/products' } })

export default function ProductsPage() {
  return <main><PageIntro label="PRODUCTS & SERVICES" title={<>ไฟฟ้าโรงงาน<br /><span>ครบทุกระบบ</span></>} description="ตัวแทนจำหน่ายอุปกรณ์ไฟฟ้าโรงงานอุตสาหกรรม ครอบคลุมตั้งแต่ระบบไฟฟ้ากำลังจนถึงระบบควบคุมและติดตั้ง" />
    <section className="product-groups wrap"><div className="section-heading"><div><Eyebrow>PRODUCT CATEGORIES</Eyebrow><h2>ออกแบบมาเพื่อ<br />งานอุตสาหกรรม</h2></div><p>สินค้าและบริการจากผู้ผลิตและผู้นำเข้าชั้นนำ รองรับการใช้งานในโรงงานและโครงการก่อสร้าง</p></div><div className="product-grid">{productGroups.map((x, i) => <article className="product-card" key={x.en}><div className="product-meta"><span>0{i + 1} / 06</span><span>↗</span></div><span className="product-en">{x.en}</span><h3>{x.title}</h3><ul>{x.items.map((item) => <li key={item}>{item}</li>)}</ul></article>)}</div></section>
    <section className="brand-categories"><div className="wrap"><div className="section-heading"><div><Eyebrow>BRANDS WE DISTRIBUTE</Eyebrow><h2>แบรนด์ชั้นนำ<br />ระดับโลก</h2></div><p>ครอบคลุมทุกหมวดหมู่ตั้งแต่ Breaker, PLC, Sensor, Inverter, โคมไฟ LED, สายไฟ และท่อร้อยสายไฟ</p></div><div className="brand-category-list">{brands.map((x, i) => <article key={x.en}><span className="category-number">0{i + 1}</span><div><span className="category-en">{x.en}</span><h3>{x.title}</h3><p>{x.description}</p></div><div className="brand-list">{x.names}</div></article>)}</div><div className="product-benefits"><span>✓ ศูนย์รวมกว่า 30 แบรนด์ชั้นนำ</span><span>✓ จัดส่งทั่วประเทศ</span><span>✓ ให้คำปรึกษาและบริการหลังการขาย</span><span>✓ สำหรับโรงงาน ผู้รับเหมา วิศวกร และโครงการ</span></div></div></section>
    <section className="products-cta"><div className="wrap products-cta-row"><div><Eyebrow>NEED HELP FINDING A PRODUCT?</Eyebrow><h2>บอกความต้องการ<br />ให้เราช่วยดูแล</h2></div><ButtonLink href="/contact" tone="lime">ขอใบเสนอราคา</ButtonLink></div></section>
  </main>
}
