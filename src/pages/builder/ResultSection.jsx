import { useState } from 'react'
import { useCart } from '../../context/useCart'
import { useUi } from '../../context/useUi'
import { shareLink } from '../../data/shareBox'
import WhatsAppIcon from '../../components/WhatsAppIcon'
import { encodeMessage } from '../../data/cardMessage'
import { WRAP_LABELS, recipients, interestsList, wraps } from './labels'

// نتيجة بنّاء الهدايا: البوكس المقترح مع إمكانية حذف قطع والمشاركة والإضافة للسلة
export default function ResultSection({ result, wrap, cardText, recipient, occasion, interests, visibleItems, total, setRemoved, added, setAdded }) {
  const { t, lang } = useUi()
  const B = t.builder
  const cur = t.shop.currency
  const { addToCart: onAddToCart } = useCart()
  const [copied, setCopied] = useState(false)
  return (
<section className="mt-10 card bg-base-100 p-6 shadow-md md:p-8">
          <p className="text-4xl">{result.emoji}</p>
          <h2 className="mt-2 text-2xl font-black">{lang === 'en' ? result.nameEn : result.name}</h2>
          <p className="mt-1 text-muted">
            {B.forWho(B.recipients[recipients.indexOf(recipient)])} • {t.categories[occasion] || occasion}
            {interests.length > 0 && <> • {B.loves(interests.map((x) => B.interests[interestsList.indexOf(x)]).join(lang === 'ar' ? '، ' : ', '))}</>}
          </p>
          <ul className="mt-5 space-y-2">
            {visibleItems.map((item) => (
              <li key={item.name} className="flex items-center justify-between gap-2 border-b border-beige-dark pb-2">
                <span>• {lang === 'en' ? item.nameEn || item.name : item.name}</span>
                <span className="flex items-center gap-3">
                  <span className="font-semibold">{item.price} {cur}</span>
                  <button type="button" data-no-done onClick={() => setRemoved((prev) => [...prev, item.name])} className="text-sm font-bold text-rose-dark hover:underline">
                    {B.remove}
                  </button>
                </span>
              </li>
            ))}
          </ul>
          {wrap.price > 0 && (
            <p className="mt-3 flex justify-between"><span>• {lang === 'ar' ? `تغليف ${wrap.label}` : `${WRAP_LABELS.en[wraps.indexOf(wrap)]} wrap`}</span><span className="font-semibold">{wrap.price} {cur}</span></p>
          )}
          {cardText && <p className="mt-4 rounded-2xl bg-beige p-4 text-muted">💌 «{cardText}»</p>}

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              data-no-done
              onClick={async () => {
                const link = shareLink({
                  name: result.name,
                  emoji: result.emoji,
                  items: visibleItems.map((item) => ({ name: item.name, price: item.price })),
                  wrapPrice: wrap.price,
                  cardText,
                  total,
                })
                try {
                  await navigator.clipboard.writeText(link)
                  setCopied(true)
                } catch {
                  window.prompt(lang === 'ar' ? 'انسخ رابط البوكس:' : 'Copy the box link:', link)
                }
              }}
              className="btn btn-outline rounded-full"
            >
              {copied ? (lang === 'ar' ? 'اتنسخ الرابط ✓' : 'Link copied ✓') : (lang === 'ar' ? '🔗 شارك البوكس برابط' : '🔗 Share this box')}
            </button>
            <a
              href={`https://wa.me/?text=${encodeURIComponent((lang === 'ar' ? 'شوف البوكس اللي ركّبته على هديّة 🎁 ' : 'Check the box I built on Hadiya 🎁 ') + shareLink({ name: result.name, emoji: result.emoji, items: visibleItems.map((item) => ({ name: item.name, price: item.price })), wrapPrice: wrap.price, cardText, total }))}`}
              target="_blank"
              rel="noreferrer"
              className="btn rounded-full bg-[#25D366] font-bold text-white hover:opacity-90"
            >
              <WhatsAppIcon className="h-5 w-5" />
              {lang === 'ar' ? 'ابعت واتساب' : 'Send via WhatsApp'}
            </a>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-beige-dark pt-5">
            <span className="text-2xl font-black text-rose-dark">{B.total}: {total} {cur}</span>
            <button
              type="button"
              data-no-done
              onClick={() => {
                onAddToCart({
                  key: `custom-${result.name}-${total}${cardText.trim() ? `-card-${encodeMessage(cardText.trim())}` : ''}`,
                  name: `${result.name} (مخصص)`,
                  emoji: result.emoji,
                  price: total,
                  qty: 1,
                  // رسالة الكارت لازم تسافر مع الطلب عشان الأدمن يطبع الـ QR بتاعها
                  ...(cardText.trim() ? { cardText: cardText.trim() } : {}),
                })
                setAdded(true)
              }}
              className="rounded-full bg-gold px-8 py-3 font-bold text-white transition hover:opacity-90"
            >
              {added ? B.added : B.addToCart}
            </button>
          </div>
        </section>
  )
}
