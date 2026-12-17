import { useEffect, useMemo, useState } from 'react'
import { useCart } from '../context/useCart'
import { useShop } from '../context/useShop'
import { useRouter } from '../context/useRouter'
import { useUi } from '../context/useUi'
import ProductImage from '../components/ProductImage'
import { categories } from '../data/products'

import { LABELS, SEASONS, BUDGETS } from './shop/constants'
import ProductRow from './shop/ProductRow'
import ProductCard from './shop/ProductCard'
import SkeletonGrid from './shop/SkeletonGrid'
import BackToTop from './shop/BackToTop'

export default function Shop() {
  const { t, lang } = useUi()
  const { navigate } = useRouter()
  const { catalog: products } = useShop()
  const { addToCart: onAddToCart } = useCart()
    const onSelectProduct = (p) => navigate('product', p.id)
  const s = t.shop
  const pName = (p) => (lang === 'en' ? p.nameEn || p.name : p.name)
  const [category, setCategory] = useState('الكل')
  const [addedIds, setAddedIds] = useState([])
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('default')
  const [budget, setBudget] = useState('all')
  const [season, setSeason] = useState('ramadan')
  // كروت هيكلية لحظة تغيير الفلتر — الحالة مشتقة من مفتاح الفلتر الحالي
  const filterKey = `${category}|${budget}|${season}`
  const [loadedKey, setLoadedKey] = useState(null)
  const loading = loadedKey !== filterKey
  useEffect(() => {
    const id = setTimeout(() => setLoadedKey(filterKey), 450)
    return () => clearTimeout(id)
  }, [filterKey])
  const [showTop, setShowTop] = useState(false)
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 300)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const filtered = useMemo(() => {
    let list = category === 'الكل' ? [...products] : products.filter((p) => p.category === category)
    const q = query.trim()
    if (q) {
      list = list.filter((p) => p.name.includes(q) || p.desc.includes(q) || p.category.includes(q) || (p.nameEn || '').toLowerCase().includes(q.toLowerCase()) || (p.descEn || '').toLowerCase().includes(q.toLowerCase()))
    }
    const range = BUDGETS.find((b) => b.id === budget)
    if (range && range.id !== 'all') {
      list = list.filter((p) => p.price >= range.min && p.price < range.max)
    }
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') list.sort((a, b) => b.price - a.price)
    if (sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name, 'ar'))
    return list
  }, [products, category, query, sort, budget])

  const addToCart = (product) => {
    onAddToCart({
      key: `product-${product.id}`,
      name: product.name,
      emoji: product.emoji,
      price: product.price,
      qty: 1,
    })
    setAddedIds((prev) => (prev.includes(product.id) ? prev : [...prev, product.id]))
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-center text-4xl font-black">{s.title}</h1>
      <p className="mt-3 text-center text-muted">{s.sub}</p>

      <ProductRow title={LABELS[lang].best} items={products.filter((p) => p.bestSeller)} pName={pName} currency={s.currency} onSelectProduct={onSelectProduct} />
      <ProductRow title={LABELS[lang].fresh} items={products.filter((p) => p.isNew)} pName={pName} currency={s.currency} onSelectProduct={onSelectProduct} />

      {/* المجموعات الموسمية */}
      <section className="mt-12 card bg-base-100 p-6 shadow-md">
        <h2 className="text-center text-2xl font-extrabold">{lang === 'ar' ? '🗓️ مجموعات موسمية' : '🗓️ Seasonal Collections'}</h2>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {SEASONS.map((x) => (
            <button
              key={x.id}
              type="button"
              onClick={() => setSeason(x.id)}
              data-no-done
              className={`rounded-full px-6 py-2.5 font-bold ring-1 transition ${season === x.id ? 'bg-rose-dark text-white ring-rose-dark' : 'bg-beige text-ink ring-beige-dark hover:text-rose-dark'}`}
            >
              {lang === 'ar' ? x.ar : x.en}
            </button>
          ))}
        </div>
        <p className="mt-3 text-center text-muted">{lang === 'ar' ? SEASONS.find((x) => x.id === season).hintAr : SEASONS.find((x) => x.id === season).hintEn}</p>
        <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {products.filter((p) => p.season === season).map((product) => (
            <button
              key={product.id}
              type="button"
              onClick={() => onSelectProduct(product)}
              data-no-done
              className="card bg-beige p-3 text-start ring-1 ring-beige-dark transition hover:-translate-y-1"
            >
              <ProductImage src={product.image} emoji={product.emoji} alt={pName(product)} className="h-24 w-full rounded-xl" />
              <h3 className="mt-2 line-clamp-2 font-extrabold leading-snug">{pName(product)}</h3>
              <p className="mt-1 font-black text-rose-dark">{product.price} {s.currency}</p>
            </button>
          ))}
        </div>
      </section>

      {/* التصنيفات */}
      <div className="mt-8 flex flex-wrap justify-center gap-2">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCategory(c)}
            data-no-done
            className={`rounded-full px-5 py-2.5 font-bold ring-1 transition ${
              category === c
                ? 'bg-rose-dark text-white ring-rose-dark'
                : 'bg-white/80 text-ink ring-beige-dark hover:text-rose-dark'
            }`}
          >
            {t.categories[c] || c}
          </button>
        ))}
      </div>

      {/* تسوق حسب الميزانية */}
      <div className="mt-10">
        <h2 className="text-center text-2xl font-extrabold">{LABELS[lang].budget}</h2>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {BUDGETS.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setBudget(b.id)}
              data-no-done
              className={`rounded-full px-5 py-2.5 font-bold ring-1 transition ${
                budget === b.id
                  ? 'bg-gold text-white ring-gold'
                  : 'bg-white/80 text-ink ring-beige-dark hover:text-rose-dark'
              }`}
            >
              {lang === 'ar' ? b.ar : b.en}
            </button>
          ))}
        </div>
      </div>

      {/* بحث وفلترة وترتيب */}
      <div className="mx-auto mt-8 flex max-w-3xl flex-wrap items-center justify-center gap-3">
        <input aria-label="query" name="query"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={s.searchPh}
          className="input input-bordered w-full min-w-0 flex-1 rounded-full sm:min-w-56"
        />
        <select aria-label="sort" name="sort"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="select select-bordered rounded-full"
        >
          <option value="default">{s.sortDefault}</option>
          <option value="price-asc">{s.sortPriceAsc}</option>
          <option value="price-desc">{s.sortPriceDesc}</option>
          <option value="name">{s.sortName}</option>
        </select>
      </div>

      <p className="mt-6 text-center text-sm text-muted">{s.count(filtered.length)}</p>

      {/* المنتجات */}
      {loading ? (
        <SkeletonGrid />
      ) : (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} added={addedIds.includes(product.id)} onAdd={addToCart} />
          ))}
        </div>
      )}
      {filtered.length === 0 && !loading && (
        <p className="mt-10 text-center text-muted">{s.noResults}</p>
      )}

      <BackToTop show={showTop} />
    </main>
  )
}
