// نصوص صفحة حسابي
export const REMINDER_LABELS = {
  ar: {
    title: '🔔 تذكير بالمناسبات',
    hint: 'سجّل مناسبات اللي بتحبهم وهنفكرك بيها قبل ما تيجي عشان تلحق تجهز الهدية.',
    person: 'اسم الشخص',
    personPh: 'مثال: ماما',
    occasion: 'المناسبة',
    occasions: ['عيد ميلاد', 'عيد الأم', 'عيد الحب', 'خطوبة', 'زواج', 'تخرج', 'نجاح', 'مولود جديد', 'مناسبة أخرى'],
    date: 'تاريخ المناسبة',
    add: 'إضافة تذكير 🔔',
    empty: 'لسه مفيش مناسبات مسجلة.',
    errFill: 'اكتب اسم الشخص واختار التاريخ الأول ✍️',
    inDays: (d) => (d === 0 ? 'النهارده! 🎉' : d === 1 ? 'بكرة!' : `بعد ${d} يوم`),
    delete: 'حذف',
  },
  en: {
    title: '🔔 Occasion Reminders',
    hint: 'Save your loved ones’ occasions and we will remind you before they come so you can prepare the gift in time.',
    person: 'Person name',
    personPh: 'e.g. Mom',
    occasion: 'Occasion',
    occasions: ['Birthday', "Mother's Day", "Valentine's", 'Engagement', 'Wedding', 'Graduation', 'Success', 'New Baby', 'Other'],
    date: 'Occasion date',
    add: 'Add reminder 🔔',
    empty: 'No occasions saved yet.',
    errFill: 'Write the person name and pick a date first ✍️',
    inDays: (d) => (d === 0 ? 'Today! 🎉' : d === 1 ? 'Tomorrow!' : `In ${d} days`),
    delete: 'Delete',
  },
}

export const OCCASION_VALUES = ['عيد ميلاد', 'عيد الأم', 'عيد الحب', 'خطوبة', 'زواج', 'تخرج', 'نجاح', 'مولود جديد', 'مناسبة أخرى']

// أيام لحد أقرب مرة جاية للمناسبة (بتتكرر كل سنة)
export function daysUntil(dateStr) {
  const now = new Date()
  now.setHours(0, 0, 0, 0)
  const d = new Date(dateStr + 'T00:00:00')
  let next = new Date(now.getFullYear(), d.getMonth(), d.getDate())
  if (next < now) next = new Date(now.getFullYear() + 1, d.getMonth(), d.getDate())
  return Math.round((next - now) / 86400000)
}

