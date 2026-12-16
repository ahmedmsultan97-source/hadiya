// نصوص وثوابت صفحة Occasions
export const OCCASIONS = [
  { id: 'newyear', emoji: '🎆', ar: 'رأس السنة', en: 'New Year', month: 0, day: 1, season: null, hintAr: 'بداية جديدة تستاهل هدية حلوة', hintEn: 'A new beginning deserves a sweet gift' },
  { id: 'valentine', emoji: '💘', ar: 'عيد الحب', en: "Valentine's Day", month: 1, day: 14, season: 'valentine', hintAr: 'ورد وشوكولاتة وكلام من القلب', hintEn: 'Flowers, chocolate and words from the heart' },
  { id: 'ramadan', emoji: '🌙', ar: 'رمضان', en: 'Ramadan', hijri: [9, 1], season: 'ramadan', hintAr: 'قهوة وشوكولاتة وليالي رمضان الحلوة', hintEn: 'Coffee, chocolate and sweet Ramadan nights' },
  { id: 'eidfitr', emoji: '🎉', ar: 'عيد الفطر', en: 'Eid al-Fitr', hijri: [10, 1], season: 'eid', hintAr: 'هدايا العيدية والفرحة لكل العيلة', hintEn: 'Eid gifts and joy for the whole family' },
  { id: 'mothers', emoji: '💐', ar: 'عيد الأم', en: "Mother's Day", month: 2, day: 21, season: null, hintAr: 'ست الحبايب تستاهل أجمل هدية', hintEn: 'Mom deserves the most beautiful gift' },
  { id: 'eidadha', emoji: '🐑', ar: 'عيد الأضحى', en: 'Eid al-Adha', hijri: [12, 10], season: 'eid', hintAr: 'فرحة العيد الكبير ولمة العيلة', hintEn: 'The big Eid joy and family gatherings' },
]

export function nextDate(occ, now) {
  if (occ.hijri) return hijriDate(occ.hijri[0], occ.hijri[1], now)
  let d = new Date(now.getFullYear(), occ.month, occ.day)
  if (d <= now) d = new Date(now.getFullYear() + 1, occ.month, occ.day)
  return d
}

export const LABELS = {
  ar: {
    title: '🗓️ عدّاد المناسبات',
    sub: 'أقرب المناسبات الجاية وهدايا جاهزة لكل واحدة — اطلب بدري واختار يوم التوصيل على المناسبة نفسها.',
    days: 'يوم', hours: 'ساعة', mins: 'دقيقة', secs: 'ثانية',
    approx: 'تاريخ تقريبي',
    build: 'ركّب هدية للمناسبة 🎁',
    shop: 'شوف المتجر',
    today: 'النهارده! 🎉',
  },
  en: {
    title: '🗓️ Occasion Countdown',
    sub: 'The nearest occasions with ready gifts for each — order early and schedule delivery on the day itself.',
    days: 'days', hours: 'hrs', mins: 'min', secs: 'sec',
    approx: 'Approximate date',
    build: 'Build a gift for it 🎁',
    shop: 'Browse the shop',
    today: 'Today! 🎉',
  },
}

