import { useState } from 'react'
import { whatsappLink } from '../data/contact'
import WhatsAppIcon from '../components/WhatsAppIcon'
import { todayISO } from '../data/displayValues'

// هدايا الشركات — صفحة تعريفية ونموذج طلب عرض سعر للكميات
const L = {
  ar: {
    title: '🏢 هدايا الشركات',
    sub: 'هدايا موظفين وعملاء وشركاء نجاح — بوكسات جاهزة بهوية شركتك، من 10 بوكسات لحد آلاف.',
    perks: [
      { icon: '🎨', title: 'بهوية شركتك', text: 'شعارك وألوانك على البوكس والكارت، ورسالة مخصصة لكل مستلم.' },
      { icon: '💰', title: 'أسعار كميات', text: 'خصومات تصاعدية كل ما الكمية تكبر، وفاتورة ضريبية للشركات.' },
      { icon: '🚚', title: 'توصيل لكل فروعك', text: 'نوصل لمقر الشركة أو لعناوين الموظفين في كل المحافظات.' },
      { icon: '📅', title: 'مناسبات السنة كلها', text: 'رمضان والعيد ورأس السنة وأعياد ميلاد الموظفين — خطط مرة وانسَ.' },
    ],
    formTitle: 'اطلب عرض سعر',
    company: 'اسم الشركة *',
    person: 'اسمك ووظيفتك',
    phone: 'رقم موبايل للتواصل *',
    qty: 'عدد البوكسات التقريبي',
    budget: 'ميزانية البوكس الواحد (جنيه)',
    occasion: 'المناسبة',
    occasions: ['رمضان', 'عيد الفطر', 'عيد الأضحى', 'رأس السنة', 'تقدير موظفين', 'عملاء وشركاء', 'مناسبة أخرى'],
    notes: 'تفاصيل إضافية (ألوان، شعار، موعد التسليم...)',
    send: 'ابعت الطلب',
    sendWa: 'ابعت واتساب على طول',
    err: 'اكتب اسم الشركة ورقم الموبايل الأول ✍️',
    done: 'وصلنا طلبك ✓ هنكلمك بعرض سعر خلال يوم عمل.',
    estimate: (qty, budget) => `التكلفة التقديرية: ${(qty * budget).toLocaleString('ar-EG')} جنيه قبل خصم الكميات`,
  },
  en: {
    title: '🏢 Corporate Gifting',
    sub: 'Gifts for employees, clients and partners — ready boxes in your brand identity, from 10 boxes to thousands.',
    perks: [
      { icon: '🎨', title: 'Your brand identity', text: 'Your logo and colors on the box and card, with a personal message per recipient.' },
      { icon: '💰', title: 'Bulk pricing', text: 'Tiered discounts as quantity grows, with tax invoices for companies.' },
      { icon: '🚚', title: 'Delivery to every branch', text: 'We deliver to your HQ or to employee addresses in every governorate.' },
      { icon: '📅', title: 'Every occasion covered', text: 'Ramadan, Eid, New Year and employee birthdays — plan once and forget.' },
    ],
    formTitle: 'Request a quote',
    company: 'Company name *',
    person: 'Your name & title',
    phone: 'Contact mobile *',
    qty: 'Approximate number of boxes',
    budget: 'Budget per box (EGP)',
    occasion: 'Occasion',
    occasions: ['Ramadan', 'Eid al-Fitr', 'Eid al-Adha', 'New Year', 'Employee appreciation', 'Clients & partners', 'Other'],
    notes: 'Extra details (colors, logo, delivery date...)',
    send: 'Send request',
    sendWa: 'Send via WhatsApp',
    err: 'Write the company name and mobile first ✍️',
    done: 'Request received ✓ We will call you with a quote within one business day.',
    estimate: (qty, budget) => `Estimated total: ${(qty * budget).toLocaleString('en-GB')} EGP before bulk discount`,
  },
}

const OCCASION_VALUES = ['رمضان', 'عيد الفطر', 'عيد الأضحى', 'رأس السنة', 'تقدير موظفين', 'عملاء وشركاء', 'مناسبة أخرى']

export default function Corporate({ lang, onRequest }) {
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
          <input value={form.company} onChange={set('company')} placeholder={c.company} className={inputCls} />
          <input value={form.person} onChange={set('person')} placeholder={c.person} className={inputCls} />
          <input value={form.phone} onChange={set('phone')} placeholder={c.phone} className={inputCls} dir="rtl" />
          <select value={form.occasion} onChange={set('occasion')} className="select select-bordered w-full rounded-2xl text-base">
            {OCCASION_VALUES.map((value, i) => (
              <option key={value} value={value}>{c.occasions[i]}</option>
            ))}
          </select>
          <label className="block">
            <span className="mb-1.5 block font-bold">{c.qty}: {form.qty}</span>
            <input type="range" min="10" max="1000" step="10" value={form.qty} onChange={set('qty')} className="range range-primary w-full" />
          </label>
          <label className="block">
            <span className="mb-1.5 block font-bold">{c.budget}</span>
            <input type="number" min="100" step="50" value={form.budget} onChange={set('budget')} className={inputCls} />
          </label>
          <textarea value={form.notes} onChange={set('notes')} placeholder={c.notes} rows={3} className={`${inputCls} sm:col-span-2`} />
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
