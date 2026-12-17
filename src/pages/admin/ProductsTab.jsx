import { useState } from 'react'
import { useShop } from '../../context/useShop'
import { useUi } from '../../context/useUi'
import ProductImage from '../../components/ProductImage'
import { categories } from '../../data/products'
import { adminLabels } from './labels'

const EMPTY_FORM = { id: null, name: '', nameEn: '', price: '', category: 'بوكسات', emoji: '🎁', image: '', desc: '' }

export default function ProductsTab() {
  const { t, lang } = useUi()
  const { L } = adminLabels(lang)
  const cur = t.shop.currency
  const { catalog: products, saveProduct: onSaveProduct, deleteProduct: onDeleteProduct, resetCatalog: onResetCatalog } = useShop()
  const [form, setForm] = useState(EMPTY_FORM)
  const [formMsg, setFormMsg] = useState('')
  const setF = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }))
  const submitProduct = () => {
    if (!form.name.trim() || !(Number(form.price) > 0)) {
      setFormMsg(L.fillNamePrice)
      return
    }
    onSaveProduct({ ...form, name: form.name.trim(), price: Number(form.price) })
    setFormMsg(form.id ? L.edited : L.added)
    setForm(EMPTY_FORM)
  }
  return (
    <>
<>
          <h2 className="mt-10 text-2xl font-extrabold">{L.manageProducts}</h2>
          <section className="mt-6 rounded-3xl bg-base-100 p-6 shadow-md">
            <h3 className="font-extrabold">{form.id ? `${L.edit}: ${form.name}` : L.addNew}</h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <input aria-label="name" name="name" value={form.name} onChange={setF('name')} placeholder={L.namePh} className="input input-bordered rounded-2xl" />
              <input aria-label="nameEn" name="nameEn" value={form.nameEn} onChange={setF('nameEn')} placeholder={L.nameEnPh} className="input input-bordered rounded-2xl" dir="ltr" />
              <input aria-label="price" name="price" value={form.price} onChange={setF('price')} placeholder={L.pricePh} type="number" min="1" className="input input-bordered rounded-2xl" />
              <select aria-label="category" name="category" value={form.category} onChange={setF('category')} className="select select-bordered rounded-2xl">
                {categories.filter((c) => c !== 'الكل').map((c) => (
                  <option key={c} value={c}>{t.categories[c] || c}</option>
                ))}
              </select>
              <input aria-label="emoji" name="emoji" value={form.emoji} onChange={setF('emoji')} placeholder={L.emojiPh} className="input input-bordered rounded-2xl" />
              <input aria-label="image" name="image" value={form.image} onChange={setF('image')} placeholder={L.imagePh} className="input input-bordered rounded-2xl" dir="ltr" />
              <input aria-label="desc" name="desc" value={form.desc} onChange={setF('desc')} placeholder={L.descPh} className="input input-bordered rounded-2xl sm:col-span-2" />
            </div>
            {formMsg && <p className="mt-3 font-bold text-rose-dark">{formMsg}</p>}
            <div className="mt-4 flex flex-wrap gap-2">
              <button type="button" onClick={submitProduct} className="btn btn-primary rounded-full">
                {form.id ? L.saveEdit : L.addProduct}
              </button>
              {form.id && (
                <button type="button" onClick={() => setForm(EMPTY_FORM)} className="btn btn-outline rounded-full">{L.cancelEdit}</button>
              )}
              <button
                type="button"
                onClick={() => { onResetCatalog(); setForm(EMPTY_FORM); setFormMsg(L.resetDone) }}
                className="btn btn-ghost rounded-full text-muted"
              >
                {L.resetCatalog}
              </button>
            </div>
            <p className="mt-3 text-sm text-muted">{L.catalogNote}</p>
          </section>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {products.map((p) => (
              <div key={p.id} className="flex items-center gap-3 rounded-3xl bg-base-100 p-3 shadow-md">
                <ProductImage src={p.image} emoji={p.emoji} alt={p.name} className="h-14 w-14 shrink-0 rounded-xl" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-extrabold">{p.name}</span>
                  <span className="text-sm text-muted">{t.categories[p.category] || p.category} • <span className="font-black text-rose-dark">{p.price} {cur}</span></span>
                </span>
                <button
                  type="button"
                  onClick={() => { setForm({ ...EMPTY_FORM, ...p }); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
                  className="rounded-full bg-beige px-4 py-1.5 font-bold ring-1 ring-beige-dark transition hover:ring-rose"
                >
                  {L.editBtn}
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteProduct(p.id)}
                  className="rounded-full bg-beige px-4 py-1.5 font-bold text-rose-dark ring-1 ring-beige-dark transition hover:ring-rose"
                >
                  {L.deleteBtn}
                </button>
              </div>
            ))}
          </div>
        </>
      )
    </>
  )
}
