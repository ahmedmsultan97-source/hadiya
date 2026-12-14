import { useEffect, useState } from "react";
import ProductImage from "../components/ProductImage";

// مناسبات ثابتة كل سنة + مناسبات هجرية محسوبة بالتقويم الإسلامي
function hijriDate(hijriMonth, hijriDay, now) {
  const fmt = new Intl.DateTimeFormat("en-u-ca-islamic", {
    day: "numeric",
    month: "numeric",
  });
  const d = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  for (let i = 0; i < 400; i++) {
    const parts = Object.fromEntries(
      fmt.formatToParts(d).map((p) => [p.type, Number(p.value)]),
    );
    if (parts.month === hijriMonth && parts.day === hijriDay)
      return new Date(d);
    d.setDate(d.getDate() + 1);
  }
  return d;
}
const OCCASIONS = [
  {
    id: "newyear",
    emoji: "🎆",
    ar: "رأس السنة",
    en: "New Year",
    month: 0,
    day: 1,
    season: null,
    hintAr: "بداية جديدة تستاهل هدية حلوة",
    hintEn: "A new beginning deserves a sweet gift",
  },
  {
    id: "valentine",
    emoji: "💘",
    ar: "عيد الحب",
    en: "Valentine's Day",
    month: 1,
    day: 14,
    season: "valentine",
    hintAr: "ورد وشوكولاتة وكلام من القلب",
    hintEn: "Flowers, chocolate and words from the heart",
  },
  {
    id: "ramadan",
    emoji: "🌙",
    ar: "رمضان",
    en: "Ramadan",
    hijri: [9, 1],
    season: "ramadan",
    hintAr: "قهوة وشوكولاتة وليالي رمضان الحلوة",
    hintEn: "Coffee, chocolate and sweet Ramadan nights",
  },
  {
    id: "eidfitr",
    emoji: "🎉",
    ar: "عيد الفطر",
    en: "Eid al-Fitr",
    hijri: [10, 1],
    season: "eid",
    hintAr: "هدايا العيدية والفرحة لكل العيلة",
    hintEn: "Eid gifts and joy for the whole family",
  },
  {
    id: "mothers",
    emoji: "💐",
    ar: "عيد الأم",
    en: "Mother's Day",
    month: 2,
    day: 21,
    season: null,
    hintAr: "ست الحبايب تستاهل أجمل هدية",
    hintEn: "Mom deserves the most beautiful gift",
  },
  {
    id: "eidadha",
    emoji: "🐑",
    ar: "عيد الأضحى",
    en: "Eid al-Adha",
    hijri: [12, 10],
    season: "eid",
    hintAr: "فرحة العيد الكبير ولمة العيلة",
    hintEn: "The big Eid joy and family gatherings",
  },
];

function nextDate(occ, now) {
  if (occ.hijri) return hijriDate(occ.hijri[0], occ.hijri[1], now);
  let d = new Date(now.getFullYear(), occ.month, occ.day);
  if (d <= now) d = new Date(now.getFullYear() + 1, occ.month, occ.day);
  return d;
}

const LABELS = {
  ar: {
    title: "🗓️ عدّاد المناسبات",
    sub: "أقرب المناسبات الجاية وهدايا جاهزة لكل واحدة — اطلب بدري واختار يوم التوصيل على المناسبة نفسها.",
    days: "يوم",
    hours: "ساعة",
    mins: "دقيقة",
    secs: "ثانية",
    approx: "تاريخ تقريبي",
    build: "ركّب هدية للمناسبة 🎁",
    shop: "شوف المتجر",
    today: "النهارده! 🎉",
  },
  en: {
    title: "🗓️ Occasion Countdown",
    sub: "The nearest occasions with ready gifts for each — order early and schedule delivery on the day itself.",
    days: "days",
    hours: "hrs",
    mins: "min",
    secs: "sec",
    approx: "Approximate date",
    build: "Build a gift for it 🎁",
    shop: "Browse the shop",
    today: "Today! 🎉",
  },
};

export default function Occasions({
  products = [],
  onSelectProduct,
  onStartBuilder,
  onGoShop,
  t,
  lang,
}) {
  const L = LABELS[lang] || LABELS.ar;
  const cur = t.shop.currency;
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const list = OCCASIONS.map((occ) => ({
    ...occ,
    date: nextDate(occ, now),
  })).sort((a, b) => a.date - b.date);

  const pName = (p) => (lang === "en" ? p.nameEn || p.name : p.name);

  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-center text-4xl font-black">{L.title}</h1>
      <p className="mx-auto mt-3 max-w-2xl text-center text-muted">{L.sub}</p>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {list.map((occ) => {
          const diff = Math.max(0, occ.date - now);
          const days = Math.floor(diff / 86400000);
          const hours = Math.floor((diff % 86400000) / 3600000);
          const mins = Math.floor((diff % 3600000) / 60000);
          const secs = Math.floor((diff % 60000) / 1000);
          const picks = occ.season
            ? products.filter((p) => p.season === occ.season).slice(0, 3)
            : products.filter((p) => p.bestSeller).slice(0, 3);
          const units = [
            { value: days, label: L.days },
            { value: hours, label: L.hours },
            { value: mins, label: L.mins },
            { value: secs, label: L.secs },
          ];
          return (
            <article key={occ.id} className="card bg-base-100 p-6 shadow-md">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-2xl font-extrabold">
                    {occ.emoji} {lang === "ar" ? occ.ar : occ.en}
                  </h2>
                  <p className="mt-1 text-sm text-muted">
                    {occ.date.toLocaleDateString(
                      lang === "ar" ? "ar-EG" : "en-EG",
                      {
                        weekday: "long",
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      },
                    )}
                    {occ.approx && ` (${L.approx})`}
                  </p>
                  <p className="mt-1 font-semibold text-rose-dark">
                    {lang === "ar" ? occ.hintAr : occ.hintEn}
                  </p>
                </div>
                {days === 0 && (
                  <span className="rounded-full bg-rose-dark px-3 py-1 font-bold text-white">
                    {L.today}
                  </span>
                )}
              </div>

              <div
                className="mt-5 grid grid-cols-4 gap-2 text-center"
                dir="ltr"
              >
                {units.map((u) => (
                  <div
                    key={u.label}
                    className="rounded-2xl bg-beige px-2 py-3 ring-1 ring-beige-dark"
                  >
                    <p className="text-2xl font-black text-rose-dark">
                      {u.value}
                    </p>
                    <p className="text-xs font-bold text-muted">{u.label}</p>
                  </div>
                ))}
              </div>

              {picks.length > 0 && (
                <div className="mt-5 grid grid-cols-3 gap-3">
                  {picks.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => onSelectProduct(p)}
                      className="card bg-beige p-2.5 text-start ring-1 ring-beige-dark transition hover:-translate-y-1"
                    >
                      <ProductImage
                        src={p.image}
                        emoji={p.emoji}
                        alt={pName(p)}
                        className="h-20 w-full rounded-xl"
                      />
                      <h3 className="mt-2 line-clamp-2 text-sm font-extrabold leading-snug">
                        {pName(p)}
                      </h3>
                      <p className="mt-0.5 font-black text-rose-dark">
                        {p.price} {cur}
                      </p>
                    </button>
                  ))}
                </div>
              )}

              <div className="mt-5 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={onStartBuilder}
                  className="btn btn-primary rounded-full"
                >
                  {L.build}
                </button>
                <button
                  type="button"
                  onClick={onGoShop}
                  className="btn btn-outline rounded-full"
                >
                  {L.shop}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}
