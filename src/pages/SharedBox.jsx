import { useState } from 'react'
import { boxFromHash } from '../data/shareBox'
import { useCart } from '../context/useCart'
import { useRouter } from '../context/useRouter'
import { useUi } from '../context/useUi'
import { Navigate } from 'react-router-dom'

// صفحة بوكس جاي من رابط مشاركة — اللي يفتح الرابط يشوف البوكس ويقدر يضيفه للسلة
const LABELS = {
  ar: {
    title: '🎁 بوكس معمول مخصوص',
    sub: 'حد ركّب البوكس ده وبعتهولك — شوفه، ولو عجبك زرار «إضافة للسلة» تحت 👇',
    total: 'الإجمالي',
    addToCart: 'إضافة للسلة 🛒',
    added: 'تم ✓',
    buildOwn: 'ركّب بوكسك بنفسك 🎁',
    wrap: 'تغليف فاخر',
  },
  en: {
    title: '🎁 A box made just for you',
    sub: 'Someone built this box and shared it with you — take a look and add it to your cart if you like it.',
    total: 'Total',
    addToCart: 'Add to cart 🛒',
    added: 'Done ✓',
    buildOwn: 'Build your own box 🎁',
    wrap: 'Luxury wrapping',
  },
}

export default function SharedBox() {
  const { t, lang } = useUi()
  const { navigate } = useRouter()
  const { addToCart: onAddToCart } = useCart()
  const onStartBuilder = () => navigate('builder')
  const [box] = useState(() => boxFromHash())
  const [added, setAdded] = useState(false)
  if (!box) return <Navigate to="/" replace />
  const L = LABELS[lang] || LABELS.ar
  const cur = t.shop.currency

  return (
    <main className="mx-auto max-w-2xl px-4 py-14">
      <section className="card bg-base-100 p-6 text-center shadow-md md:p-8">
        <p className="text-6xl">{box.emoji || '🎁'}</p>
        <h1 className="mt-3 text-3xl font-black">{L.title}</h1>
        <p className="mt-2 text-muted">{L.sub}</p>
        <h2 className="mt-5 text-2xl font-extrabold">{box.name}</h2>

        <ul className="mt-5 space-y-2 text-start">
          {box.items.map((item, i) => (
            <li key={i} className="flex items-center justify-between gap-2 border-b border-beige-dark pb-2">
              <span>• {item.name}</span>
              <span className="font-semibold">{item.price} {cur}</span>
            </li>
          ))}
          {box.wrapPrice > 0 && (
            <li className="flex items-center justify-between gap-2 border-b border-beige-dark pb-2">
              <span>• {L.wrap}</span>
              <span className="font-semibold">{box.wrapPrice} {cur}</span>
            </li>
          )}
        </ul>

        {box.cardText && <p className="mt-4 rounded-2xl bg-beige p-4 text-muted">💌 «{box.cardText}»</p>}

        <p className="mt-6 text-2xl font-black text-rose-dark">{L.total}: {box.total} {cur}</p>

        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              onAddToCart({
                key: `shared-${box.name}-${box.total}`,
                name: `${box.name} (مخصص)`,
                emoji: box.emoji || '🎁',
                price: box.total,
                qty: 1,
              })
              setAdded(true)
            }}
            className="btn btn-primary btn-lg rounded-full"
          >
            {added ? L.added : L.addToCart}
          </button>
          <button type="button" onClick={onStartBuilder} className="btn btn-outline btn-lg rounded-full">
            {L.buildOwn}
          </button>
        </div>
      </section>
    </main>
  )
}
