import { useState } from 'react'
import { SLOT_EN, PAYMENT_EN, displayValue, formatStoredDate } from '../data/displayValues'
// عرض تاريخ التوصيل المختار لو موجود في الطلب
function deliveryText(order, lang = 'ar') {
  if (!order.deliveryDate) return ''
  const d = new Date(order.deliveryDate + 'T12:00:00').toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-EG', { weekday: 'long', day: 'numeric', month: 'long' })
  return `${lang === 'ar' ? '📅 التوصيل' : '📅 Delivery'}: ${d}${order.deliverySlot ? ` — ${displayValue(SLOT_EN, order.deliverySlot, lang)}` : ''}`
}


const CITY_EN = { 'القاهرة': 'Cairo', 'الجيزة': 'Giza', 'الإسكندرية': 'Alexandria', 'المنصورة': 'Mansoura', 'أسيوط': 'Assiut', 'طنطا': 'Tanta', 'مدينة أخرى': 'Other city' }

// نصوص تذكير المناسبات
const REMINDER_LABELS = {
  ar: {
    title: '🔔 تذكير بالمناسبات',
    hint: 'سجّل مناسبات اللي بتحبهم وهنفكرك بيها قبل ما تيجي عشان تلحق تجهز الهدية.',
    person: 'اسم الشخص',
    personPh: 'مثال: ماما',
    occasion: 'المناسبة',
    occasions: ['عيد ميلاد', 'عيد الأم', 'عيد الحب', 'خطوبة', 'زواج', 'تخرج', 'نجاح', 'مولود جديد', 'مناسبة أخرى'],
    date: 'تاريخ المناسبة',
    add: 'إضافة تذكير 🔔',
    empty: 'لسه مفيش مناسبات مسجلة.',
    errFill: 'اكتب اسم الشخص واختار التاريخ الأول ✍️',
    inDays: (d) => (d === 0 ? 'النهارده! 🎉' : d === 1 ? 'بكرة!' : `بعد ${d} يوم`),
    delete: 'حذف',
  },
  en: {
    title: '🔔 Occasion Reminders',
    hint: 'Save your loved ones’ occasions and we will remind you before they come so you can prepare the gift in time.',
    person: 'Person name',
    personPh: 'e.g. Mom',
    occasion: 'Occasion',
    occasions: ['Birthday', "Mother's Day", "Valentine's", 'Engagement', 'Wedding', 'Graduation', 'Success', 'New Baby', 'Other'],
    date: 'Occasion date',
    add: 'Add reminder 🔔',
    empty: 'No occasions saved yet.',
    errFill: 'Write the person name and pick a date first ✍️',
    inDays: (d) => (d === 0 ? 'Today! 🎉' : d === 1 ? 'Tomorrow!' : `In ${d} days`),
    delete: 'Delete',
  },
}

const OCCASION_VALUES = ['عيد ميلاد', 'عيد الأم', 'عيد الحب', 'خطوبة', 'زواج', 'تخرج', 'نجاح', 'مولود جديد', 'مناسبة أخرى']

// أيام لحد أقرب مرة جاية للمناسبة (بتتكرر كل سنة)
export function daysUntil(dateStr) {
  const now = new Date()
  now.setHours(0, 0, 0, 0)
  const d = new Date(dateStr + 'T00:00:00')
  let next = new Date(now.getFullYear(), d.getMonth(), d.getDate())
  if (next < now) next = new Date(now.getFullYear() + 1, d.getMonth(), d.getDate())
  return Math.round((next - now) / 86400000)
}

export default function Account({ orders, onGoShop, onTrack, t, lang, reminders = [], onAddReminder, onDeleteReminder, points = 0, onChangePassword }) {
  const R = REMINDER_LABELS[lang] || REMINDER_LABELS.ar
  const [person, setPerson] = useState('')
  const [occasion, setOccasion] = useState(OCCASION_VALUES[0])
  const [date, setDate] = useState('')
  const [reminderError, setReminderError] = useState('')
  const [pw, setPw] = useState({ current: '', next: '', confirm: '' })
  const [pwMsg, setPwMsg] = useState('')
  const submitPassword = async (e) => {
    e.preventDefault()
    if (pw.next.length < 6) {
      setPwMsg(lang === 'ar' ? 'كلمة المرور الجديدة لازم تكون 6 حروف على الأقل 🔐' : 'New password must be at least 6 characters 🔐')
      return
    }
    if (pw.next !== pw.confirm) {
      setPwMsg(lang === 'ar' ? 'كلمتا المرور مش زي بعض ✍️' : 'Passwords do not match ✍️')
      return
    }
    const err = await onChangePassword(pw.current, pw.next)
    if (err) {
      setPwMsg(lang === 'ar' ? 'كلمة المرور الحالية غلط ❌' : 'Current password is wrong ❌')
      return
    }
    setPw({ current: '', next: '', confirm: '' })
    setPwMsg(lang === 'ar' ? 'اتغيّرت كلمة المرور ✓' : 'Password changed ✓')
  }
  const sortedReminders = [...reminders].sort((a, b) => daysUntil(a.date) - daysUntil(b.date))

  const addReminder = (e) => {
    e.preventDefault()
    if (!person.trim() || !date) {
      setReminderError(R.errFill)
      return
    }
    setReminderError('')
    onAddReminder({ id: Date.now(), person: person.trim(), occasion, date })
    setPerson('')
    setDate('')
  }

  const A = t.account
  const cur = t.shop.currency
  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-center text-4xl font-black">{A.title}</h1>

      <section className="mt-10 card bg-base-100 p-6 text-center shadow-md">
        <p className="text-5xl">🎁</p>
        <h2 className="mt-3 text-2xl font-extrabold">{A.welcome}</h2>
        <p className="mt-2 text-muted">
          {A.demoNote}
        </p>
        <p className="mt-4 inline-block rounded-full bg-gold px-5 py-2 font-black text-white">
          ⭐ {lang === 'ar' ? `نقاط الولاء: ${points} نقطة` : `Loyalty points: ${points}`}
        </p>
        <p className="mt-2 text-sm text-muted">
          {lang === 'ar' ? 'بتكسب نقطة مع كل 10 جنيه في طلباتك، وكل 100 نقطة = 50 جنيه خصم في السلة.' : 'Earn 1 point per 10 EGP spent; every 100 points = 50 EGP off in the cart.'}
        </p>
      </section>


      {/* تذكير بالمناسبات */}
      <section className="mt-12 card bg-base-100 p-6 shadow-md">
        <h2 className="text-2xl font-extrabold">{R.title}</h2>
        <p className="mt-1 text-muted">{R.hint}</p>

        <form onSubmit={addReminder} className="mt-5 grid gap-3 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1.5 block font-bold">{R.person}</span>
            <input value={person} onChange={(e) => setPerson(e.target.value)} placeholder={R.personPh} className="input input-bordered w-full rounded-2xl text-base" />
          </label>
          <label className="block">
            <span className="mb-1.5 block font-bold">{R.occasion}</span>
            <select value={occasion} onChange={(e) => setOccasion(e.target.value)} className="select select-bordered w-full rounded-2xl text-base">
              {OCCASION_VALUES.map((value, i) => (
                <option key={value} value={value}>{R.occasions[i]}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-1.5 block font-bold">{R.date}</span>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="input input-bordered w-full rounded-2xl text-base" />
          </label>
          <div className="flex items-end">
            <button type="submit" className="btn btn-primary w-full rounded-full">{R.add}</button>
          </div>
        </form>
        {reminderError && <div className="alert alert-error mt-4 font-bold">{reminderError}</div>}

        {sortedReminders.length === 0 ? (
          <p className="mt-5 text-muted">{R.empty}</p>
        ) : (
          <ul className="mt-5 space-y-3">
            {sortedReminders.map((reminder) => {
              const days = daysUntil(reminder.date)
              return (
                <li key={reminder.id} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-beige px-4 py-3">
                  <span className="font-bold">
                    🎁 {reminder.person} — {R.occasions[OCCASION_VALUES.indexOf(reminder.occasion)] || reminder.occasion}
                    <span className="ms-2 text-sm font-semibold text-muted">
                      {new Date(reminder.date + 'T12:00:00').toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', { day: 'numeric', month: 'long' })}
                    </span>
                  </span>
                  <span className="flex items-center gap-2">
                    <span className={`rounded-full px-3 py-1 text-sm font-black text-white ${days <= 7 ? 'bg-rose-dark' : 'bg-gold'}`}>{R.inDays(days)}</span>
                    <button type="button" onClick={() => onDeleteReminder(reminder.id)} className="rounded-full bg-white px-3 py-1 text-sm font-bold text-rose-dark ring-1 ring-beige-dark transition hover:ring-rose">
                      {R.delete}
                    </button>
                  </span>
                </li>
              )
            })}
          </ul>
        )}
      </section>

      {/* تغيير كلمة المرور */}
      <section className="mt-12 card bg-base-100 p-6 shadow-md">
        <h2 className="text-2xl font-extrabold">{lang === 'ar' ? '🔐 تغيير كلمة المرور' : '🔐 Change password'}</h2>
        <form onSubmit={submitPassword} className="mt-5 grid gap-3 sm:grid-cols-3">
          <input type="password" value={pw.current} onChange={(e) => setPw({ ...pw, current: e.target.value })} placeholder={lang === 'ar' ? 'كلمة المرور الحالية' : 'Current password'} className="input input-bordered rounded-2xl" dir="ltr" />
          <input type="password" value={pw.next} onChange={(e) => setPw({ ...pw, next: e.target.value })} placeholder={lang === 'ar' ? 'الجديدة (6+ حروف)' : 'New (6+ chars)'} className="input input-bordered rounded-2xl" dir="ltr" />
          <input type="password" value={pw.confirm} onChange={(e) => setPw({ ...pw, confirm: e.target.value })} placeholder={lang === 'ar' ? 'أكّد الجديدة' : 'Confirm new'} className="input input-bordered rounded-2xl" dir="ltr" />
          <button type="submit" className="btn btn-primary rounded-full sm:col-span-3">{lang === 'ar' ? 'غيّر كلمة المرور' : 'Change password'}</button>
        </form>
        {pwMsg && <p className="mt-3 font-bold text-rose-dark">{pwMsg}</p>}
      </section>

      <h2 className="mt-12 text-2xl font-extrabold">{A.ordersTitle}</h2>

      {orders.length === 0 ? (
        <div className="mt-6 card bg-base-100 p-10 text-center shadow-md">
          <p className="text-muted">{A.empty}</p>
          <button
            type="button"
            onClick={onGoShop}
            className="mt-5 rounded-full bg-rose-dark px-8 py-3 font-bold text-white transition hover:bg-rose"
          >
            {A.shopBtn}
          </button>
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {orders.map((order) => (
            <article key={order.number} className="card bg-base-100 p-6 shadow-md">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-lg font-black">{A.orderNo(order.number)}</h3>
                <span className="rounded-full bg-gold px-3 py-1 text-sm font-bold text-white">{t.statusMap[order.status] || order.status}</span>
              </div>
              <p className="mt-1 text-sm text-muted">
                {formatStoredDate(order.date, lang)} • {lang === 'ar' ? order.city : CITY_EN[order.city] || order.city} • {A.payment}: {displayValue(PAYMENT_EN, order.payment, lang)}
                {deliveryText(order, lang) && <><br />{deliveryText(order, lang)}</>}
                {order.anonymous && <><br />{lang === 'ar' ? `🕵️ إهداء مجهول — المستلم: ${order.recipientName} • ${order.recipientPhone} (اسم المُرسل مخفي)` : `🕵️ Anonymous gift — recipient: ${order.recipientName} • ${order.recipientPhone} (sender hidden)`}</>}
              </p>
              <ul className="mt-4 space-y-1.5 text-muted">
                {order.items.map((item) => (
                  <li key={item.key} className="flex justify-between gap-2">
                    <span>{item.emoji} {item.name} × {item.qty}</span>
                    <span className="font-semibold text-ink">{item.price * item.qty} {cur}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 flex justify-between border-t border-beige-dark pt-3 text-lg font-black">
                <span>{A.totalIncl}</span>
                <span className="text-rose-dark">{order.total} {cur}</span>
              </p>
              {onTrack && (
                <button
                  type="button"
                  onClick={() => onTrack(order.number)}
                  className="btn btn-outline mt-4 rounded-full"
                >
                  📦 {t.track.trackBtn}
                </button>
              )}
            </article>
          ))}
        </div>
      )}
    </main>
  )
}
