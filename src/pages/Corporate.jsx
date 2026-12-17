import { useState } from 'react'
import { useOrders } from '../context/useOrders'
import { useUi } from '../context/useUi'
import { whatsappLink } from '../data/contact'
import WhatsAppIcon from '../components/WhatsAppIcon'
import { todayISO } from '../data/displayValues'

// هدايا الشركات — صفحة تعريفية ونموذج طلب عرض سعر للكميات
import { L, OCCASION_VALUES } from './corporate/labels'

export default function Corporate() {
  const { lang } = useUi()
  const { addCorpRequest: onRequest } = useOrders()
  const c = L[lang] || L.ar
  const [form, setForm] = useState({ company: '', person: '', phone: '', qty: 50, budget: 500, occasion: OCCASION_VALUES[0], notes: '' })
  const [msg, setMsg] = useState('')
  const set = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }))

  const valid = form.company.trim() && form.phone.trim()
  const submit = (e) => {
    e.preventDefault()
    if (!valid) {
      setMsg(c.err)
      return
    }
    onRequest({ ...form, qty: Number(form.qty) || 0, budget: Number(form.budget) || 0, date: todayISO() })
    setMsg(c.done)
    setForm({ company: '', person: '', phone: '', qty: 50, budget: 500, occasion: OCCASION_VALUES[0], notes: '' })
  }

  const waText =
    `🏢 طلب هدايا شركات من موقع هديّة\nالشركة: ${form.company}\nالمسؤول: ${form.person}\nالموبايل: ${form.phone}\nالكمية: ${form.qty} بوكس\nميزانية البوكس: ${form.budget} جنيه\nالمناسبة: ${form.occasion}` +
    (form.notes ? `\nتفاصيل: ${form.notes}` : '')

  const inputCls = 'input input-bordered w-full rounded-2xl text-base'

  return (
    <main className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="text-center text-4xl font-black">{c.title}</h1>
      <p className="mx-auto mt-3 max-w-2xl text-center text-lg text-muted">{c.sub}</p>

      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        {c.perks.map((perk) => (
          <div key={perk.title} className="card bg-base-100 p-6 shadow-md">
            <p className="text-4xl">{perk.icon}</p>
            <h2 className="mt-3 text-xl font-extrabold">{perk.title}</h2>
            <p className="mt-1 leading-relaxed text-muted">{perk.text}</p>
          </div>
        ))}
      </div>

      <section className="mt-12 card bg-base-100 p-6 shadow-md md:p-8">
        <h2 className="text-2xl font-extrabold">{c.formTitle}</h2>
        <form onSubmit={submit} className="mt-5 grid gap-4 sm:grid-cols-2">
          <input aria-label="company" name="company" value={form.company} onChange={set('company')} placeholder={c.company} className={inputCls} />
          <input aria-label="person" name="person" value={form.person} onChange={set('person')} placeholder={c.person} className={inputCls} />
          <input aria-label="phone" name="phone" value={form.phone} onChange={set('phone')} placeholder={c.phone} className={inputCls} dir="rtl" />
          <select aria-label="occasion" name="occasion" value={form.occasion} onChange={set('occasion')} className="select select-bordered w-full rounded-2xl text-base">
            {OCCASION_VALUES.map((value, i) => (
              <option key={value} value={value}>{c.occasions[i]}</option>
            ))}
          </select>
          <label className="block">
            <span className="mb-1.5 block font-bold">{c.qty}: {form.qty}</span>
            <input aria-label="qty" name="qty" type="range" min="10" max="1000" step="10" value={form.qty} onChange={set('qty')} className="range range-primary w-full" />
          </label>
          <label className="block">
            <span className="mb-1.5 block font-bold">{c.budget}</span>
            <input aria-label="budget" name="budget" type="number" min="100" step="50" value={form.budget} onChange={set('budget')} className={inputCls} />
          </label>
          <textarea aria-label="notes" name="notes" value={form.notes} onChange={set('notes')} placeholder={c.notes} rows={3} className={`${inputCls} sm:col-span-2`} />
          <p className="text-center text-lg font-black text-rose-dark sm:col-span-2">
            {c.estimate(Number(form.qty) || 0, Number(form.budget) || 0)}
          </p>
          {msg && <p className="text-center font-bold text-rose-dark sm:col-span-2">{msg}</p>}
          <button type="submit" className="btn btn-primary btn-lg rounded-full">{c.send}</button>
          <a
            href={whatsappLink(waText)}
            target="_blank"
            rel="noreferrer"
            className="btn btn-lg rounded-full bg-[#25D366] font-bold text-white hover:opacity-90"
          >
            <WhatsAppIcon className="h-6 w-6" />
            {c.sendWa}
          </a>
        </form>
      </section>
    </main>
  )
}
