import Image from 'next/image'
import { articles, brands, company, reviews } from '@/data/content'
import { ButtonLink, Eyebrow } from '@/components/ui'
import { pageMetadata, sitePath } from '@/data/seo'

export const metadata = pageMetadata({
  title: 'ไฟฟ้าโรงงานและอุปกรณ์อุตสาหกรรมครบวงจร',
  description: 'จำหน่ายอุปกรณ์ไฟฟ้าโรงงานอุตสาหกรรม ระบบจ่ายไฟ ระบบควบคุมอัตโนมัติ สายไฟ และไฟส่องสว่างจากแบรนด์ชั้นนำ พร้อมให้คำปรึกษาและจัดส่งทั่วประเทศไทย',
  path: '/',
  languageAlternates: { 'th-TH': '/', en: '/en' },
})

export default function HomePage() {
  return <main>
    <section className="hero wrap"><div className="hero-kicker"><Eyebrow>Your industrial electrical partner</Eyebrow><span className="live-status"><i /> READY TO POWER YOUR BUSINESS</span></div><h1>ไฟฟ้าโรงงาน<br /><span><em>ครบวงจร.</em></span></h1><div className="hero-lower"><p><strong>Thai-inter Electric industries.</strong><br />ผู้แทนจำหน่ายอุปกรณ์ไฟฟ้าโรงงานอุตสาหกรรมครบวงจร ดูแลตั้งแต่เลือกสินค้าไปจนถึงส่งมอบ</p><div className="button-row"><ButtonLink href="/contact">ขอใบเสนอราคา</ButtonLink><ButtonLink href="https://shop.thai-interelectric.co.th/" tone="light">สั่งซื้อออนไลน์</ButtonLink></div></div><div className="hero-visual"><Image src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=2200&q=85" alt="อุปกรณ์ไฟฟ้าโรงงานและแผงวงจรอุตสาหกรรม" fill priority sizes="100vw" /><div className="hero-image-overlay" /><div className="hero-stamp">INDUSTRIAL<br />ELECTRICAL<br /><b>✳</b>PARTNER</div><span className="hero-caption">01 / BUILT FOR INDUSTRY</span><span className="hero-place">PATHUM THANI, THAILAND</span></div><div className="brand-strip"><span className="strip-label">แบรนด์ชั้นนำที่เราจัดจำหน่าย</span><div className="brand-logos">{['Schneider', 'SIEMENS', 'OMRON', 'MITSUBISHI', 'ABB'].map((x) => <span key={x}>{x}</span>)}</div></div></section>

    <section className="services-section wrap"><div className="section-heading"><div><Eyebrow>OUR SERVICES</Eyebrow><h2>Work made<br />to work.</h2></div><p>เราทำให้การจัดหาอุปกรณ์ไฟฟ้าอุตสาหกรรมเป็นเรื่องง่าย ตั้งแต่ค้นหาสินค้า ขอราคา ไปจนถึงสั่งซื้อออนไลน์</p></div><div className="service-grid">{[
      ['01 / FAST RESPONSE', 'ขอใบเสนอราคา', 'ส่งรายการสินค้าที่ต้องการ ทีมงานพร้อมช่วยดูแลและตอบกลับไว ภายในไม่กี่นาทีหรือชั่วโมง', '↗', '/contact'],
      ['02 / SHOP ANYTIME', 'สั่งซื้อสินค้าออนไลน์', 'เลือกซื้อได้สะดวกทุกที่ ทุกเวลา ผ่านช็อปออนไลน์ของเรา พร้อมบริการจัดส่ง', '⌑', 'https://shop.thai-interelectric.co.th/'],
      ['03 / TRUSTED SUPPLY', 'ตัวแทนจำหน่ายสินค้า', 'อุปกรณ์ระบบไฟฟ้าโรงงานอุตสาหกรรมหลากหลายรายการ ครบครันพร้อมส่ง', '✳', '/products'],
      ['04 / PRODUCT GUIDE', 'แคตตาล็อกออนไลน์', 'ดูรายละเอียดผลิตภัณฑ์และค้นหาสินค้าที่ใช่ได้จากแคตตาล็อกของเรา', '▤', 'https://drive.google.com/'],
    ].map(([num, title, body, icon, href]) => <a key={num} className="service-card" href={href.startsWith('http') ? href : sitePath(href)} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noreferrer' : undefined}><div className="card-meta"><span>{num}</span><span className="card-icon">{icon}</span></div><div><h3>{title}</h3><p>{body}</p></div><span className="card-arrow">↗</span></a>)}</div></section>

    <section className="about-band"><div className="wrap about-band-grid"><div><Eyebrow>ESTABLISHED 1988 · MORE THAN 30 YEARS</Eyebrow><h2>เราขายคุณภาพ<br /><span>และบริการ</span></h2><p>บริษัท ไทย-อินเตอร์ อีเลคทริค อินดัสตรีส์ จำกัด ก่อตั้งเมื่อปี พ.ศ. 2531 เป็นผู้แทนจำหน่ายอุปกรณ์ไฟฟ้าโรงงานอุตสาหกรรมจากผู้ผลิตและผู้นำเข้าชั้นนำ ครอบคลุมระบบไฟฟ้ากำลัง ระบบควบคุม ระบบอัตโนมัติ และไฟฟ้าแสงสว่าง</p><ButtonLink href="/about" tone="lime">รู้จักบริษัทของเรา</ButtonLink></div><div className="about-visual"><Image src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1500&q=85" alt="วิศวกรตรวจสอบระบบในโรงงาน" fill sizes="(max-width: 800px) 100vw, 50vw" /><span>NAVANAKORN · PATHUM THANI</span></div></div></section>

    <section className="brands-section wrap"><div className="section-heading"><div><Eyebrow>OUR PRODUCTS & PARTNERS</Eyebrow><h2>Global brands.<br />Local expertise.</h2></div><p>คัดสรรแบรนด์คุณภาพระดับโลก ครอบคลุมทุกความต้องการของภาคอุตสาหกรรม กว่า 30 แบรนด์ชั้นนำ</p></div><div className="featured-brands">{brands.slice(0, 4).map((x, i) => <div className="featured-brand" key={x.en}><span className="brand-number">0{i + 1}</span><div><span>{x.en}</span><p>{x.names}</p></div><span className="brand-arrow">↗</span></div>)}</div><a href={sitePath('/products')} className="underlined-link">ดูสินค้าและแบรนด์ทั้งหมด <span>↗</span></a></section>

    <section className="shop-band"><div className="wrap shop-grid"><div><Eyebrow>ONE PLACE. ALL THE POWER.</Eyebrow><h2>Shop<br /><span>Online.</span></h2><p>สั่งซื้อสินค้าผ่านช่องทางออนไลน์ได้บนเว็บไซต์ของเรา ค้นหาสินค้าที่ต้องการได้สะดวกทุกที่ทุกเวลา</p><ButtonLink href="https://shop.thai-interelectric.co.th/" tone="lime">เข้าสู่ร้านค้าออนไลน์</ButtonLink></div><div className="shop-image"><Image src="https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1500&q=85" alt="ทีมงานอุตสาหกรรมกำลังทำงาน" fill sizes="(max-width: 800px) 100vw, 55vw" /><span>FIND IT. ORDER IT. POWER ON.</span></div></div></section>

    <section className="reviews-section wrap"><div className="reviews-heading"><div><Eyebrow>CUSTOMER STORIES</Eyebrow><h2>รีวิวจากลูกค้า<br />ของเรา</h2></div><div className="rating"><strong>5.0</strong><span><b>★★★★★</b><br />อ้างอิงจาก 20 บทวิจารณ์ Google</span></div></div><div className="reviews-grid">{reviews.map((x) => <article className="review-card" key={x.name}><div className="review-stars">{'★'.repeat(x.stars)}{'☆'.repeat(5 - x.stars)}</div><p>“{x.text}”</p><div className="review-author"><span>{x.name}</span><small>GOOGLE REVIEW</small></div></article>)}</div></section>

    <section className="article-band"><div className="wrap"><div className="section-heading"><div><Eyebrow>INSIGHTS / KNOWLEDGE</Eyebrow><h2>เกร็ดความรู้</h2></div><a className="underlined-link" href={sitePath('/articles')}>ดูบทความทั้งหมด <span>↗</span></a></div><div className="article-grid">{articles.map((x, i) => <a className="article-card" href={sitePath(`/articles/${x.slug}`)} key={x.slug}><div className="article-meta"><span>INDUSTRIAL ELECTRICAL</span><span>0{i + 1} / 03</span></div><h3>{x.title}</h3><p>{x.excerpt}</p><div className="article-foot"><span>{x.date}</span><b>อ่านบทความ ↗</b></div></a>)}</div></div></section>

    <section className="contact-cta"><div className="wrap contact-cta-grid"><div><Eyebrow>LET’S POWER YOUR NEXT PROJECT</Eyebrow><h2>Need<br />something?</h2><p>มองหาอุปกรณ์ระบบไฟฟ้าโรงงาน หรืออยากขอใบเสนอราคา? ติดต่อทีมงานของเราได้เลย</p></div><div className="cta-contact"><div><span>CALL OUR TEAM</span><a href={`tel:+6625293960`}>02 529 3960 – 4 ↗</a></div><div><span>EMAIL US</span><a href={`mailto:${company.email}`}>{company.email} ↗</a></div><ButtonLink href="/contact" tone="dark">ติดต่อเรา / ขอใบเสนอราคา</ButtonLink></div></div></section>
  </main>
}
