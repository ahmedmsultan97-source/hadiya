import { useEffect, useState } from 'react'
import ProductImage from './ProductImage'

// عرض اليوم — منتج مختلف كل يوم بخصم 25% وعدّاد لآخر اليوم
export default function DealOfDay({ products, onAddToCart, t, lang, discountPct = 25 }) {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(timer)
  }, [])
  if (!products?.length) return null

  // نفس المنتج طول اليوم لكل العملاء — بيتغير مع التاريخ
  const dayNumber = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000)
  const product = products[dayNumber % products.length]
  const dealPrice = Math.round(product.price * (1 - discountPct / 100))
  const midnight = new Date(now)
  midnight.setHours(24, 0, 0, 0)
  const diff = Math.max(0, midnight - now)
  const hh = String(Math.floor(diff / 3600000)).padStart(2, '0')
  const mm = String(Math.floor((diff % 3600000) / 60000)).padStart(2, '0')
  const ss = String(Math.floor((diff % 60000) / 1000)).padStart(2, '0')
  const name = lang === 'ar' ? product.name : product.nameEn || product.name
  const L = lang === 'ar'
    ? { title: '🔥 عرض اليوم', off: `خصم ${discountPct}%`, ends: 'العرض يخلص بعد', add: 'إضافة للسلة بسعر العرض' }
    : { title: '🔥 Deal of the Day', off: `${discountPct}% off`, ends: 'Offer ends in', add: 'Add to cart at deal price' }

  return (
    <section className="mx-auto max-w-6xl px-4 py-14">
      <div className="overflow-hidden rounded-3xl bg-linear-to-l from-rose-dark to-[#8E4A5B] text-white shadow-lg md:flex">
        <div className="relative md:w-2/5">
          <ProductImage src={product.image} emoji={product.emoji} alt={name} className="h-64 w-full object-cover md:h-full" />
          <span className="absolute start-4 top-4 rounded-full bg-gold px-3 py-1 text-sm font-black text-white">{L.off}</span>
        </div>
        <div className="flex flex-1 flex-col justify-center p-8">
          <h2 className="text-3xl font-black">{L.title}</h2>
          <p className="mt-2 text-2xl font-bold">{name}</p>
          <p className="mt-3 flex items-baseline gap-3">
            <span className="text-4xl font-black">{dealPrice} {t.shop.currency}</span>
            <span className="text-lg line-through opacity-70">{product.price} {t.shop.currency}</span>
          </p>
          <p className="mt-4 font-bold">
            ⏰ {L.ends}: <span dir="ltr" className="tabular-nums">{hh}:{mm}:{ss}</span>
          </p>
          <button
            type="button"
            onClick={() => onAddToCart({ key: `deal-${product.id}-${now.toISOString().slice(0, 10)}`, name: `${product.name} (عرض اليوم)`, emoji: product.emoji, price: dealPrice, qty: 1 })}
            className="mt-6 self-start rounded-full bg-white px-7 py-3 font-black text-rose-dark transition hover:bg-beige"
          >
            {L.add} 🛒
          </button>
        </div>
      </div>
    </section>
  )
}
