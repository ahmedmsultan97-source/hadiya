import { useState } from 'react'
import { groupGiftLink, collectedAmount } from '../data/groupGift'
import WhatsAppIcon from '../components/WhatsAppIcon'

const LABELS = {
  ar: {
    title: '🎉 هدية جماعية',
    sub: 'اتشاركوا في هدية واحدة: اعمل الهدية، ابعت الرابط لصحابك، وكل واحد يساهم بجزء ويكتب كلمة في الكارت.',
    createTitle: 'إضافة هدية جماعية جديدة',
    giftTitle: 'اسم الهدية', giftTitlePh: 'مثال: بوكس عيد ميلاد سارة',
    recipient: 'الهدية لمين؟', recipientPh: 'اسم صاحب الهدية',
    occasion: 'المناسبة', occasions: ['عيد ميلاد', 'خطوبة', 'زواج', 'تخرج', 'عيد الأم', 'عيد الحب', 'نجاح', 'مولود جديد', 'مناسبة أخرى'],
    target: 'المبلغ المطلوب (جنيه)', targetPh: 'مثال: 1500',
    create: 'إضافة الهدية 🎁',
    errFill: 'اكتب اسم الهدية والمبلغ المطلوب الأول ✍️',
    mine: 'هداياي الجماعية',
    empty: 'لسه ما عملتش هدية جماعية — ابدأ من فوق 👆',
    collected: (a, t) => `اتجمع ${a} من ${t} ج.م`,
    remaining: (a) => `باقي ${a} ج.م`,
    done: 'اكتمل المبلغ 🎉 الهدية جاهزة للطلب!',
    contributors: (n) => `${n} مساهم`,
    copy: 'نسخ الرابط 🔗', copied: 'اتنسخ ✓',
    shareWa: 'مشاركة واتساب',
    shareText: (g) => `🎁 بنعمل هدية جماعية: «${g.title}» لـ${g.recipient || 'صاحبنا'} — ساهم معانا واكتب كلمتك في الكارت:`,
    contribute: 'المساهمة في الهدية',
    yourName: 'اسمك', amount: 'مبلغ المساهمة (جنيه)', word: 'كلمتك في الكارت 💌', wordPh: 'اكتب كلمة حلوة… (اختياري)',
    addContribution: 'إضافة المساهمة 🎉',
    errContribute: 'اكتب اسمك ومبلغ أكبر من صفر ✍️',
    thanks: 'شكرًا! مساهمتك اتسجلت ✓',
    cardWords: '💌 كلمات الكارت',
    forWho: (r, o) => `لـ${r} — ${o}`,
    organizedBy: (n) => `منظّمها: ${n}`,
    note: 'ملحوظة: المساهمات بتتسجل على جهاز كل مساهم في النسخة التجريبية — الربط الحقيقي بين الأجهزة محتاج خادم.',
  },
  en: {
    title: '🎉 Group Gift',
    sub: 'Team up on one gift: create it, send the link to your friends, and everyone contributes a share and writes a card word.',
    createTitle: 'Add a new group gift',
    giftTitle: 'Gift name', giftTitlePh: 'e.g. Sara’s birthday box',
    recipient: 'Who is it for?', recipientPh: 'Recipient name',
    occasion: 'Occasion', occasions: ['Birthday', 'Engagement', 'Wedding', 'Graduation', "Mother's Day", "Valentine's", 'Success', 'New Baby', 'Other'],
    target: 'Target amount (EGP)', targetPh: 'e.g. 1500',
    create: 'Add the gift 🎁',
    errFill: 'Write the gift name and target amount first ✍️',
    mine: 'My group gifts',
    empty: 'No group gifts yet — start above 👆',
    collected: (a, t) => `${a} of ${t} EGP collected`,
    remaining: (a) => `${a} EGP to go`,
    done: 'Fully funded 🎉 Ready to order!',
    contributors: (n) => `${n} contributors`,
    copy: 'Copy link 🔗', copied: 'Copied ✓',
    shareWa: 'Share on WhatsApp',
    shareText: (g) => `🎁 We are making a group gift: “${g.title}” — chip in and write your card word:`,
    contribute: 'Contribute to this gift',
    yourName: 'Your name', amount: 'Contribution amount (EGP)', word: 'Your card word 💌', wordPh: 'Write something sweet… (optional)',
    addContribution: 'Add contribution 🎉',
    errContribute: 'Write your name and an amount above zero ✍️',
    thanks: 'Thanks! Your contribution is saved ✓',
    cardWords: '💌 Card words',
    forWho: (r, o) => `For ${r} — ${o}`,
    organizedBy: (n) => `Organized by: ${n}`,
    note: 'Note: in this demo, contributions are saved on each contributor’s device — syncing across devices needs a server.',
  },
}

const OCCASION_VALUES = ['عيد ميلاد', 'خطوبة', 'زواج', 'تخرج', 'عيد الأم', 'عيد الحب', 'نجاح', 'مولود جديد', 'مناسبة أخرى']

function GiftCard({ gift, L, lang, cur, onContribute }) {
  const [copied, setCopied] = useState(false)
  const [name, setName] = useState('')
  const [amount, setAmount] = useState('')
  const [word, setWord] = useState('')
  const [msg, setMsg] = useState('')
  const collected = collectedAmount(gift)
  const pct = Math.min(100, Math.round((collected / gift.target) * 100))
  const link = groupGiftLink(gift)
  const occasionLabel = L.occasions[OCCASION_VALUES.indexOf(gift.occasion)] || gift.occasion

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  const submit = (e) => {
    e.preventDefault()
    if (!name.trim() || !(Number(amount) > 0)) {
      setMsg(L.errContribute)
      return
    }
    onContribute(gift.id, { name: name.trim(), amount: Number(amount), word: word.trim() })
    setName('')
    setAmount('')
    setWord('')
    setMsg(L.thanks)
  }

  return (
    <article className="card bg-base-100 p-6 shadow-md">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 className="text-xl font-extrabold">🎁 {gift.title}</h3>
          <p className="mt-0.5 text-sm text-muted">
            {gift.recipient && <>{L.forWho(gift.recipient, occasionLabel)} • </>}
            {gift.organizer && L.organizedBy(gift.organizer)}
          </p>
        </div>
        <span className="rounded-full bg-beige px-3 py-1 text-sm font-bold ring-1 ring-beige-dark">{L.contributors(gift.contributions.length)}</span>
      </div>

      <div className="mt-4 h-4 overflow-hidden rounded-full bg-beige-dark">
        <div className="h-full rounded-full bg-gradient-to-l from-rose-dark to-gold transition-all" style={{ width: `${pct}%` }} />
      </div>
      <p className="mt-2 flex flex-wrap justify-between gap-2 font-bold">
        <span>{L.collected(collected, gift.target)}</span>
        <span className="text-rose-dark">{collected >= gift.target ? L.done : L.remaining(gift.target - collected)}</span>
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" onClick={copy} className="rounded-full bg-beige px-5 py-2 font-bold ring-1 ring-beige-dark transition hover:ring-rose">
          {copied ? L.copied : L.copy}
        </button>
        <a
          href={`https://wa.me/?text=${encodeURIComponent(`${L.shareText(gift)}\n${link}`)}`}
          target="_blank"
          rel="noreferrer"
          className="btn rounded-full bg-[#25D366] font-bold text-white hover:opacity-90"
        >
          <WhatsAppIcon className="h-5 w-5" />
          {L.shareWa}
        </a>
      </div>

      {gift.contributions.some((c) => c.word) && (
        <div className="mt-5 rounded-2xl bg-beige p-4">
          <p className="font-extrabold">{L.cardWords}</p>
          <ul className="mt-2 space-y-1.5 text-muted">
            {gift.contributions.filter((c) => c.word).map((c, i) => (
              <li key={i}>«{c.word}» — <span className="font-bold text-ink">{c.name}</span></li>
            ))}
          </ul>
        </div>
      )}

      <form onSubmit={submit} className="mt-5 border-t border-beige-dark pt-5">
        <p className="font-extrabold">{L.contribute}</p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder={L.yourName} className="input input-bordered rounded-2xl" />
          <input value={amount} onChange={(e) => setAmount(e.target.value)} placeholder={L.amount} type="number" min="1" className="input input-bordered rounded-2xl" />
          <input value={word} onChange={(e) => setWord(e.target.value)} placeholder={L.wordPh} className="input input-bordered rounded-2xl sm:col-span-2" />
        </div>
        {msg && <p className="mt-2 font-bold text-rose-dark">{msg}</p>}
        <button type="submit" className="btn btn-primary mt-4 rounded-full">{L.addContribution}</button>
      </form>
    </article>
  )
}

export default function GroupGift({ gifts = [], sharedGift, onCreate, onContribute, t, lang, userName = '' }) {
  const L = LABELS[lang] || LABELS.ar
  const cur = t.shop.currency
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
          <GiftCard gift={shared} L={L} lang={lang} cur={cur} onContribute={onContribute} />
        </div>
      )}

      <section className="mt-10 card bg-base-100 p-6 shadow-md">
        <h2 className="text-2xl font-extrabold">{L.createTitle}</h2>
        <form onSubmit={create} className="mt-5 grid gap-3 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1.5 block font-bold">{L.giftTitle}</span>
            <input value={form.title} onChange={set('title')} placeholder={L.giftTitlePh} className="input input-bordered w-full rounded-2xl" />
          </label>
          <label className="block">
            <span className="mb-1.5 block font-bold">{L.recipient}</span>
            <input value={form.recipient} onChange={set('recipient')} placeholder={L.recipientPh} className="input input-bordered w-full rounded-2xl" />
          </label>
          <label className="block">
            <span className="mb-1.5 block font-bold">{L.occasion}</span>
            <select value={form.occasion} onChange={set('occasion')} className="select select-bordered w-full rounded-2xl">
              {OCCASION_VALUES.map((value, i) => (
                <option key={value} value={value}>{L.occasions[i]}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="mb-1.5 block font-bold">{L.target}</span>
            <input value={form.target} onChange={set('target')} placeholder={L.targetPh} type="number" min="1" className="input input-bordered w-full rounded-2xl" />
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
            <GiftCard key={gift.id} gift={gift} L={L} lang={lang} cur={cur} onContribute={onContribute} />
          ))}
        </div>
      )}
      <p className="mt-6 text-center text-sm text-muted">{L.note}</p>
    </main>
  )
}
