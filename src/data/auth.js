// تشفير كلمات المرور قبل حفظها — SHA-256 مع ملح عشوائي لكل مستخدم
// ملحوظة: دي أفضل حماية ممكنة من غير خادم، لكن الحماية الحقيقية
// محتاجة باك إند وقاعدة بيانات (كلمة المرور ما توصلش للمتصفح أصلًا)

export function makeSalt() {
  const bytes = new Uint8Array(16)
  crypto.getRandomValues(bytes)
  return [...bytes].map((b) => b.toString(16).padStart(2, '0')).join('')
}

export async function hashPassword(password, salt) {
  const data = new TextEncoder().encode(`${salt}:${password}`)
  const digest = await crypto.subtle.digest('SHA-256', data)
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('')
}

// قوة كلمة المرور: 0 ضعيفة، 1 متوسطة، 2 قوية
export function passwordStrength(password) {
  let score = 0
  if (password.length >= 8) score++
  if (/[0-9]/.test(password) && /[a-zA-Z]/.test(password)) score++
  if (password.length >= 12 || /[^a-zA-Z0-9]/.test(password)) score++
  return Math.min(score, 2)
}
