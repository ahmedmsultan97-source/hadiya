// بيانات التواصل — رقم واتساب المتجر الحقيقي (بكود الدولة ومن غير +)
export const WHATSAPP_NUMBER = '201550317272'

export function whatsappLink(text) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`
}

// تحويل رقم موبايل العميل لصيغة واتساب الدولية (مصر: 01xxxxxxxxx ← 201xxxxxxxxx)
export function normalizePhone(phone) {
  let digits = String(phone || '').replace(/\D/g, '')
  if (digits.startsWith('00')) digits = digits.slice(2)
  if (digits.startsWith('0')) digits = '20' + digits.slice(1)
  if (digits.length === 10 && digits.startsWith('1')) digits = '20' + digits
  return digits
}

// رابط واتساب لرقم العميل نفسه — لإشعارات مراحل الطلب من لوحة التحكم
export function customerWhatsappLink(phone, text) {
  return `https://wa.me/${normalizePhone(phone)}?text=${encodeURIComponent(text)}`
}

// نص إشعار واتساب حسب مرحلة الطلب
export function orderStatusMessage(order) {
  const first = (order.name || '').split(' ')[0]
  const lines = {
    'جديد — بيتم تجهيزه': `أهلًا ${first} 🎁\nطلبك رقم #${order.number} من «هديّة» وصلنا وبيتم تجهيزه دلوقتي.${order.deliveryDate ? `\nميعاد التوصيل: ${order.deliveryDate}${order.deliverySlot ? ` — ${order.deliverySlot}` : ''}` : ''}\nشكرًا لثقتك فينا 💐`,
    'تم الشحن': `أهلًا ${first} 🚚\nطلبك رقم #${order.number} من «هديّة» اتشحن وفي الطريق إليك.${order.deliveryDate ? `\nالتوصيل: ${order.deliveryDate}${order.deliverySlot ? ` — ${order.deliverySlot}` : ''}` : ''}\nخلي موبايلك قريب منك 📱`,
    'تم التوصيل': `أهلًا ${first} 🎉\nطلبك رقم #${order.number} من «هديّة» اتسلّم بنجاح.\nنتمنى الهدية تعجب صاحبها! لو حابب تشاركنا رأيك أو صورة البوكس هنكون سعداء 💐`,
    'ملغي': `أهلًا ${first}،\nبنأسف، طلبك رقم #${order.number} من «هديّة» اتلغى. لو ده مش بطلبك أو حابب تطلب من جديد كلمنا هنا وهنساعدك على طول.`,
  }
  return lines[order.status] || `أهلًا ${first} 🎁\nتحديث على طلبك رقم #${order.number} من «هديّة»: ${order.status}`
}
