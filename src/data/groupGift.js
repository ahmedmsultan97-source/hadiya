// هدية جماعية: بيانات الهدية بتتسافر في الرابط نفسه (من غير سيرفر)
// gift: { id, title, recipient, occasion, target, organizer, contributions: [{ name, amount, word }] }
export function encodeGroupGift(gift) {
  const json = JSON.stringify(gift)
  return btoa(unescape(encodeURIComponent(json)))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '')
}

export function decodeGroupGift(code) {
  try {
    const base64 = code.replace(/-/g, '+').replace(/_/g, '/')
    const json = decodeURIComponent(escape(atob(base64)))
    const gift = JSON.parse(json)
    if (!gift || !gift.id || typeof gift.target !== 'number' || !Array.isArray(gift.contributions)) return null
    return gift
  } catch {
    return null
  }
}

export function groupGiftFromHash() {
  const match = window.location.hash.match(/#group=([A-Za-z0-9_-]+)/)
  return match ? decodeGroupGift(match[1]) : null
}

export function groupGiftLink(gift) {
  return `${window.location.origin}${window.location.pathname}#group=${encodeGroupGift(gift)}`
}

export function collectedAmount(gift) {
  return (gift.contributions || []).reduce((sum, c) => sum + (Number(c.amount) || 0), 0)
}
