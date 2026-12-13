import { excerptText, wordpressPosts } from '@/data/wordpress-content'
import { Eyebrow, PageIntro } from '@/components/ui'
import { pageMetadata, sitePath } from '@/data/seo'

export const metadata = pageMetadata({ title: 'บทความความรู้เรื่องไฟฟ้าโรงงาน', description: 'รวมบทความไฟฟ้าโรงงานสำหรับวิศวกรและผู้ประกอบการ ครอบคลุมระบบไฟฟ้าอุตสาหกรรม การตรวจรับงาน Energy Audit อุปกรณ์ และการบำรุงรักษา', path: '/articles' })

export default function ArticlesPage() {
  return <main><PageIntro label="INSIGHTS / KNOWLEDGE" title={<>เกร็ดความรู้<br /><span>ไฟฟ้าโรงงาน</span></>} description="ข้อมูลและแนวทางสำหรับผู้ประกอบการ วิศวกร และทีมงานดูแลระบบไฟฟ้าอุตสาหกรรม" />
    <section className="articles-page wrap"><div className="article-page-heading"><Eyebrow>ARTICLES · ENGINEERING · ENERGY</Eyebrow><span>บทความจากเว็บไซต์เดิม · {String(wordpressPosts.length).padStart(2, '0')} รายการ</span></div><div className="articles-list">{wordpressPosts.map((x, i) => <article key={x.slug}><span className="list-num">{String(i + 1).padStart(2, '0')}</span><div className="list-content"><div className="article-meta"><span>INDUSTRIAL ELECTRICAL</span><span>{new Date(x.date).toLocaleDateString('th-TH', { dateStyle: 'long', timeZone: 'Asia/Bangkok' })}</span></div><h2>{x.title}</h2><p>{excerptText(x.excerpt)}</p><a href={sitePath(`/articles/${x.slug}`)}>อ่านบทความ <span>↗</span></a></div></article>)}</div><div className="source-note">เนื้อหาบทความฉบับเต็มย้ายมาจาก WordPress REST API ของเว็บไซต์เดิม</div></section>
  </main>
}
