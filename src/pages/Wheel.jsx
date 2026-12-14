import { useState } from "react";
import Confetti from "../components/Confetti";

// عجلة الحظ — لفة واحدة في اليوم لكل عميل، والجايزة كوبون يشتغل في السلة
const PRIZES = [
  {
    id: "off10",
    ar: "خصم 10%",
    en: "10% off",
    code: "HADIYA10",
    color: "#C96F7F",
  },
  {
    id: "ship",
    ar: "توصيل مجاني",
    en: "Free delivery",
    code: "FREESHIP",
    color: "#C9A227",
  },
  {
    id: "off50",
    ar: "خصم 50 ج",
    en: "50 EGP off",
    code: "WELCOME50",
    color: "#D98A9E",
  },
  { id: "off5", ar: "خصم 5%", en: "5% off", code: "WHEEL5", color: "#8E4A5B" },
  {
    id: "points",
    ar: "100 نقطة ⭐",
    en: "100 points ⭐",
    points: 100,
    color: "#E2A0B1",
  },
  { id: "try", ar: "حظ أوفر 🍀", en: "Better luck 🍀", color: "#7A6A62" },
];

const LABELS = {
  ar: {
    title: "🎡 عجلة الحظ",
    sub: "لفّ العجلة مرة كل يوم واكسب خصم أو توصيل مجاني أو نقاط ولاء!",
    spin: "لفّ العجلة 🎡",
    spinning: "بتلف… 🍀",
    won: (p) => `مبروك! كسبت: ${p} 🎉`,
    codeHint: (code) => `استخدم الكود ده في السلة: ${code}`,
    pointsHint: "النقاط اتضافت لرصيدك في «حسابي» ⭐",
    tryAgain: "حظ أوفر بكرة 🍀",
    already: "لفّيت النهارده خلاص — ارجع بكرة للفة جديدة 🎡",
    yourPrize: (p) => `جايزة النهارده: ${p}`,
  },
  en: {
    title: "🎡 Wheel of Fortune",
    sub: "Spin once a day and win a discount, free delivery, or loyalty points!",
    spin: "Spin the wheel 🎡",
    spinning: "Spinning… 🍀",
    won: (p) => `Congrats! You won: ${p} 🎉`,
    codeHint: (code) => `Use this code in your cart: ${code}`,
    pointsHint: "Points added to your balance in My Account ⭐",
    tryAgain: "Better luck tomorrow 🍀",
    already: "You already spun today — come back tomorrow 🎡",
    yourPrize: (p) => `Today’s prize: ${p}`,
  },
};

export default function Wheel({ lang, lastSpin, onSpin, couponsList = [] }) {
  // الجايزة مربوطة بكوبونات الداشبورد: لو الكود اتحذف تتحول لنقاط، ولو قيمته اتعدلت يتعدل اسمها
  const prizes = PRIZES.map((prize) => {
    if (!prize.code) return prize;
    const coupon = couponsList.find((c) => c.code === prize.code);
    if (!coupon)
      return {
        ...prize,
        code: undefined,
        points: 100,
        ar: "100 نقطة ⭐",
        en: "100 points ⭐",
      };
    if (coupon.type === "percent")
      return {
        ...prize,
        ar: `خصم ${coupon.value}%`,
        en: `${coupon.value}% off`,
      };
    if (coupon.type === "fixed")
      return {
        ...prize,
        ar: `خصم ${coupon.value} ج`,
        en: `${coupon.value} EGP off`,
      };
    return prize;
  });
  const L = LABELS[lang] || LABELS.ar;
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState(null);
  const today = new Date().toISOString().slice(0, 10);
  const spunToday = lastSpin?.date === today;
  const segment = 360 / prizes.length;

  const spin = () => {
    if (spinning || spunToday) return;
    const index = Math.floor(Math.random() * prizes.length);
    const prize = prizes[index];
    // العجلة تلف 5 لفات وتقف والسهم فوق على الجايزة
    const target = 360 * 5 + (360 - index * segment - segment / 2);
    setSpinning(true);
    setResult(null);
    setRotation((prev) => prev - (prev % 360) + target);
    setTimeout(() => {
      setSpinning(false);
      setResult(prize);
      onSpin(prize);
    }, 4200);
  };

  const prizeLabel = (p) => (lang === "ar" ? p.ar : p.en);

  return (
    <main className="mx-auto max-w-2xl px-4 py-12 text-center">
      <h1 className="text-4xl font-black">{L.title}</h1>
      <p className="mt-3 text-muted">{L.sub}</p>

      <div className="relative mx-auto mt-10 h-80 w-80 max-w-full">
        <div className="absolute left-1/2 top-0 z-10 -translate-x-1/2 text-4xl drop-shadow">
          🔻
        </div>
        <svg
          viewBox="0 0 200 200"
          className="h-full w-full drop-shadow-xl"
          style={{
            transform: `rotate(${rotation}deg)`,
            transition: spinning
              ? "transform 4.2s cubic-bezier(0.12, 0.8, 0.08, 1)"
              : "none",
          }}
        >
          {prizes.map((prize, i) => {
            const start = (i * segment - 90) * (Math.PI / 180);
            const end = ((i + 1) * segment - 90) * (Math.PI / 180);
            const x1 = 100 + 98 * Math.cos(start);
            const y1 = 100 + 98 * Math.sin(start);
            const x2 = 100 + 98 * Math.cos(end);
            const y2 = 100 + 98 * Math.sin(end);
            const mid = (i * segment + segment / 2 - 90) * (Math.PI / 180);
            const tx = 100 + 64 * Math.cos(mid);
            const ty = 100 + 64 * Math.sin(mid);
            return (
              <g key={prize.id}>
                <path
                  d={`M100 100 L${x1} ${y1} A98 98 0 0 1 ${x2} ${y2} Z`}
                  fill={prize.color}
                  stroke="#F7F0E6"
                  strokeWidth="2"
                />
                <text
                  x={tx}
                  y={ty}
                  fill="#fff"
                  fontSize="10"
                  fontWeight="800"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  transform={`rotate(${i * segment + segment / 2} ${tx} ${ty})`}
                >
                  {prizeLabel(prize)}
                </text>
              </g>
            );
          })}
          <circle
            cx="100"
            cy="100"
            r="18"
            fill="#F7F0E6"
            stroke="#C9A227"
            strokeWidth="3"
          />
          <text x="100" y="104" textAnchor="middle" fontSize="16">
            🎁
          </text>
        </svg>
      </div>

      {result && result.id !== "try" && <Confetti />}
      {result && (
        <div className="mx-auto mt-8 max-w-md rounded-3xl bg-base-100 p-5 shadow-md">
          <p className="text-xl font-black text-rose-dark">
            {result.id === "try" ? L.tryAgain : L.won(prizeLabel(result))}
          </p>
          {result.code && (
            <p className="mt-2 font-bold" dir="auto">
              {L.codeHint(result.code)}
            </p>
          )}
          {result.points && <p className="mt-2 font-bold">{L.pointsHint}</p>}
        </div>
      )}

      {spunToday && !result && (
        <div className="mx-auto mt-8 max-w-md rounded-3xl bg-base-100 p-5 shadow-md">
          <p className="font-bold">{L.already}</p>
          {lastSpin.prize && (
            <p className="mt-1 font-black text-rose-dark">
              {L.yourPrize(prizeLabel(lastSpin.prize))}
            </p>
          )}
          {lastSpin.prize?.code && (
            <p className="mt-1 font-bold" dir="auto">
              {L.codeHint(lastSpin.prize.code)}
            </p>
          )}
        </div>
      )}

      <button
        type="button"
        onClick={spin}
        disabled={spinning || spunToday}
        className="btn btn-primary btn-lg mt-8 rounded-full disabled:opacity-50"
      >
        {spinning ? L.spinning : L.spin}
      </button>
    </main>
  );
}
