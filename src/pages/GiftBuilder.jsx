import { useMemo, useState } from 'react'
import { useShop } from '../context/useShop'
import { useUi } from '../context/useUi'
import CardQr from '../components/CardQr'

import { WRAP_LABELS, recipients, occasions, budgets, interestsList, wraps } from './builder/labels'
import ResultSection from './builder/ResultSection'
import OptionButton from './builder/OptionButton'

export default function GiftBuilder() {
  const { t, lang } = useUi()
  const { boxes } = useShop()
    const B = t.builder
  const [recipient, setRecipient] = useState('')
  const [occasion, setOccasion] = useState('')
  const [budget, setBudget] = useState(null)
  const [interests, setInterests] = useState([])
  const [wrap, setWrap] = useState(wraps[0])
  const [cardText, setCardText] = useState('')
  const [result, setResult] = useState(null)
  const [removed, setRemoved] = useState([])
  const [added, setAdded] = useState(false)

  const toggleInterest = (interest) =>
    setInterests((prev) =>
      prev.includes(interest) ? prev.filter((i) => i !== interest) : [...prev, interest],
    )

  const canBuild = recipient && occasion && budget

  const buildBox = () => {
    const byOccasion = boxes.find((b) => b.occasion === occasion)
    const byBudget = [...boxes].sort(
      (a, b) => Math.abs(a.total - (budget.max === Infinity ? a.total : budget.max)) - Math.abs(b.total - budget.max),
    )[0]
    setResult(byOccasion || byBudget)
    setRemoved([])
    setAdded(false)
  }

  const visibleItems = useMemo(
    () => (result ? result.items.filter((item) => !removed.includes(item.name)) : []),
    [result, removed],
  )
  // سعر البوكس من الداشبورد هو الأساس، ولو شال العميل قطعة يتخصم سعرها منه
  const removedSum = result ? result.items.filter((item) => removed.includes(item.name)).reduce((sum, item) => sum + item.price, 0) : 0
  const boxBase = result ? (result.total ?? result.items.reduce((sum, item) => sum + item.price, 0)) : 0
  const total = Math.max(0, boxBase - removedSum) + (result ? wrap.price : 0)

  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-center text-4xl font-black">
        {B.title} <span className="text-gold">🎁</span>
      </h1>
      <p className="mt-3 text-center text-muted">{B.sub}</p>

      <section className="mt-10 space-y-8 card bg-base-100 p-6 shadow-md md:p-8">
        <div>
          <h2 className="mb-3 text-xl font-extrabold">{B.q1}</h2>
          <div className="flex flex-wrap gap-2">
            {recipients.map((r, i) => (
              <OptionButton key={r} selected={recipient === r} onClick={() => setRecipient(r)}>{B.recipients[i]}</OptionButton>
            ))}
          </div>
        </div>

        <div>
          <h2 className="mb-3 text-xl font-extrabold">{B.q2}</h2>
          <div className="flex flex-wrap gap-2">
            {occasions.map((o, i) => (
              <OptionButton key={o} selected={occasion === o} onClick={() => setOccasion(o)}>{t.home.occasions[i]}</OptionButton>
            ))}
          </div>
        </div>

        <div>
          <h2 className="mb-3 text-xl font-extrabold">{B.q3}</h2>
          <div className="flex flex-wrap gap-2">
            {budgets.map((b, i) => (
              <OptionButton key={b.label} selected={budget?.label === b.label} onClick={() => setBudget(b)}>{B.budgetLabels[i]}</OptionButton>
            ))}
          </div>
        </div>

        <div>
          <h2 className="mb-3 text-xl font-extrabold">{B.q4}</h2>
          <div className="flex flex-wrap gap-2">
            {interestsList.map((item, i) => (
              <OptionButton key={item} selected={interests.includes(item)} onClick={() => toggleInterest(item)}>{B.interests[i]}</OptionButton>
            ))}
          </div>
        </div>

        <div>
          <h2 className="mb-3 text-xl font-extrabold">{B.q5}</h2>
          <div className="flex flex-wrap gap-2">
            {wraps.map((w, i) => (
              <OptionButton key={w.label} selected={wrap.label === w.label} onClick={() => setWrap(w)}>
                {WRAP_LABELS[lang][i]}{w.price ? ` (+${w.price})` : ` ${B.free}`}
              </OptionButton>
            ))}
          </div>
          <textarea aria-label="cardText" name="cardText"
            value={cardText}
            onChange={(e) => setCardText(e.target.value)}
            placeholder={B.cardPh}
            className="textarea textarea-bordered mt-4 w-full rounded-2xl text-base"
            rows={3}
          />
          <CardQr text={cardText} lang={lang} />
        </div>

        <button
          type="button"
          data-no-done
          disabled={!canBuild}
          onClick={buildBox}
          className="btn btn-primary btn-lg w-full rounded-full"
        >
          {B.buildBtn}
        </button>
        {!canBuild && <p className="-mt-4 text-center text-sm text-muted">{B.hint}</p>}
      </section>

      {result && (
        <ResultSection result={result} wrap={wrap} cardText={cardText} recipient={recipient} occasion={occasion} interests={interests} visibleItems={visibleItems} total={total} removed={removed} setRemoved={setRemoved} added={added} setAdded={setAdded} />
      )}
    </main>
  )
}
