import { useState } from 'react'
import { useAuth } from '../context/useAuth'
import { useOrders } from '../context/useOrders'
import { useUi } from '../context/useUi'
import { groupGiftFromHash } from '../data/groupGift'

import { LABELS, OCCASION_VALUES } from './group-gift/labels'
import GiftCard from './group-gift/GiftCard'

export default function GroupGift() {
  const { lang } = useUi()
  const { groupGifts: gifts, createGroupGift: onCreate, contributeGroupGift: onContribute } = useOrders()
  const { currentUser } = useAuth()
  const userName = currentUser?.name || ''
  const [sharedGift] = useState(() => groupGiftFromHash())
  const L = LABELS[lang] || LABELS.ar
  const [form, setForm] = useState({ title: '', recipient: '', occasion: OCCASION_VALUES[0], target: '' })
  const [error, setError] = useState('')
  const set = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }))

  const create = (e) => {
    e.preventDefault()
    if (!form.title.trim() || !(Number(form.target) > 0)) {
      setError(L.errFill)
      return
    }
    setError('')
    onCreate({
      id: `g${Date.now()}`,
      title: form.title.trim(),
      recipient: form.recipient.trim(),
      occasion: form.occasion,
      target: Number(form.target),
      organizer: userName,
      contributions: [],
    })
    setForm({ title: '', recipient: '', occasion: OCCASION_VALUES[0], target: '' })
  }

  // الهدية اللي جت من رابط مشاركة بتظهر فوق، ولو موجودة عندي أصلًا بعرض النسخة المحلية
  const sharedLocal = sharedGift ? gifts.find((g) => g.id === sharedGift.id) : null
  const shared = sharedLocal || sharedGift
  const mine = gifts.filter((g) => !shared || g.id !== shared.id)

  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-center text-4xl font-black">{L.title}</h1>
      <p className="mx-auto mt-3 max-w-2xl text-center text-muted">{L.sub}</p>

      {shared && (
        <div className="mt-10">
          <GiftCard gift={shared} L={L} onContribute={onContribute} />
        </div>
      )}

      <section className="mt-10 card bg-base-100 p-6 shadow-md">
        <h2 className="text-2xl font-extrabold">{L.createTitle}</h2>
        <form onSubmit={create} className="mt-5 grid gap-3 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1.5 block font-bold">{L.giftTitle}</span>
            <input aria-label="title" name="title" value={form.title} onChange={set('title')} placeholder={L.giftTitlePh} className="input input-bordered w-full rounded-2xl" />
          </label>
          <label className="block">
            <span className="mb-1.5 block font-bold">{L.recipient}</span>
            <input aria-label="recipient" name="recipient" value={form.recipient} onChange={set('recipient')} placeholder={L.recipientPh} className="input input-bordered w-full rounded-2xl" />
          </label>
          <label className="block">
            <span className="mb-1.5 block font-bold">{L.occasion}</span>
            <select aria-label="occasion" name="occasion" value={form.occasion} onChange={set('occasion')} className="select select-bordered w-full rounded-2xl">
              {OCCASION_VALUES.map((value, i) => (
                <option key={value} value={value}>{L.occasions[i]}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-1.5 block font-bold">{L.target}</span>
            <input aria-label="target" name="target" value={form.target} onChange={set('target')} placeholder={L.targetPh} type="number" min="1" className="input input-bordered w-full rounded-2xl" />
          </label>
          {error && <div className="alert alert-error font-bold sm:col-span-2">{error}</div>}
          <button type="submit" className="btn btn-primary btn-lg rounded-full sm:col-span-2">{L.create}</button>
        </form>
      </section>

      <h2 className="mt-12 text-2xl font-extrabold">{L.mine}</h2>
      {mine.length === 0 && !shared ? (
        <p className="mt-4 rounded-3xl bg-base-100 p-8 text-center text-muted shadow-md">{L.empty}</p>
      ) : (
        <div className="mt-5 space-y-4">
          {mine.map((gift) => (
            <GiftCard key={gift.id} gift={gift} L={L} onContribute={onContribute} />
          ))}
        </div>
      )}
      <p className="mt-6 text-center text-sm text-muted">{L.note}</p>
    </main>
  )
}
