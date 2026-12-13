'use client'

import { useState } from 'react'

const maxFiles = 10
const maxBytesPerFile = 128_000 * 1024

export function AttachmentInput({ english = false }: { english?: boolean }) {
  const [error, setError] = useState('')
  return <>
    <input
      type="file"
      name="attachments"
      multiple
      onChange={(event) => {
        const selected = Array.from(event.currentTarget.files ?? [])
        const tooMany = selected.length > maxFiles
        const tooLarge = selected.some((file) => file.size > maxBytesPerFile)
        if (tooMany || tooLarge) {
          event.currentTarget.value = ''
          setError(tooMany ? (english ? 'You can attach up to 10 files.' : 'แนบได้สูงสุด 10 ไฟล์') : (english ? 'Each file must be no larger than 128,000 KB.' : 'ไฟล์แต่ละไฟล์ต้องมีขนาดไม่เกิน 128,000 KB'))
          return
        }
        setError('')
      }}
      aria-describedby="attachment-help attachment-error"
    />
    <small id="attachment-help" className="form-note">{english ? 'Up to 10 files, maximum 128,000 KB each.' : 'แนบได้สูงสุด 10 ไฟล์ ขนาดไม่เกิน 128,000 KB ต่อไฟล์'}</small>
    {error && <small id="attachment-error" className="attachment-error" role="alert">{error}</small>}
  </>
}
