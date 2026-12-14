import { useState } from "react";

import { couponDiscount } from "../data/coupons";
import ProductImage from "../components/ProductImage";
import Confetti from "../components/Confetti";
import { todayISO } from "../data/displayValues";

// نصوص اختيار تاريخ التوصيل
const DELIVERY_LABELS = {
  ar: {
    title: "📅 ميعاد التوصيل",
    hint: "اطلب دلوقتي واختار يوم المناسبة — هنوصّل الهدية في اليوم اللي تختاره.",
    date: "يوم التوصيل",
    slot: "الوقت المناسب",
    slots: ["صباحًا (10ص – 2م)", "بعد الظهر (2م – 6م)", "مساءً (6م – 10م)"],
    arrives: (d) => `هيوصلك يوم ${d} 🎁`,
  },
  en: {
    title: "📅 Delivery date",
    hint: "Order now and pick the occasion day — we will deliver on the day you choose.",
    date: "Delivery day",
    slot: "Preferred time",
    slots: [
      "Morning (10am – 2pm)",
      "Afternoon (2pm – 6pm)",
      "Evening (6pm – 10pm)",
    ],
    arrives: (d) => `Arriving on ${d} 🎁`,
  },
};

const SLOT_VALUES = [
  "صباحًا (10ص – 2م)",
  "بعد الظهر (2م – 6م)",
  "مساءً (6م – 10م)",
];

// نصوص الإهداء المجهول
const ANON_LABELS = {
  ar: {
    title: "🕵️ إهداء مجهول",
    hint: "الهدية توصل من غير اسمك — لا على الكارت ولا على الفاتورة، والمفاجأة تكمل.",
    recipientName: "اسم اللي هيستلم الهدية",
    recipientPhone: "رقم موبايل المستلم",
    note: "هنوصّلها له مباشرة واسمك مش هيظهر خالص 🤫",
  },
  en: {
    title: "🕵️ Anonymous gifting",
    hint: "The gift arrives without your name — not on the card, not on the invoice.",
    recipientName: "Recipient's name",
    recipientPhone: "Recipient's mobile number",
    note: "We deliver straight to them and your name never shows 🤫",
  },
};

// طرق الدفع — الربط الحقيقي مع Paymob/فوري محتاج حساب تاجر وخادم،
// ودي الواجهة الجاهزة للربط: اختيار الطريقة وحفظ حالتها مع الطلب
const PAYMENT_METHODS = [
  {
    id: "cod",
    value: "عند الاستلام",
    ar: "💵 الدفع عند الاستلام",
    en: "💵 Cash on delivery",
  },
  {
    id: "card",
    value: "بطاقة بنكية (Paymob)",
    ar: "💳 بطاقة بنكية — Paymob",
    en: "💳 Bank card — Paymob",
  },
  {
    id: "fawry",
    value: "فوري",
    ar: "🏪 فوري — ادفع من أي منفذ",
    en: "🏪 Fawry — pay at any outlet",
  },
  {
    id: "wallet",
    value: "محفظة موبايل",
    ar: "📱 محفظة موبايل (فودافون كاش وغيرها)",
    en: "📱 Mobile wallet (Vodafone Cash etc.)",
  },
];
const PAY_LABELS = {
  ar: {
    cardNote:
      "هتتحول لصفحة دفع آمنة من Paymob تكمل فيها بيانات البطاقة. (تجريبي دلوقتي — الربط الحقيقي بعد فتح حساب تاجر)",
    fawryNote:
      "هنولّد لك كود مرجعي تدفع بيه في أي منفذ فوري خلال 48 ساعة، والطلب يفضل «بانتظار الدفع» لحد ما يوصلنا التأكيد.",
    walletPh: "رقم المحفظة (مثال: 010xxxxxxxx)",
    walletNote: "هيوصلك طلب تأكيد على موبايلك من المحفظة. (تجريبي دلوقتي)",
    fawryCode: "كود الدفع في فوري",
    paidDemo: "اتدفع (تجريبي) ✓",
    pendingFawry: "بانتظار دفع فوري ⏳",
  },
  en: {
    cardNote:
      "You will be redirected to a secure Paymob page to enter card details. (Demo for now — live after opening a merchant account)",
    fawryNote:
      "We generate a reference code to pay at any Fawry outlet within 48 hours; the order stays pending until payment confirms.",
    walletPh: "Wallet number (e.g. 010xxxxxxxx)",
    walletNote:
      "You will get a confirmation request on your phone. (Demo for now)",
    fawryCode: "Fawry payment code",
    paidDemo: "Paid (demo) ✓",
    pendingFawry: "Awaiting Fawry payment ⏳",
  },
};

// إضافات سريعة رخيصة تتزود بضغطة عند إتمام الشراء
const ADDON_IDS = [5, 20, 14, 16, 7, 11];
const ADDON_LABELS = {
  ar: { title: "إضافة لمسة أخيرة؟ ✨", add: "إضافة +", added: "تم ✓" },
  en: { title: "Add a finishing touch? ✨", add: "Add +", added: "Done ✓" },
};

// تاريخ بصيغة yyyy-mm-dd بعد عدد أيام من النهارده
function dateAfter(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

export default function Checkout({
  products = [],
  cartItems,
  onPlaceOrder,
  onBackToCart,
  onTrackOrder,
  onAddToCart,
  voucher,
  points = 0,
  usePoints,
  coupon,
  t,
  lang,
  userName = "",
  settings,
}) {
  const K = t.checkout;
  const cur = t.shop.currency;
  const cityValues = [
    "القاهرة",
    "الجيزة",
    "الإسكندرية",
    "المنصورة",
    "أسيوط",
    "مدينة أخرى",
  ];
  const L = DELIVERY_LABELS[lang] || DELIVERY_LABELS.ar;
  const [form, setForm] = useState({
    name: userName,
    phone: "",
    city: "القاهرة",
    address: "",
    payment: "عند الاستلام",
    deliveryDate: dateAfter(1),
    deliverySlot: SLOT_VALUES[0],
    anonymous: false,
    recipientName: "",
    recipientPhone: "",
    walletNumber: "",
  });
  const [orderNumber, setOrderNumber] = useState(null);
  const [placedOrder, setPlacedOrder] = useState(null);

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0,
  );
  const discount = couponDiscount(coupon, subtotal);
  const delivery =
    subtotal === 0 ||
    subtotal >= (settings?.freeThreshold ?? 1000) ||
    coupon?.type === "ship"
      ? 0
      : (settings?.deliveryFee ?? 60);
  const voucherUsed = voucher
    ? Math.min(voucher.balance, subtotal - discount)
    : 0;
  const pointsValue = usePoints
    ? Math.min(Math.floor(points / 100) * 50, subtotal - discount - voucherUsed)
    : 0;
  const pointsUsed = pointsValue > 0 ? (pointsValue / 50) * 100 : 0;
  const total = subtotal - discount - voucherUsed - pointsValue + delivery;

  const set = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  const canSubmit =
    form.name.trim() &&
    form.phone.trim() &&
    form.address.trim() &&
    cartItems.length > 0 &&
    (!form.anonymous ||
      (form.recipientName.trim() && form.recipientPhone.trim())) &&
    (form.payment !== "محفظة موبايل" || form.walletNumber.trim().length >= 10);

  const submit = () => {
    const number = Math.floor(100000 + Math.random() * 900000);
    const order = {
      number,
      items: cartItems,
      total,
      name: form.name,
      phone: form.phone,
      city: form.city,
      address: form.address,
      payment: form.payment,
      paymentStatus:
        form.payment === "فوري"
          ? "بانتظار الدفع (فوري)"
          : form.payment === "عند الاستلام"
            ? "الدفع عند الاستلام"
            : "مدفوع (تجريبي)",
      fawryCode:
        form.payment === "فوري"
          ? String(Math.floor(100000000 + Math.random() * 900000000))
          : null,
      walletNumber: form.payment === "محفظة موبايل" ? form.walletNumber : "",
      deliveryDate: form.deliveryDate,
      deliverySlot: form.deliverySlot,
      anonymous: form.anonymous,
      recipientName: form.anonymous ? form.recipientName : "",
      recipientPhone: form.anonymous ? form.recipientPhone : "",
      coupon: coupon ? coupon.code : null,
      discount,
      voucherCode: voucher ? voucher.code : null,
      voucherUsed,
      pointsUsed,
      date: todayISO(),
      status: K.statusNew,
    };
    setOrderNumber(number);
    setPlacedOrder(order);
    onPlaceOrder(order);
  };

  if (orderNumber) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-20 text-center">
        <Confetti />
        <p className="text-6xl">🎉</p>
        <h1 className="mt-4 text-3xl font-black">
          {K.successTitle(form.name.split(" ")[0])}
        </h1>
        <p className="mt-3 text-lg text-muted">
          {K.orderNo}:{" "}
          <span className="font-black text-rose-dark">#{orderNumber}</span>
          <br />
          {K.successText(form.phone)}
          {form.payment === "عند الاستلام" && K.codNote}
          <br />
          {placedOrder?.fawryCode && (
            <>
              <br />
              <span className="font-black">
                {PAY_LABELS[lang].fawryCode}:{" "}
                <span dir="ltr">{placedOrder.fawryCode}</span>
              </span>
              <br />
              <span className="font-bold text-gold">
                {PAY_LABELS[lang].pendingFawry}
              </span>
            </>
          )}
          {placedOrder && placedOrder.paymentStatus === "مدفوع (تجريبي)" && (
            <>
              <br />
              <span className="font-bold text-green-600">
                {PAY_LABELS[lang].paidDemo}
              </span>
            </>
          )}
          <span className="font-bold text-rose-dark">
            {L.arrives(
              new Date(form.deliveryDate + "T12:00:00").toLocaleDateString(
                lang === "ar" ? "ar-EG" : "en-GB",
                { weekday: "long", day: "numeric", month: "long" },
              ),
            )}{" "}
            — {L.slots[SLOT_VALUES.indexOf(form.deliverySlot)]}
          </span>
        </p>
        {onTrackOrder && (
          <button
            type="button"
            onClick={() => onTrackOrder(orderNumber)}
            className="btn btn-primary mt-8 rounded-full"
          >
            📦 {t.track.trackBtn}
          </button>
        )}
      </main>
    );
  }

  const inputCls = "input input-bordered w-full rounded-2xl text-base";
  const selectCls = "select select-bordered w-full rounded-2xl text-base";

  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <button
        type="button"
        onClick={onBackToCart}
        className="font-bold text-rose-dark hover:underline"
      >
        {K.back}
      </button>
      <h1 className="mt-4 text-center text-4xl font-black">{K.title}</h1>

      <div className="mt-10 grid gap-8 md:grid-cols-5">
        <section className="space-y-4 md:col-span-3">
          <input
            value={form.name}
            onChange={set("name")}
            placeholder={K.namePh}
            className={inputCls}
          />
          <input
            value={form.phone}
            onChange={set("phone")}
            placeholder={K.phonePh}
            className={inputCls}
            dir="rtl"
          />
          <select
            value={form.city}
            onChange={set("city")}
            className={selectCls}
          >
            {cityValues.map((c, i) => (
              <option key={c} value={c}>
                {K.cities[i]}
              </option>
            ))}
          </select>
          <textarea
            value={form.address}
            onChange={set("address")}
            placeholder={K.addressPh}
            rows={3}
            className={inputCls}
          />

          <div className="card bg-base-100 p-5 shadow-md">
            <p className="font-extrabold">{L.title}</p>
            <p className="mt-1 text-sm text-muted">{L.hint}</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block font-bold">{L.date}</span>
                <input
                  type="date"
                  value={form.deliveryDate}
                  min={dateAfter(1)}
                  max={dateAfter(60)}
                  onChange={set("deliveryDate")}
                  className={inputCls}
                />
              </label>
              <label className="block">
                <span className="mb-1.5 block font-bold">{L.slot}</span>
                <select
                  value={form.deliverySlot}
                  onChange={set("deliverySlot")}
                  className={selectCls}
                >
                  {SLOT_VALUES.map((slot, i) => (
                    <option key={slot} value={slot}>
                      {L.slots[i]}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          <div className="card bg-base-100 p-5 shadow-md">
            <label className="flex cursor-pointer items-center justify-between gap-3">
              <span className="font-extrabold">{ANON_LABELS[lang].title}</span>
              <input
                type="checkbox"
                checked={form.anonymous}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, anonymous: e.target.checked }))
                }
                className="toggle toggle-primary"
              />
            </label>
            <p className="mt-1 text-sm text-muted">{ANON_LABELS[lang].hint}</p>
            {form.anonymous && (
              <div className="mt-4 space-y-3">
                <input
                  value={form.recipientName}
                  onChange={set("recipientName")}
                  placeholder={ANON_LABELS[lang].recipientName}
                  className={inputCls}
                />
                <input
                  value={form.recipientPhone}
                  onChange={set("recipientPhone")}
                  placeholder={ANON_LABELS[lang].recipientPhone}
                  className={inputCls}
                  dir="rtl"
                />
                <p className="text-sm font-bold text-rose-dark">
                  {ANON_LABELS[lang].note}
                </p>
              </div>
            )}
          </div>

          <div className="card bg-base-100 p-5 shadow-md">
            <p className="font-extrabold">{K.paymentLabel}</p>
            <div className="mt-3 space-y-2">
              {PAYMENT_METHODS.map((method) => (
                <label
                  key={method.id}
                  className="flex cursor-pointer items-center gap-3 font-semibold"
                >
                  <input
                    type="radio"
                    name="payment"
                    checked={form.payment === method.value}
                    onChange={() =>
                      setForm((prev) => ({ ...prev, payment: method.value }))
                    }
                    className="radio radio-primary"
                  />
                  <span>{lang === "ar" ? method.ar : method.en}</span>
                </label>
              ))}
            </div>
            {form.payment === "بطاقة بنكية (Paymob)" && (
              <p className="mt-3 rounded-2xl bg-beige p-3 text-sm font-semibold text-muted">
                {PAY_LABELS[lang].cardNote}
              </p>
            )}
            {form.payment === "فوري" && (
              <p className="mt-3 rounded-2xl bg-beige p-3 text-sm font-semibold text-muted">
                {PAY_LABELS[lang].fawryNote}
              </p>
            )}
            {form.payment === "محفظة موبايل" && (
              <div className="mt-3">
                <input
                  value={form.walletNumber}
                  onChange={set("walletNumber")}
                  placeholder={PAY_LABELS[lang].walletPh}
                  className={inputCls}
                  dir="rtl"
                />
                <p className="mt-2 text-sm font-semibold text-muted">
                  {PAY_LABELS[lang].walletNote}
                </p>
              </div>
            )}
          </div>
        </section>

        <aside className="card h-fit bg-base-100 p-6 shadow-md md:col-span-2">
          <h2 className="text-xl font-extrabold">{K.summary}</h2>
          <ul className="mt-4 space-y-2 text-muted">
            {cartItems.map((item) => (
              <li key={item.key} className="flex justify-between gap-2">
                <span>
                  {item.name} × {item.qty}
                </span>
                <span className="font-semibold text-ink">
                  {item.price * item.qty} {cur}
                </span>
              </li>
            ))}
          </ul>
          {discount > 0 && (
            <p className="mt-4 flex justify-between font-bold text-rose-dark">
              <span>{K.discount(coupon.code)}</span>
              <span>
                − {discount} {cur}
              </span>
            </p>
          )}
          {voucherUsed > 0 && (
            <p className="mt-4 flex justify-between font-bold text-rose-dark">
              <span>
                {lang === "ar" ? "كارت الإهداء" : "Gift voucher"} (
                {voucher.code})
              </span>
              <span>
                − {voucherUsed} {cur}
              </span>
            </p>
          )}
          {pointsValue > 0 && (
            <p className="mt-4 flex justify-between font-bold text-rose-dark">
              <span>
                {lang === "ar" ? "نقاط الولاء ⭐" : "Loyalty points ⭐"}
              </span>
              <span>
                − {pointsValue} {cur}
              </span>
            </p>
          )}
          <p className="mt-4 flex justify-between border-t border-beige-dark pt-3">
            <span>{K.delivery}</span>
            <span className="font-bold">
              {delivery === 0 ? K.free : `${delivery} ${cur}`}
            </span>
          </p>
          <p className="mt-2 flex justify-between text-xl font-black">
            <span>{K.total}</span>
            <span className="text-rose-dark">
              {total} {cur}
            </span>
          </p>
          <button
            type="button"
            disabled={!canSubmit}
            onClick={submit}
            className="btn btn-primary mt-6 w-full rounded-full"
          >
            {K.confirm}
          </button>
          {!canSubmit && (
            <p className="mt-2 text-center text-sm text-muted">{K.fillHint}</p>
          )}

          {/* إضافات سريعة */}
          <div className="mt-6 border-t border-beige-dark pt-5">
            <h3 className="font-extrabold">{ADDON_LABELS[lang].title}</h3>
            <div className="mt-3 space-y-2">
              {products
                .filter((p) => ADDON_IDS.includes(p.id))
                .slice(0, 4)
                .map((p) => {
                  const inCart = cartItems.some(
                    (item) => item.key === `product-${p.id}`,
                  );
                  return (
                    <div
                      key={p.id}
                      className="flex items-center gap-3 rounded-2xl bg-beige p-2.5 ring-1 ring-beige-dark"
                    >
                      <ProductImage
                        src={p.image}
                        emoji={p.emoji}
                        alt={lang === "en" ? p.nameEn || p.name : p.name}
                        className="h-11 w-11 shrink-0 rounded-xl"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-bold">
                          {lang === "en" ? p.nameEn || p.name : p.name}
                        </span>
                        <span className="text-sm font-black text-rose-dark">
                          {p.price} {cur}
                        </span>
                      </span>
                      <button
                        type="button"
                        disabled={inCart}
                        onClick={() =>
                          onAddToCart({
                            key: `product-${p.id}`,
                            name: p.name,
                            emoji: p.emoji,
                            price: p.price,
                            qty: 1,
                          })
                        }
                        className="shrink-0 rounded-full bg-gold px-4 py-1.5 font-bold text-white transition hover:opacity-90 disabled:bg-beige-dark disabled:text-muted"
                      >
                        {inCart
                          ? ADDON_LABELS[lang].added
                          : ADDON_LABELS[lang].add}
                      </button>
                    </div>
                  );
                })}
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
