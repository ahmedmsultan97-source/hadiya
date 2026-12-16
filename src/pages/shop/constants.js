// ثوابت صفحة المتجر: عناوين ومجموعات موسمية ونطاقات ميزانية
// عناوين أقسام الأكثر مبيعًا ووصل حديثًا
export const LABELS = {
  ar: { best: '🔥 الأكثر مبيعًا', fresh: '✨ وصل حديثًا', bestBadge: 'الأكثر مبيعًا', newBadge: 'جديد', budget: '💰 تسوق حسب الميزانية' },
  en: { best: '🔥 Best Sellers', fresh: '✨ New Arrivals', bestBadge: 'Best Seller', newBadge: 'New', budget: '💰 Shop by budget' },
}

// المجموعات الموسمية
export const SEASONS = [
  { id: 'ramadan', ar: '🌙 رمضان', en: '🌙 Ramadan', hintAr: 'قهوة وشوكولاتة وليالي رمضان الحلوة', hintEn: 'Coffee, chocolate and sweet Ramadan nights' },
  { id: 'eid', ar: '🎉 العيد', en: '🎉 Eid', hintAr: 'هدايا العيدية والفرحة لكل العيلة', hintEn: 'Eid gifts and joy for the whole family' },
  { id: 'valentine', ar: '💘 عيد الحب', en: "💘 Valentine's", hintAr: 'ورد وشوكولاتة وكلام من القلب', hintEn: 'Flowers, chocolate and words from the heart' },
]

// نطاقات الميزانية — min شامل و max غير شامل
export const BUDGETS = [
  { id: 'all', ar: 'أي ميزانية', en: 'Any budget', min: 0, max: Infinity },
  { id: 'u300', ar: 'أقل من 300 ج', en: 'Under 300 EGP', min: 0, max: 300 },
  { id: '300-500', ar: '300 – 500 ج', en: '300 – 500 EGP', min: 300, max: 500 },
  { id: '500-800', ar: '500 – 800 ج', en: '500 – 800 EGP', min: 500, max: 800 },
  { id: 'o800', ar: 'أكتر من 800 ج', en: 'Over 800 EGP', min: 800, max: Infinity },
]


