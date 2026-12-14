// رسالة الكارت بتتخزن جوه الرابط نفسه — الـ QR المطبوع على الكارت يفتحها
export function encodeMessage(text) {
  const bytes = new TextEncoder().encode(text)
  let binary = ''
  bytes.forEach((b) => { binary += String.fromCharCode(b) })
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

export function decodeMessage(code) {
  try {
    const binary = atob(code.replace(/-/g, '+').replace(/_/g, '/'))
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0))
    return new TextDecoder().decode(bytes)
  } catch {
    return null
  }
}

export function messageLink(text) {
  return `${window.location.origin}${window.location.pathname}#msg=${encodeMessage(text)}`
}

export function messageFromHash() {
  const match = window.location.hash.match(/#msg=([A-Za-z0-9_-]+)/)
  return match ? decodeMessage(match[1]) : null
}
