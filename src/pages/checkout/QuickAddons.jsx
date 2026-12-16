import { useCart } from '../../context/useCart'
import { useShop } from '../../context/useShop'
import { useUi } from '../../context/useUi'
import ProductImage from '../../components/ProductImage'
import { ADDON_IDS, ADDON_LABELS } from './constants'

// إضافات سريعة قبل تأكيد الطلب
export default function QuickAddons() {
  const { t, lang } = useUi()
  const cur = t.shop.currency
  const { catalog: products } = useShop()
  const { cartItems, addToCart: onAddToCart } = useCart()
  return (
    <>
<div className="mt-6 border-t border-beige-dark pt-5">
            <h3 className="font-extrabold">{ADDON_LABELS[lang].title}</h3>
            <div className="mt-3 space-y-2">
              {products
                .filter((p) => ADDON_IDS.includes(p.id))
                .slice(0, 4)
                .map((p) => {
                  const inCart = cartItems.some((item) => item.key === `product-${p.id}`)
                  return (
                    <div key={p.id} className="flex items-center gap-3 rounded-2xl bg-beige p-2.5 ring-1 ring-beige-dark">
                      <ProductImage src={p.image} emoji={p.emoji} alt={lang === 'en' ? p.nameEn || p.name : p.name} className="h-11 w-11 shrink-0 rounded-xl" />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-bold">{lang === 'en' ? p.nameEn || p.name : p.name}</span>
                        <span className="text-sm font-black text-rose-dark">{p.price} {cur}</span>
                      </span>
                      <button
                        type="button"
                        disabled={inCart}
                        onClick={() => onAddToCart({ key: `product-${p.id}`, name: p.name, emoji: p.emoji, price: p.price, qty: 1 })}
                        className="shrink-0 rounded-full bg-gold px-4 py-1.5 font-bold text-white transition hover:opacity-90 disabled:bg-beige-dark disabled:text-muted"
                      >
                        {inCart ? ADDON_LABELS[lang].added : ADDON_LABELS[lang].add}
                      </button>
                    </div>
                  )
                })}
            </div>
          </div>
    </>
  )
}
