import { useUi } from '../../context/useUi'
import { useShop } from '../../context/useShop'
import { useCart } from '../../context/useCart'
import ProductImage from '../../components/ProductImage'
import Reveal from '../../components/Reveal'

export default function ReadyBoxesSection() {
  const { t, lang } = useUi()
  const { boxes } = useShop()
  const { addToCart: onAddToCart } = useCart()
  const h = t.home
  const currency = t.shop.currency
  return (
    <>
      <Reveal>
<section id="boxes" className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-center text-3xl font-extrabold">{h.boxesTitle}</h2>
        <p className="mt-2 text-center text-muted">{h.boxesSub}</p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {boxes.map((box) => (
            <article key={box.id} className="card bg-base-100 p-6 shadow-md">
              <ProductImage src={box.image} emoji={box.emoji} alt={lang === 'en' ? box.nameEn : box.name} className="h-48 w-full rounded-2xl" />
              <h3 className="mt-3 text-xl font-extrabold">{lang === 'en' ? box.nameEn : box.name}</h3>
              <span className="mt-2 w-fit rounded-full bg-beige-dark px-3 py-1 text-sm font-semibold text-muted">
                {t.categories[box.occasion] || box.occasion}
              </span>
              <ul className="mt-4 flex-1 space-y-2 text-muted">
                {box.items.map((item) => (
                  <li key={item.name} className="flex items-center justify-between gap-2">
                    <span>• {lang === 'en' ? item.nameEn || item.name : item.name}</span>
                    <span className="whitespace-nowrap font-semibold text-ink">{item.price} {currency}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-beige-dark pt-4">
                <span className="whitespace-nowrap text-lg font-black text-rose-dark">{box.total} {currency}</span>
                <button
                  type="button"
                  onClick={() =>
                    onAddToCart({
                      key: `box-${box.id}`,
                      name: box.name,
                      emoji: box.emoji,
                      price: box.total,
                      qty: 1,
                    })
                  }
                  className="whitespace-nowrap rounded-full bg-gold px-3 py-2 text-sm font-bold text-white transition hover:opacity-90 sm:px-5 sm:text-base"
                >
                  {h.addToCart}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      </Reveal>
    </>
  )
}
