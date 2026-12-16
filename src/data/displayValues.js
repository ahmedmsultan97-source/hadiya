// ترجمة القيم المتسجلة بالعربي في الطلبات (ميعاد التوصيل، طريقة الدفع،
// حالة الدفع، مناسبة طلبات الشركات) لما الواجهة تبقى إنجليزي،
// وعرض التواريخ المتسجلة حسب لغة الواجهة.

export const CITY_EN = {
  'القاهرة': 'Cairo',
  'الجيزة': 'Giza',
  'الإسكندرية': 'Alexandria',
  'المنصورة': 'Mansoura',
  'أسيوط': 'Assiut',
  'طنطا': 'Tanta',
  'مدينة أخرى': 'Other city',
}

export const SLOT_EN = {
  'صباحًا (10ص – 2م)': 'Morning (10am – 2pm)',
  'بعد الظهر (2م – 6م)': 'Afternoon (2pm – 6pm)',
  'مساءً (6م – 10م)': 'Evening (6pm – 10pm)',
}

export const PAYMENT_EN = {
  'عند الاستلام': 'Cash on delivery',
  'بطاقة بنكية (Paymob)': 'Bank card (Paymob)',
  'فوري': 'Fawry',
  'محفظة موبايل': 'Mobile wallet',
}

export const PAYMENT_STATUS_EN = {
  'بانتظار الدفع (فوري)': 'Awaiting Fawry payment',
  'الدفع عند الاستلام': 'Pay on delivery',
  'مدفوع (تجريبي)': 'Paid (demo)',
}

export const CORP_OCCASION_EN = {
  'رمضان': 'Ramadan',
  'عيد الفطر': 'Eid al-Fitr',
  'عيد الأضحى': 'Eid al-Adha',
  'رأس السنة': 'New Year',
  'تقدير موظفين': 'Employee appreciation',
  'عملاء وشركاء': 'Clients & partners',
  'مناسبة أخرى': 'Other occasion',
}

// قيمة متسجلة بالعربي: في الإنجليزي نترجمها لو معروفة، غير كده تفضل زي ما هي
export function displayValue(map, value, lang) {
  if (!value) return value
  return lang === 'en' ? map[value] || value : value
}

// تاريخ اليوم بصيغة ISO محلية (YYYY-MM-DD) عشان يتعرض بأي لغة بعدين
export function todayISO() {
  const d = new Date()
  const pad = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

const AR_MONTHS = {
  'يناير': 0, 'فبراير': 1, 'مارس': 2, 'أبريل': 3, 'مايو': 4, 'يونيو': 5,
  'يوليو': 6, 'أغسطس': 7, 'سبتمبر': 8, 'أكتوبر': 9, 'نوفمبر': 10, 'ديسمبر': 11,
}

// التواريخ القديمة اتسجلت كنص عربي زي «١٢ ديسمبر ٢٠٢٦» — نفكها عشان تتعرض بالإنجليزي
function parseArabicDate(value) {
  const western = String(value).replace(/[٠-٩]/g, (c) => '٠١٢٣٤٥٦٧٨٩'.indexOf(c))
  const m = western.match(/(\d{1,2})\s+(\S+)\s+(\d{4})/)
  if (!m || !(m[2] in AR_MONTHS)) return null
  return new Date(Number(m[3]), AR_MONTHS[m[2]], Number(m[1]))
}

// عرض تاريخ متسجل (ISO أو نص عربي قديم) حسب لغة الواجهة
export function formatStoredDate(value, lang) {
  if (!value) return ''
  let d = null
  if (/^\d{4}-\d{2}-\d{2}/.test(value)) d = new Date(`${value.slice(0, 10)}T12:00:00`)
  else d = parseArabicDate(value)
  if (!d || Number.isNaN(d.getTime())) return value
  return d.toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

// عرض تاريخ التوصيل المختار لو موجود في الطلب
export function deliveryText(order, lang = 'ar') {
  if (!order.deliveryDate) return ''
  const d = new Date(order.deliveryDate + 'T12:00:00').toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-EG', { weekday: 'long', day: 'numeric', month: 'long' })
  return `${lang === 'ar' ? '📅 التوصيل' : '📅 Delivery'}: ${d}${order.deliverySlot ? ` — ${displayValue(SLOT_EN, order.deliverySlot, lang)}` : ''}`
}
