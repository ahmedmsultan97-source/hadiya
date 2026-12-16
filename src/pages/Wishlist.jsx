import ProductImage from '../components/ProductImage'
import { useCart } from '../context/useCart'
import { useShop } from '../context/useShop'
import { useRouter } from '../context/useRouter'
import { useUi } from '../context/useUi'

export default function Wishlist() {
  const { t, lang } = useUi()
  const { navigate } = useRouter()
  const { catalog: products } = useShop()
  const { wishlist, toggleWishlist: onToggleWishlist, addToCart: onAddToCart } = useCart()
  const onSelectProduct = (p) => navigate('product', p.id)
  const onGoShop = () => navigate('shop')
  const W = t.wishlist
  const cur = t.shop.currency
  const pName = (p) => (lang === 'en' ? p.nameEn || p.name : p.name)
  const pDesc = (p) => (lang === 'en' ? p.descEn || p.desc : p.desc)
  const items = products.filter((p) => wishlist.includes(p.id))

  if (items.length === 0) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-20 text-center">
        <p className="text-6xl">🤍</p>
        <h1 className="mt-4 text-3xl font-black">{W.emptyTitle}</h1>
        <p className="mt-2 text-muted">{W.emptySub}</p>
        <button
          type="button"
          onClick={onGoShop}
          className="mt-7 rounded-full bg-rose-dark px-8 py-3 font-bold text-white transition hover:bg-rose"
        >
          {W.shopBtn}
        </button>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-center text-4xl font-black">{W.title}</h1>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
        {items.map((product) => (
          <article key={product.id} className="card bg-base-100 p-6 shadow-md">
            <button type="button" onClick={() => onSelectProduct(product)} className="text-start">
              <ProductImage src={product.image} emoji={product.emoji} alt={pName(product)} className="h-48 w-full rounded-2xl" />
              <h3 className="mt-3 text-xl font-extrabold">{pName(product)}</h3>
            </button>
            <p className="mt-3 flex-1 leading-relaxed text-muted">{pDesc(product)}</p>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-beige-dark pt-4">
              <span className="whitespace-nowrap text-lg font-black text-rose-dark">{product.price} {cur}</span>
              <span className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => onToggleWishlist(product)}
                  className="whitespace-nowrap rounded-full bg-white px-3 py-2 text-sm font-bold text-rose-dark ring-1 ring-rose-dark transition hover:bg-beige sm:px-4 sm:text-base"
                >
                  {W.remove}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onAddToCart({
                      key: `product-${product.id}`,
                      name: product.name,
                      emoji: product.emoji,
                      price: product.price,
                      qty: 1,
                    })
                  }
                  className="whitespace-nowrap rounded-full bg-gold px-3 py-2 text-sm font-bold text-white transition hover:opacity-90 sm:px-5 sm:text-base"
                >
                  {W.addToCart}
                </button>
              </span>
            </div>
          </article>
        ))}
      </div>
    </main>
  )
}
