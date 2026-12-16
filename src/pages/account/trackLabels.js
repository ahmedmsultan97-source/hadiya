// نصوص تتبع الطلب
export const STAGE_FOR_STATUS = {
  'جديد — بيتم تجهيزه': 1,
  'تم الشحن': 2,
  'تم التوصيل': 3,
}

export function digitsOnly(v) {
  return String(v || '').replace(/\D/g, '')
}

export function phonesMatch(a, b) {
  const x = digitsOnly(a)
  const y = digitsOnly(b)
  if (!x || !y) return false
  // نقارن آخر 9 أرقام عشان نستحمل 0 في الأول أو +20
  return x.slice(-9) === y.slice(-9)
}

