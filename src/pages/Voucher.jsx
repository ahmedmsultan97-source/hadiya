import { useState } from "react";
import WhatsAppIcon from "../components/WhatsAppIcon";

const AMOUNTS = [300, 500, 1000, 2000];

const LABELS = {
  ar: {
    title: "🎟️ كارت إهداء",
    sub: "مش عارف تختار؟ اهدي كارت بمبلغ، واللي بتحبه يختار هديته بنفسه من «هديّة».",
    amount: "اختار المبلغ",
    to: "اسم اللي هتهديه الكارت",
    buy: "اشتري الكارت",
    yours: "كروتك",
    code: "كود الكارت",
    balance: "الرصيد",
    used: "اتستخدم ✓",
    send: "ابعت الكارت واتساب",
    copy: "انسخ الكود",
    copied: "اتنسخ ✓",
    note: "الكود بيشتغل في السلة عند الشراء — اكتبه في خانة كارت الإهداء وهيتخصم من الإجمالي.",
    empty: "لسه ما اشتريتش كروت إهداء.",
  },
  en: {
    title: "🎟️ Gift Voucher",
    sub: "Can't decide? Gift a voucher and let them pick their own gift from Hadiya.",
    amount: "Choose the amount",
    to: "Recipient's name",
    buy: "Buy the voucher",
    yours: "Your vouchers",
    code: "Voucher code",
    balance: "Balance",
    used: "Used ✓",
    send: "Send via WhatsApp",
    copy: "Copy code",
    copied: "Copied ✓",
    note: "The code works in the cart — enter it in the gift voucher field to deduct it from the total.",
    empty: "No gift vouchers yet.",
  },
};

export default function Voucher({ vouchers, onBuy, t, lang }) {
  const L = LABELS[lang];
  const cur = t.shop.currency;
  const [amount, setAmount] = useState(500);
  const [to, setTo] = useState("");
  const [copied, setCopied] = useState("");
  const [pay, setPay] = useState("");
  const [wallet, setWallet] = useState("");
  const [payError, setPayError] = useState("");
  const PAY =
    lang === "ar"
      ? [
          ["card", "💳 بطاقة بنكية"],
          ["fawry", "🧾 فوري"],
          ["wallet", "📱 محفظة موبايل"],
        ]
      : [
          ["card", "💳 Bank card"],
          ["fawry", "🧾 Fawry"],
          ["wallet", "📱 Mobile wallet"],
        ];

  return (
    <main className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-center text-4xl font-black">{L.title}</h1>
      <p className="mt-3 text-center text-muted">{L.sub}</p>

      <section className="card mt-10 bg-base-100 p-6 shadow-md md:p-8">
        <h2 className="text-xl font-extrabold">{L.amount}</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {AMOUNTS.map((a) => (
            <button
              key={a}
              type="button"
              onClick={() => setAmount(a)}
              className={`rounded-full px-6 py-3 text-lg font-black ring-1 transition ${
                amount === a
                  ? "bg-gold text-white ring-gold"
                  : "bg-white/80 text-ink ring-beige-dark hover:text-rose-dark"
              }`}
            >
              {a} {cur}
            </button>
          ))}
        </div>
        <input
          value={to}
          onChange={(e) => setTo(e.target.value)}
          placeholder={L.to}
          className="input input-bordered mt-5 w-full rounded-2xl text-base"
        />
        <h2 className="mt-6 text-xl font-extrabold">
          {lang === "ar" ? "الدفع" : "Payment"}
        </h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {PAY.map(([value, label]) => (
            <button
              key={value}
              type="button"
              onClick={() => setPay(value)}
              className={`rounded-full px-5 py-2.5 font-bold ring-1 transition ${pay === value ? "bg-rose-dark text-white ring-rose-dark" : "bg-white/80 text-ink ring-beige-dark hover:text-rose-dark"}`}
            >
              {label}
            </button>
          ))}
        </div>
        {pay === "wallet" && (
          <input
            value={wallet}
            onChange={(e) => setWallet(e.target.value)}
            placeholder={lang === "ar" ? "رقم المحفظة" : "Wallet number"}
            className="input input-bordered mt-3 w-full rounded-2xl"
          />
        )}
        {payError && (
          <p className="mt-3 font-bold text-rose-dark">{payError}</p>
        )}
        <button
          type="button"
          onClick={() => {
            if (!pay) {
              setPayError(
                lang === "ar"
                  ? "اختار طريقة الدفع الأول — الكارت بيتصدر بعد الدفع 💳"
                  : "Choose a payment method first — the voucher is issued after payment 💳",
              );
              return;
            }
            if (pay === "wallet" && wallet.replace(/\D/g, "").length < 10) {
              setPayError(
                lang === "ar"
                  ? "اكتب رقم محفظة صحيح (10 أرقام على الأقل) 📱"
                  : "Enter a valid wallet number (at least 10 digits) 📱",
              );
              return;
            }
            setPayError("");
            onBuy(amount, to.trim(), pay);
            setTo("");
          }}
          className="btn btn-primary btn-lg mt-5 w-full rounded-full"
        >
          {L.buy} — {amount} {cur}
        </button>
        <p className="mt-3 text-center text-sm text-muted">{L.note}</p>
      </section>

      <section className="mt-10">
        <h2 className="text-2xl font-extrabold">{L.yours}</h2>
        {vouchers.length === 0 ? (
          <p className="mt-4 text-muted">{L.empty}</p>
        ) : (
          <div className="mt-5 space-y-4">
            {vouchers.map((v) => (
              <article
                key={v.code}
                className="card bg-linear-to-l from-rose-dark to-gold p-6 text-white shadow-md"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-bold opacity-90">{L.code}</p>
                    <p className="text-2xl font-black tracking-wider" dir="ltr">
                      {v.code}
                    </p>
                    {v.to && <p className="mt-1 font-semibold">🎁 {v.to}</p>}
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-bold opacity-90">{L.balance}</p>
                    <p className="text-3xl font-black">
                      {v.balance} {cur}
                    </p>
                    {v.balance === 0 && <p className="font-bold">{L.used}</p>}
                  </div>
                </div>
                {v.balance > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={async () => {
                        try {
                          await navigator.clipboard.writeText(v.code);
                          setCopied(v.code);
                        } catch {
                          window.prompt(L.code, v.code);
                        }
                      }}
                      className="btn btn-sm rounded-full bg-white font-bold text-rose-dark hover:bg-beige"
                    >
                      {copied === v.code ? L.copied : L.copy}
                    </button>
                    <a
                      href={`https://wa.me/?text=${encodeURIComponent(lang === "ar" ? `🎁 عندك كارت إهداء من «هديّة» بقيمة ${v.balance} ج! الكود: ${v.code} — استخدمه في السلة وانت بتشتري.` : `🎁 You have a Hadiya gift voucher worth ${v.balance} EGP! Code: ${v.code}`)}`}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-sm rounded-full bg-[#25D366] font-bold text-white hover:opacity-90"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      {L.send}
                    </a>
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
