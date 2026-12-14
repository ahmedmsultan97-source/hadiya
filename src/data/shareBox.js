// مشاركة البوكس برابط: بيانات البوكس بتتخزن في الرابط نفسه (من غير سيرفر)
// box: { name, emoji, items: [{ name, price }], wrapPrice, cardText, total }
export function encodeBox(box) {
  const json = JSON.stringify(box)
  return btoa(unescape(encodeURIComponent(json)))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '')
}

export function decodeBox(code) {
  try {
    const base64 = code.replace(/-/g, '+').replace(/_/g, '/')
    const json = decodeURIComponent(escape(atob(base64)))
    const box = JSON.parse(json)
    if (!box || !Array.isArray(box.items) || typeof box.total !== 'number') return null
    return box
  } catch {
    return null
  }
}

export function boxFromHash() {
  const match = window.location.hash.match(/#box=([A-Za-z0-9_-]+)/)
  return match ? decodeBox(match[1]) : null
}

export function shareLink(box) {
  return `${window.location.origin}${window.location.pathname}#box=${encodeBox(box)}`
}
