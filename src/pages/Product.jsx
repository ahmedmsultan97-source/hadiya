import { useState } from 'react'
import { useOrders } from '../context/useOrders'
import { useCart } from '../context/useCart'
import { useRouter } from '../context/useRouter'
import { useUi } from '../context/useUi'
import ProductImage from '../components/ProductImage'

import { averageRating, starsText } from '../data/reviews'
import CardQr from '../components/CardQr'
import { encodeMessage } from '../data/cardMessage'

// مستويات التغليف للمنتج الواحد
import { WRAP_TIERS } from './product/constants'
import ReviewsSection from './product/ReviewsSection'
import RelatedSection from './product/RelatedSection'

export default function Product({ product }) {
  const { t, lang } = useUi()
  const { navigate } = useRouter()
  const { reviews } = useOrders()
  const { wishlist, toggleWishlist: onToggleWishlist, addToCart: onAddToCart } = useCart()
  const onBack = () => navigate('shop')
  const P = t.product
  const cur = t.shop.currency
  const pName = (x) => (lang === 'en' ? x.nameEn || x.name : x.name)
  const pDesc = (x) => (lang === 'en' ? x.descEn || x.desc : x.desc)
  const [qty, setQty] = useState(1)
  const [wrapTier, setWrapTier] = useState(WRAP_TIERS[0])
  const [cardText, setCardText] = useState('')
  const [added, setAdded] = useState(false)


  if (!product) return null

  const total = product.price * qty + wrapTier.price

  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <button type="button" onClick={onBack} className="font-bold text-rose-dark hover:underline">
        {P.back}
      </button>

      <div className="mt-6 grid gap-8 md:grid-cols-2">
        {/* صورة المنتج */}
        <div className="card overflow-hidden bg-base-100 shadow-md">
          <ProductImage src={product.image} emoji={product.emoji} alt={pName(product)} className="h-80 w-full md:h-full md:min-h-96" />
        </div>

        {/* التفاصيل */}
        <div>
          <span className="rounded-full bg-beige-dark px-3 py-1 text-sm font-semibold text-muted">
            {t.categories[product.category] || product.category}
          </span>
          <h1 className="mt-3 text-4xl font-black">{pName(product)}</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">{pDesc(product)}</p>
          {(reviews[product.id] || []).length > 0 && (
            <p className="mt-3 font-semibold">
              {starsText(averageRating(reviews[product.id]))}{' '}
              <span className="text-muted">
                {P.avgText(averageRating(reviews[product.id]).toFixed(1), (reviews[product.id] || []).length)}
              </span>
            </p>
          )}
          <p className="mt-5 text-3xl font-black text-rose-dark">{product.price} {cur}</p>

          {/* الكمية */}
          <div className="mt-6 flex items-center gap-4">
            <span className="font-bold">{P.qty}</span>
            <div className="flex items-center gap-3 rounded-full bg-white/80 px-3 py-1.5 ring-1 ring-beige-dark">
              <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} className="text-xl font-black text-rose-dark">−</button>
              <span className="min-w-6 text-center font-black">{qty}</span>
              <button type="button" onClick={() => setQty((q) => q + 1)} className="text-xl font-black text-rose-dark">+</button>
            </div>
          </div>

          {/* مستويات التغليف */}
          <div className="mt-6">
            <p className="mb-2 font-extrabold">{lang === 'ar' ? '🎁 مستوى التغليف' : '🎁 Wrapping level'}</p>
            <div className="flex flex-wrap gap-2">
              {WRAP_TIERS.map((tier) => (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setWrapTier(tier)}
                  className={`rounded-full px-4 py-2 font-bold ring-1 transition ${
                    wrapTier.id === tier.id
                      ? 'bg-rose-dark text-white ring-rose-dark'
                      : 'bg-white/80 text-ink ring-beige-dark hover:text-rose-dark'
                  }`}
                >
                  {lang === 'ar' ? tier.ar : tier.en}{tier.price ? ` (+${tier.price})` : ''}
                </button>
              ))}
            </div>
          </div>
          <textarea aria-label="cardText" name="cardText"
            value={cardText}
            onChange={(e) => setCardText(e.target.value)}
            placeholder={P.cardPh}
            rows={2}
            className="textarea textarea-bordered mt-4 w-full rounded-2xl text-base"
          />
          <CardQr text={cardText} lang={lang} />

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => {
                onAddToCart({
                  key: `product-${product.id}${wrapTier.id !== 'none' ? `-wrap-${wrapTier.id}` : ''}${cardText.trim() ? `-card-${encodeMessage(cardText.trim())}` : ''}`,
                  name: product.name + (wrapTier.id !== 'none' ? ` + تغليف ${wrapTier.ar.replace(/^[🎀✨👑] /u, '')}` : ''),
                  emoji: product.emoji,
                  price: product.price + wrapTier.price,
                  qty,
                  // رسالة الكارت لازم تسافر مع الطلب عشان الأدمن يطبع الـ QR بتاعها
                  ...(cardText.trim() ? { cardText: cardText.trim() } : {}),
                })
                setAdded(true)
              }}
              className="btn btn-primary btn-lg rounded-full"
            >
              {added ? P.added : P.addToCart}
            </button>
            <span className="text-xl font-black">{P.total}: {total} {cur}</span>
            <button
              type="button"
              onClick={() => onToggleWishlist(product)}
              className="rounded-full bg-white px-5 py-3 font-bold text-rose-dark ring-1 ring-rose-dark transition hover:bg-beige"
            >
              {wishlist.includes(product.id) ? P.inFav : P.addFav}
            </button>
          </div>
        </div>
      </div>

      <ReviewsSection product={product} />

      <RelatedSection product={product} />
    </main>
  )
}
