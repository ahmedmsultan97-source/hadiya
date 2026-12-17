import WhatsAppIcon from '../../components/WhatsAppIcon'
import { groupGiftLink, collectedAmount } from '../../data/groupGift'

// كارت هدية جماعية واحدة مع المساهمات وكلمات الكارت
export default function GiftCard({ gift, L, onContribute }) {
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
          <input aria-label="name" name="name" value={name} onChange={(e) => setName(e.target.value)} placeholder={L.yourName} className="input input-bordered rounded-2xl" />
          <input aria-label="amount" name="amount" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder={L.amount} type="number" min="1" className="input input-bordered rounded-2xl" />
          <input aria-label="word" name="word" value={word} onChange={(e) => setWord(e.target.value)} placeholder={L.wordPh} className="input input-bordered rounded-2xl sm:col-span-2" />
        </div>
        {msg && <p className="mt-2 font-bold text-rose-dark">{msg}</p>}
        <button type="submit" className="btn btn-primary mt-4 rounded-full">{L.addContribution}</button>
      </form>
    </article>
  )
}

