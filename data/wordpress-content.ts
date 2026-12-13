import exportData from './wordpress-export.json'

function decodeEntities(value: string) {
  let decoded = value
  for (let pass = 0; pass < 2; pass++) decoded = decoded.replace(/&amp;/g, '&').replace(/&#(\d+);/g, (_, code: string) => String.fromCodePoint(Number(code)))
    .replace(/&#x([\da-f]+);/gi, (_, code: string) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ')
  return decoded
}

export function excerptText(value: string) { return decodeEntities(value.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()) }
export function normalizeSlug(value: string) {
  try { return decodeURIComponent(value).normalize('NFC').toLowerCase() }
  catch { return value.normalize('NFC').toLowerCase() }
}

export const wordpressPages = exportData.pages.map((page) => ({
  id: page.id,
  slug: page.slug,
  title: decodeEntities(page.title.rendered),
  html: page.content.rendered,
  link: page.link,
}))

export const wordpressPosts = exportData.posts.map((post) => ({
  id: post.id,
  slug: decodeURIComponent(post.slug),
  title: decodeEntities(post.title.rendered),
  date: post.date,
  html: post.content.rendered,
  excerpt: post.excerpt.rendered,
  link: post.link,
}))
