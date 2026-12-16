import { useEffect, useState } from 'react'
import { useShop } from '../context/useShop'
import { useRouter } from '../context/useRouter'
import { useUi } from '../context/useUi'

// شريط عروض أعلى الموقع — رسائل بتلف تلقائيًا، ويتقفل ويتحفظ اختيار القفل
// الرسائل بتتبني من إعدادات الداشبورد: حد التوصيل المجاني، وكود الخصم لو لسه موجود
function buildMessages(lang, freeThreshold, couponsList) {
  const welcome = couponsList.find((c) => c.code === 'HADIYA10')
  if (lang === 'en') {
    return [
      `🚚 Free delivery on orders of ${freeThreshold} EGP or more`,
      ...(welcome ? [`🎉 ${welcome.labelEn || welcome.label} with code HADIYA10`] : []),
      '💌 A card with your message and elegant wrapping with every box',
    ]
  }
  return [
    `🚚 توصيل مجاني للطلبات من ${freeThreshold} ج فأكتر`,
    ...(welcome ? [`🎉 ${welcome.label} بكود HADIYA10`] : []),
    '💌 كارت برسالتك وتغليف أنيق مع كل بوكس',
  ]
}

export default function PromoBar() {
  const { lang } = useUi()
  const { navigate: onNavigate } = useRouter()
  const { settings, couponsList } = useShop()
  const customMessage = lang === 'ar' ? settings.promoAr : settings.promoEn
  const freeThreshold = settings.freeThreshold
  const [index, setIndex] = useState(0)
  const [dismissed, setDismissed] = useState(() => {
    try {
      return localStorage.getItem('hadiya-promo-dismissed') === '1'
    } catch {
      return false
    }
  })

  const base = buildMessages(lang, freeThreshold, couponsList)
  const messages = customMessage ? [customMessage, ...base] : base

  useEffect(() => {
    if (dismissed) return
    const timer = setInterval(() => setIndex((i) => (i + 1) % messages.length), 4000)
    return () => clearInterval(timer)
  }, [dismissed, messages.length])

  if (dismissed) return null

  const close = () => {
    setDismissed(true)
    try {
      localStorage.setItem('hadiya-promo-dismissed', '1')
    } catch {
      // تجاهل — الشريط هيظهر تاني مع الريلود بس
    }
  }

  return (
    <div className="relative bg-rose-dark px-10 py-2.5 text-center text-sm font-bold text-white">
      <button
        type="button"
        onClick={() => onNavigate && onNavigate('shop')}
        className="transition hover:opacity-90"
      >
        {messages[index % messages.length]}
      </button>
      <button
        type="button"
        onClick={close}
        aria-label={lang === 'ar' ? 'اقفل الشريط' : 'Close'}
        className="absolute end-3 top-1/2 -translate-y-1/2 rounded-full px-2 py-0.5 text-base leading-none transition hover:bg-white/20"
      >
        ✕
      </button>
    </div>
  )
}
