'use client'

import { useState } from 'react'

export function ArticleShare({ url, title }: { url: string; title: string }) {
  const [copyStatus, setCopyStatus] = useState<'copied' | 'failed' | null>(null)

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url)
      setCopyStatus('copied')
      window.setTimeout(() => setCopyStatus(null), 2200)
    } catch {
      setCopyStatus('failed')
      window.setTimeout(() => setCopyStatus(null), 3000)
    }
  }

  const encodedUrl = encodeURIComponent(url)
  const encodedTitle = encodeURIComponent(title)

  return <section className="article-share wrap" aria-labelledby="article-share-title">
    <div className="article-share-heading">
      <span className="eyebrow">PASS IT ON</span>
      <h2 id="article-share-title">แชร์บทความนี้</h2>
      <p>ส่งต่อข้อมูลที่เป็นประโยชน์ให้เพื่อนและทีมงานของคุณ</p>
    </div>
    <div className="article-share-actions" role="group" aria-label="ช่องทางแชร์บทความ">
      <a className="share-button share-facebook" href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`} target="_blank" rel="noopener noreferrer" aria-label="แชร์บทความนี้บน Facebook">
        <span className="share-mark facebook-mark" aria-hidden="true">f</span>Facebook
      </a>
      <a className="share-button share-line" href={`https://social-plugins.line.me/lineit/share?url=${encodedUrl}`} target="_blank" rel="noopener noreferrer" aria-label="แชร์บทความนี้บน LINE">
        <span className="share-mark line-mark" aria-hidden="true">LINE</span>แชร์บน LINE
      </a>
      <a className="share-button share-secondary" href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`} target="_blank" rel="noopener noreferrer" aria-label="แชร์บทความนี้บน LinkedIn">
        <span className="share-mark linkedin-mark" aria-hidden="true">in</span>LinkedIn
      </a>
      <a className="share-button share-secondary" href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`} target="_blank" rel="noopener noreferrer" aria-label="แชร์บทความนี้บน X">
        <span className="share-mark x-mark" aria-hidden="true">𝕏</span>X
      </a>
      <button className="share-button share-copy" type="button" onClick={copyLink}>
        <span className="share-mark copy-mark" aria-hidden="true">{copyStatus === 'copied' ? '✓' : '↗'}</span>{copyStatus === 'copied' ? 'คัดลอกแล้ว' : copyStatus === 'failed' ? 'คัดลอกไม่สำเร็จ' : 'คัดลอกลิงก์'}
      </button>
    </div>
    <span className="share-status" role="status" aria-live="polite">{copyStatus === 'failed' ? 'เบราว์เซอร์ไม่อนุญาตให้คัดลอกลิงก์' : copyStatus === 'copied' ? 'คัดลอกลิงก์บทความแล้ว' : ''}</span>
  </section>
}
