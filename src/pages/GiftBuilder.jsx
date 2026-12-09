import { useMemo, useState } from "react";
import { boxes } from "../data/boxes";

const recipients = [
  "أم",
  "أب",
  "صديق",
  "صديقة",
  "حبيب",
  "حبيبة",
  "زميل",
  "طفل",
  "أخ",
  "أخت",
];
const occasions = [
  "عيد ميلاد",
  "خطوبة",
  "زواج",
  "تخرج",
  "عيد الأم",
  "عيد الحب",
  "نجاح",
  "مولود جديد",
];
const budgets = [
  { label: "حتى 300 ج", max: 300 },
  { label: "300 – 600 ج", max: 600 },
  { label: "600 – 1000 ج", max: 1000 },
  { label: "1000 – 2000 ج", max: 2000 },
  { label: "أكتر من 2000 ج", max: Infinity },
];
const interestsList = [
  "قهوة",
  "عطور",
  "كتب",
  "حلويات",
  "عناية بالبشرة",
  "شوكولاتة",
  "ورد",
  "إكسسوارات",
];
const wraps = [
  { label: "كلاسيك", price: 0 },
  { label: "فاخر", price: 100 },
];

function OptionButton({ selected, onClick, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-5 py-2.5 font-bold ring-1 transition ${
        selected
          ? "bg-rose-dark text-white ring-rose-dark"
          : "bg-white/80 text-ink ring-beige-dark hover:text-rose-dark"
      }`}
    >
      {children}
    </button>
  );
}

export default function GiftBuilder({ onAddToCart, t, lang }) {
  const B = t.builder;
  const cur = t.shop.currency;
  const [recipient, setRecipient] = useState("");
  const [occasion, setOccasion] = useState("");
  const [budget, setBudget] = useState(null);
  const [interests, setInterests] = useState([]);
  const [wrap, setWrap] = useState(wraps[0]);
  const [cardText, setCardText] = useState("");
  const [result, setResult] = useState(null);
  const [removed, setRemoved] = useState([]);
  const [added, setAdded] = useState(false);

  const toggleInterest = (interest) =>
    setInterests((prev) =>
      prev.includes(interest)
        ? prev.filter((i) => i !== interest)
        : [...prev, interest],
    );

  const canBuild = recipient && occasion && budget;

  const buildBox = () => {
    const byOccasion = boxes.find((b) => b.occasion === occasion);
    const byBudget = [...boxes].sort(
      (a, b) =>
        Math.abs(a.total - (budget.max === Infinity ? a.total : budget.max)) -
        Math.abs(b.total - budget.max),
    )[0];
    setResult(byOccasion || byBudget);
    setRemoved([]);
    setAdded(false);
  };

  const visibleItems = useMemo(
    () =>
      result ? result.items.filter((item) => !removed.includes(item.name)) : [],
    [result, removed],
  );
  const total =
    visibleItems.reduce((sum, item) => sum + item.price, 0) +
    (result ? wrap.price : 0);

  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-center text-4xl font-black">
        {B.title} <span className="text-gold">🎁</span>
      </h1>
      <p className="mt-3 text-center text-muted">{B.sub}</p>

      <section className="mt-10 space-y-8 rounded-3xl bg-white/70 p-6 shadow-sm ring-1 ring-beige-dark md:p-8">
        <div>
          <h2 className="mb-3 text-xl font-extrabold">{B.q1}</h2>
          <div className="flex flex-wrap gap-2">
            {recipients.map((r, i) => (
              <OptionButton
                key={r}
                selected={recipient === r}
                onClick={() => setRecipient(r)}
              >
                {B.recipients[i]}
              </OptionButton>
            ))}
          </div>
        </div>

        <div>
          <h2 className="mb-3 text-xl font-extrabold">{B.q2}</h2>
          <div className="flex flex-wrap gap-2">
            {occasions.map((o, i) => (
              <OptionButton
                key={o}
                selected={occasion === o}
                onClick={() => setOccasion(o)}
              >
                {t.home.occasions[i]}
              </OptionButton>
            ))}
          </div>
        </div>

        <div>
          <h2 className="mb-3 text-xl font-extrabold">{B.q3}</h2>
          <div className="flex flex-wrap gap-2">
            {budgets.map((b, i) => (
              <OptionButton
                key={b.label}
                selected={budget?.label === b.label}
                onClick={() => setBudget(b)}
              >
                {B.budgetLabels[i]}
              </OptionButton>
            ))}
          </div>
        </div>

        <div>
          <h2 className="mb-3 text-xl font-extrabold">{B.q4}</h2>
          <div className="flex flex-wrap gap-2">
            {interestsList.map((item, i) => (
              <OptionButton
                key={item}
                selected={interests.includes(item)}
                onClick={() => toggleInterest(item)}
              >
                {B.interests[i]}
              </OptionButton>
            ))}
          </div>
        </div>

        <div>
          <h2 className="mb-3 text-xl font-extrabold">{B.q5}</h2>
          <div className="flex flex-wrap gap-2">
            {wraps.map((w, i) => (
              <OptionButton
                key={w.label}
                selected={wrap.label === w.label}
                onClick={() => setWrap(w)}
              >
                {B.wrapLabels[i]}
                {w.price ? ` (+${w.price})` : ` ${B.free}`}
              </OptionButton>
            ))}
          </div>
          <textarea
            value={cardText}
            onChange={(e) => setCardText(e.target.value)}
            placeholder={B.cardPh}
            className="mt-4 w-full rounded-2xl bg-white p-4 ring-1 ring-beige-dark outline-none focus:ring-rose"
            rows={3}
          />
        </div>

        <button
          type="button"
          disabled={!canBuild}
          onClick={buildBox}
          className="btn btn-primary btn-lg w-full rounded-full"
        >
          {B.buildBtn}
        </button>
        {!canBuild && (
          <p className="-mt-4 text-center text-sm text-muted">{B.hint}</p>
        )}
      </section>

      {result && (
        <section className="mt-10 rounded-3xl bg-white/80 p-6 shadow-sm ring-1 ring-beige-dark md:p-8">
          <p className="text-4xl">{result.emoji}</p>
          <h2 className="mt-2 text-2xl font-black">
            {lang === "en" ? result.nameEn : result.name}
          </h2>
          <p className="mt-1 text-muted">
            {B.forWho(B.recipients[recipients.indexOf(recipient)])} •{" "}
            {t.categories[occasion] || occasion}
            {interests.length > 0 && (
              <>
                {" "}
                •{" "}
                {B.loves(
                  interests
                    .map((x) => B.interests[interestsList.indexOf(x)])
                    .join(lang === "ar" ? "، " : ", "),
                )}
              </>
            )}
          </p>
          <ul className="mt-5 space-y-2">
            {visibleItems.map((item) => (
              <li
                key={item.name}
                className="flex items-center justify-between gap-2 border-b border-beige-dark pb-2"
              >
                <span>
                  • {lang === "en" ? item.nameEn || item.name : item.name}
                </span>
                <span className="flex items-center gap-3">
                  <span className="font-semibold">
                    {item.price} {cur}
                  </span>
                  <button
                    type="button"
                    onClick={() => setRemoved((prev) => [...prev, item.name])}
                    className="text-sm font-bold text-rose-dark hover:underline"
                  >
                    {B.remove}
                  </button>
                </span>
              </li>
            ))}
          </ul>
          {wrap.price > 0 && (
            <p className="mt-3 flex justify-between">
              <span>• {B.luxuryWrap}</span>
              <span className="font-semibold">
                {wrap.price} {cur}
              </span>
            </p>
          )}
          {cardText && (
            <p className="mt-4 rounded-2xl bg-beige p-4 text-muted">
              💌 «{cardText}»
            </p>
          )}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-beige-dark pt-5">
            <span className="text-2xl font-black text-rose-dark">
              {B.total}: {total} {cur}
            </span>
            <button
              type="button"
              onClick={() => {
                onAddToCart({
                  key: `custom-${result.name}-${total}`,
                  name: `${result.name} (مخصص)`,
                  emoji: result.emoji,
                  price: total,
                  qty: 1,
                });
                setAdded(true);
              }}
              className="rounded-full bg-gold px-8 py-3 font-bold text-white transition hover:opacity-90"
            >
              {added ? B.added : B.addToCart}
            </button>
          </div>
        </section>
      )}
    </main>
  );
}
