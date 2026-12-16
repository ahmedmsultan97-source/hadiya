import ProductImage from '../../components/ProductImage'

// صف منتجات أفقي قابل للسحب (الأكثر مبيعًا / وصل حديثًا)
export default function ProductRow({ title, items, pName, currency, onSelectProduct }) {
  if (items.length === 0) return null
  return (
    <section className="mt-10">
      <h2 className="text-2xl font-extrabold">{title}</h2>
      <div className="mt-5 flex gap-4 overflow-x-auto pb-3">
        {items.map((product) => (
          <button
            key={product.id}
            type="button"
            onClick={() => onSelectProduct(product)}
            data-no-done
            className="card w-44 shrink-0 bg-base-100 p-3 text-start shadow-md transition hover:-translate-y-1"
          >
            <ProductImage src={product.image} emoji={product.emoji} alt={pName(product)} className="h-28 w-full rounded-xl" />
            <h3 className="mt-2 line-clamp-2 font-extrabold leading-snug">{pName(product)}</h3>
            <p className="mt-1 font-black text-rose-dark">{product.price} {currency}</p>
          </button>
        ))}
      </div>
    </section>
  )
}

