// ثوابت إتمام الشراء: نصوص التوصيل والدفع والإضافات السريعة
// نصوص اختيار تاريخ التوصيل
export const DELIVERY_LABELS = {
  ar: {
    title: '📅 ميعاد التوصيل',
    hint: 'اطلب دلوقتي واختار يوم المناسبة — هنوصّل الهدية في اليوم اللي تختاره.',
    date: 'يوم التوصيل',
    slot: 'الوقت المناسب',
    slots: ['صباحًا (10ص – 2م)', 'بعد الظهر (2م – 6م)', 'مساءً (6م – 10م)'],
    arrives: (d) => `هيوصلك يوم ${d} 🎁`,
  },
  en: {
    title: '📅 Delivery date',
    hint: 'Order now and pick the occasion day — we will deliver on the day you choose.',
    date: 'Delivery day',
    slot: 'Preferred time',
    slots: ['Morning (10am – 2pm)', 'Afternoon (2pm – 6pm)', 'Evening (6pm – 10pm)'],
    arrives: (d) => `Arriving on ${d} 🎁`,
  },
}

export const SLOT_VALUES = ['صباحًا (10ص – 2م)', 'بعد الظهر (2م – 6م)', 'مساءً (6م – 10م)']

// نصوص الإهداء المجهول
export const ANON_LABELS = {
  ar: {
    title: '🕵️ إهداء مجهول',
    hint: 'الهدية توصل من غير اسمك — لا على الكارت ولا على الفاتورة، والمفاجأة تكمل.',
    recipientName: 'اسم اللي هيستلم الهدية',
    recipientPhone: 'رقم موبايل المستلم',
    note: 'هنوصّلها له مباشرة واسمك مش هيظهر خالص 🤫',
  },
  en: {
    title: '🕵️ Anonymous gifting',
    hint: 'The gift arrives without your name — not on the card, not on the invoice.',
    recipientName: "Recipient's name",
    recipientPhone: "Recipient's mobile number",
    note: 'We deliver straight to them and your name never shows 🤫',
  },
}

// طرق الدفع — الربط الحقيقي مع Paymob/فوري محتاج حساب تاجر وخادم،
// ودي الواجهة الجاهزة للربط: اختيار الطريقة وحفظ حالتها مع الطلب
export const PAYMENT_METHODS = [
  { id: 'cod', value: 'عند الاستلام', ar: '💵 الدفع عند الاستلام', en: '💵 Cash on delivery' },
  { id: 'card', value: 'بطاقة بنكية (Paymob)', ar: '💳 بطاقة بنكية — Paymob', en: '💳 Bank card — Paymob' },
  { id: 'fawry', value: 'فوري', ar: '🏪 فوري — ادفع من أي منفذ', en: '🏪 Fawry — pay at any outlet' },
  { id: 'wallet', value: 'محفظة موبايل', ar: '📱 محفظة موبايل (فودافون كاش وغيرها)', en: '📱 Mobile wallet (Vodafone Cash etc.)' },
]
export const PAY_LABELS = {
  ar: {
    cardNote: 'هتتحول لصفحة دفع آمنة من Paymob تكمل فيها بيانات البطاقة. (تجريبي دلوقتي — الربط الحقيقي بعد فتح حساب تاجر)',
    fawryNote: 'هنولّد لك كود مرجعي تدفع بيه في أي منفذ فوري خلال 48 ساعة، والطلب يفضل «بانتظار الدفع» لحد ما يوصلنا التأكيد.',
    walletPh: 'رقم المحفظة (مثال: 010xxxxxxxx)',
    walletNote: 'هيوصلك طلب تأكيد على موبايلك من المحفظة. (تجريبي دلوقتي)',
    fawryCode: 'كود الدفع في فوري',
    paidDemo: 'اتدفع (تجريبي) ✓',
    pendingFawry: 'بانتظار دفع فوري ⏳',
  },
  en: {
    cardNote: 'You will be redirected to a secure Paymob page to enter card details. (Demo for now — live after opening a merchant account)',
    fawryNote: 'We generate a reference code to pay at any Fawry outlet within 48 hours; the order stays pending until payment confirms.',
    walletPh: 'Wallet number (e.g. 010xxxxxxxx)',
    walletNote: 'You will get a confirmation request on your phone. (Demo for now)',
    fawryCode: 'Fawry payment code',
    paidDemo: 'Paid (demo) ✓',
    pendingFawry: 'Awaiting Fawry payment ⏳',
  },
}

// إضافات سريعة رخيصة تتزود بضغطة عند إتمام الشراء
export const ADDON_IDS = [5, 20, 14, 16, 7, 11]
export const ADDON_LABELS = {
  ar: { title: 'إضافة لمسة أخيرة؟ ✨', add: 'إضافة +', added: 'تم ✓' },
  en: { title: 'Add a finishing touch? ✨', add: 'Add +', added: 'Done ✓' },
}

// تاريخ بصيغة yyyy-mm-dd بعد عدد أيام من النهارده
export function dateAfter(days) {
  const d = new Date()
  d.setDate(d.getDate() + days)
  return d.toISOString().slice(0, 10)
}

