import { useCart } from '../../context/useCart'
import { useOrders } from '../../context/useOrders'
import { useRouter } from '../../context/useRouter'
import { useUi } from '../../context/useUi'
import ProductImage from '../../components/ProductImage'
import { averageRating, starsText } from '../../data/reviews'
import { LABELS } from './constants'

// كارت منتج واحد في شبكة المتجر
export default function ProductCard({ product, added, onAdd }) {
  const { t, lang } = useUi()
  const s = t.shop
  const { navigate } = useRouter()
  const { wishlist, toggleWishlist } = useCart()
  const { reviews } = useOrders()
  const pName = (p) => (lang === 'en' ? p.nameEn || p.name : p.name)
  const pDesc = (p) => (lang === 'en' ? p.descEn || p.desc : p.desc)
  const onSelectProduct = () => navigate('product', product.id)
  const productReviews = reviews[product.id] || []
  return (
    <article className="card bg-base-100 p-6 shadow-md transition hover:-translate-y-1">
      <button type="button" data-no-done onClick={onSelectProduct} className="text-start">
        <ProductImage src={product.image} emoji={product.emoji} alt={pName(product)} className="h-48 w-full rounded-2xl" />
        <h3 className="mt-3 text-xl font-extrabold transition hover:text-rose-dark">{pName(product)}</h3>
      </button>
      <span className="mt-2 flex flex-wrap gap-2">
        <span className="w-fit rounded-full bg-beige-dark px-3 py-1 text-sm font-semibold text-muted">
          {t.categories[product.category] || product.category}
        </span>
        {product.bestSeller && (
          <span className="w-fit rounded-full bg-rose-dark px-3 py-1 text-sm font-bold text-white">🔥 {LABELS[lang].bestBadge}</span>
        )}
        {product.isNew && (
          <span className="w-fit rounded-full bg-gold px-3 py-1 text-sm font-bold text-white">✨ {LABELS[lang].newBadge}</span>
        )}
      </span>
      {productReviews.length > 0 && (
        <p className="mt-2 text-sm font-semibold">
          {starsText(averageRating(productReviews))}{' '}
          <span className="text-muted">{s.reviews(productReviews.length)}</span>
        </p>
      )}
      <p className="mt-3 flex-1 leading-relaxed text-muted">{pDesc(product)}</p>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-beige-dark pt-4">
        <span className="whitespace-nowrap text-lg font-black text-rose-dark">{product.price} {s.currency}</span>
        <span className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => toggleWishlist(product)}
            aria-label="إضافة للمفضلة"
            className="rounded-full bg-white px-2.5 py-2 text-base ring-1 ring-beige-dark transition hover:ring-rose"
          >
            {wishlist.includes(product.id) ? '❤️' : '🤍'}
          </button>
          <button
            type="button"
            onClick={onSelectProduct}
            data-no-done
            className="whitespace-nowrap rounded-full bg-white px-3 py-2 text-sm font-bold text-rose-dark ring-1 ring-rose-dark transition hover:bg-beige sm:px-4 sm:text-base"
          >
            {s.details}
          </button>
          <button
            type="button"
            onClick={() => onAdd(product)}
            className="whitespace-nowrap rounded-full bg-gold px-3 py-2 text-sm font-bold text-white transition hover:opacity-90 sm:px-5 sm:text-base"
          >
            {added ? s.added : s.addToCart}
          </button>
        </span>
      </div>
    </article>
  )
}
