// نصوص بنّاء الهدايا
export const WRAP_LABELS = {
  ar: ['🎀 عادي', '✨ فاخر', '👑 ملكي'],
  en: ['🎀 Classic', '✨ Luxury', '👑 Royal'],
}


export const recipients = ['أم', 'أب', 'صديق', 'صديقة', 'حبيب', 'حبيبة', 'زميل', 'طفل', 'أخ', 'أخت']
export const occasions = ['عيد ميلاد', 'خطوبة', 'زواج', 'تخرج', 'عيد الأم', 'عيد الحب', 'نجاح', 'مولود جديد']
export const budgets = [
  { label: 'حتى 300 ج', max: 300 },
  { label: '300 – 600 ج', max: 600 },
  { label: '600 – 1000 ج', max: 1000 },
  { label: '1000 – 2000 ج', max: 2000 },
  { label: 'أكتر من 2000 ج', max: Infinity },
]
export const interestsList = ['قهوة', 'عطور', 'كتب', 'حلويات', 'عناية بالبشرة', 'شوكولاتة', 'ورد', 'إكسسوارات']
// مستويات التغليف: عادي مجانًا مع البوكس، فاخر، ملكي
export const wraps = [
  { label: 'عادي', price: 0 },
  { label: 'فاخر', price: 100 },
  { label: 'ملكي', price: 200 },
]
