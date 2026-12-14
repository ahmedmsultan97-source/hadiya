import { useMemo, useState } from "react";
import { boxes as seedBoxes } from "../data/boxes";
import { shareLink } from "../data/shareBox";
import WhatsAppIcon from "../components/WhatsAppIcon";
import CardQr from "../components/CardQr";
import { encodeMessage } from "../data/cardMessage";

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
// مستويات التغليف: عادي مجانًا مع البوكس، فاخر، ملكي
const wraps = [
  { label: "عادي", price: 0 },
  { label: "فاخر", price: 100 },
  { label: "ملكي", price: 200 },
];
const WRAP_LABELS = {
  ar: ["🎀 عادي", "✨ فاخر", "👑 ملكي"],
  en: ["🎀 Classic", "✨ Luxury", "👑 Royal"],
};

function OptionButton({ selected, onClick, children }) {
  return (
    <button
      type="button"
      data-no-done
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

export default function GiftBuilder({
  onAddToCart,
  t,
  lang,
  boxes = seedBoxes,
}) {
  const B = t.builder;
  const cur = t.shop.currency;
  const [recipient, setRecipient] = useState("");
  const [occasion, setOccasion] = useState("");
  const [budget, setBudget] = useState(null);
  const [interests, setInterests] = useState([]);
  const [wrap, setWrap] = useState(wraps[0]);
  const [cardText, setCardText] = useState("");
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState(false);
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
  // سعر البوكس من الداشبورد هو الأساس، ولو شال العميل قطعة يتخصم سعرها منه
  const removedSum = result
    ? result.items
        .filter((item) => removed.includes(item.name))
        .reduce((sum, item) => sum + item.price, 0)
    : 0;
  const boxBase = result
    ? (result.total ?? result.items.reduce((sum, item) => sum + item.price, 0))
    : 0;
  const total = Math.max(0, boxBase - removedSum) + (result ? wrap.price : 0);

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
                {WRAP_LABELS[lang][i]}
                {w.price ? ` (+${w.price})` : ` ${B.free}`}
              </OptionButton>
            ))}
          </div>
          <textarea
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
        {!canBuild && (
          <p className="-mt-4 text-center text-sm text-muted">{B.hint}</p>
        )}
      </section>

      {result && (
        <section className="mt-10 card bg-base-100 p-6 shadow-md md:p-8">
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
                    data-no-done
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
              <span>
                •{" "}
                {lang === "ar"
                  ? `تغليف ${wrap.label}`
                  : `${WRAP_LABELS.en[wraps.indexOf(wrap)]} wrap`}
              </span>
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

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              data-no-done
              onClick={async () => {
                const link = shareLink({
                  name: result.name,
                  emoji: result.emoji,
                  items: visibleItems.map((item) => ({
                    name: item.name,
                    price: item.price,
                  })),
                  wrapPrice: wrap.price,
                  cardText,
                  total,
                });
                try {
                  await navigator.clipboard.writeText(link);
                  setCopied(true);
                } catch {
                  window.prompt(
                    lang === "ar" ? "انسخ رابط البوكس:" : "Copy the box link:",
                    link,
                  );
                }
              }}
              className="btn btn-outline rounded-full"
            >
              {copied
                ? lang === "ar"
                  ? "اتنسخ الرابط ✓"
                  : "Link copied ✓"
                : lang === "ar"
                  ? "🔗 شارك البوكس برابط"
                  : "🔗 Share this box"}
            </button>
            <a
              href={`https://wa.me/?text=${encodeURIComponent((lang === "ar" ? "شوف البوكس اللي ركّبته على هديّة 🎁 " : "Check the box I built on Hadiya 🎁 ") + shareLink({ name: result.name, emoji: result.emoji, items: visibleItems.map((item) => ({ name: item.name, price: item.price })), wrapPrice: wrap.price, cardText, total }))}`}
              target="_blank"
              rel="noreferrer"
              className="btn rounded-full bg-[#25D366] font-bold text-white hover:opacity-90"
            >
              <WhatsAppIcon className="h-5 w-5" />
              {lang === "ar" ? "ابعت واتساب" : "Send via WhatsApp"}
            </a>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-beige-dark pt-5">
            <span className="text-2xl font-black text-rose-dark">
              {B.total}: {total} {cur}
            </span>
            <button
              type="button"
              data-no-done
              onClick={() => {
                onAddToCart({
                  key: `custom-${result.name}-${total}${cardText.trim() ? `-card-${encodeMessage(cardText.trim())}` : ""}`,
                  name: `${result.name} (مخصص)`,
                  emoji: result.emoji,
                  price: total,
                  qty: 1,
                  // رسالة الكارت لازم تسافر مع الطلب عشان الأدمن يطبع الـ QR بتاعها
                  ...(cardText.trim() ? { cardText: cardText.trim() } : {}),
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
