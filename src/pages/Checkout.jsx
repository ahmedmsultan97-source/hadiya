import { useState } from "react";

import { couponDiscount } from "../data/coupons";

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

// تاريخ بصيغة yyyy-mm-dd بعد عدد أيام من النهارده
function dateAfter(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

export default function Checkout({
  cartItems,
  onPlaceOrder,
  onBackToCart,
  onTrackOrder,
  coupon,
  t,
  lang,
  userName = "",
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
  });
  const [orderNumber, setOrderNumber] = useState(null);

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0,
  );
  const discount = couponDiscount(coupon, subtotal);
  const delivery =
    subtotal === 0 || subtotal >= 1000 || coupon?.type === "ship" ? 0 : 60;
  const total = subtotal - discount + delivery;

  const set = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  const canSubmit =
    form.name.trim() &&
    form.phone.trim() &&
    form.address.trim() &&
    cartItems.length > 0;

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
      deliveryDate: form.deliveryDate,
      deliverySlot: form.deliverySlot,
      coupon: coupon ? coupon.code : null,
      discount,
      date: new Date().toLocaleDateString("ar-EG"),
      status: K.statusNew,
    };
    setOrderNumber(number);
    onPlaceOrder(order);
  };

  if (orderNumber) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-20 text-center">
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

          <div className="space-y-2">
            <p className="font-extrabold">{K.paymentLabel}</p>
            {["عند الاستلام", "بطاقة بنكية (قريبًا)"].map((method) => (
              <label
                key={method}
                className="flex cursor-pointer items-center gap-3 font-semibold"
              >
                <input
                  type="radio"
                  name="payment"
                  checked={form.payment === method}
                  onChange={() =>
                    setForm((prev) => ({ ...prev, payment: method }))
                  }
                  disabled={method.includes("قريبًا")}
                  className="radio radio-primary"
                />
                <span className={method.includes("قريبًا") ? "text-muted" : ""}>
                  {method.includes("قريبًا") ? K.cardSoon : K.cod}
                </span>
              </label>
            ))}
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
        </aside>
      </div>
    </main>
  );
}
