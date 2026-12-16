import { useRouter } from '../../context/useRouter'
import { useShop } from '../../context/useShop'
import { useUi } from '../../context/useUi'
import ProductImage from '../../components/ProductImage'

// منتجات شبه المنتج الحالي من نفس التصنيف
export default function RelatedSection({ product }) {
  const { t, lang } = useUi()
  const P = t.product
  const cur = t.shop.currency
  const { catalog: products } = useShop()
  const { navigate } = useRouter()
  const onSelectProduct = (p) => navigate('product', p.id)
  const pName = (p) => (lang === 'en' ? p.nameEn || p.name : p.name)
  const related = products.filter((p) => p.category === product.category && p.id !== product.id)
  return (
    <>
{related.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-extrabold">{P.related}</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
            {related.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => onSelectProduct(p)}
                className="card bg-base-100 p-6 text-start shadow-md transition hover:-translate-y-1"
              >
                <ProductImage src={p.image} emoji={p.emoji} alt={pName(p)} className="h-36 w-full rounded-2xl" />
                <h3 className="mt-3 text-lg font-extrabold">{pName(p)}</h3>
                <p className="mt-2 font-black text-rose-dark">{p.price} {cur}</p>
              </button>
            ))}
          </div>
        </section>
      )}
    </>
  )
}
