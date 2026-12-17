import { useEffect, useState } from 'react'
import QRCode from 'qrcode'
import { messageLink } from '../data/cardMessage'

// معاينة الـ QR اللي هيتطبع على الكارت — المستلم يمسحه فيشوف الرسالة
export default function CardQr({ text, lang }) {
  const [src, setSrc] = useState('')

  useEffect(() => {
    if (!text.trim()) return
    QRCode.toDataURL(messageLink(text.trim()), { width: 220, margin: 1, color: { dark: '#3a2e2a', light: '#ffffff' } })
      .then(setSrc)
      .catch(() => setSrc(''))
  }, [text])

  if (!text.trim() || !src) return null

  return (
    <div className="mt-4 flex items-center gap-4 rounded-2xl bg-beige p-4 ring-1 ring-beige-dark">
      <img src={src} alt="QR" width={96} height={96} className="h-24 w-24 rounded-xl bg-white p-1" />
      <p className="font-semibold leading-relaxed">
        {lang === 'ar'
          ? '📱 الـ QR ده هيتطبع على الكارت — اللي هيستلم الهدية يمسحه بموبايله فيشوف رسالتك على طول.'
          : '📱 This QR will be printed on the card — the recipient scans it to see your message.'}
      </p>
    </div>
  )
}
