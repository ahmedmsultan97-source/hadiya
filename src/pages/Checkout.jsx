import { useState } from "react";
import { couponDiscount } from "../data/coupons";

export default function Checkout({
  cartItems,
  onPlaceOrder,
  onBackToCart,
  coupon,
  t,
  lang,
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
  const [form, setForm] = useState({
    name: "",
    phone: "",
    city: "القاهرة",
    address: "",
    payment: "عند الاستلام",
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
        </p>
      </main>
    );
  }

  const inputCls =
    "w-full rounded-2xl bg-white p-3.5 ring-1 ring-beige-dark outline-none focus:ring-rose";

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
          <select value={form.city} onChange={set("city")} className={inputCls}>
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
                  className="h-5 w-5 accent-rose-dark"
                />
                <span className={method.includes("قريبًا") ? "text-muted" : ""}>
                  {method.includes("قريبًا") ? K.cardSoon : K.cod}
                </span>
              </label>
            ))}
          </div>
        </section>

        <aside className="h-fit rounded-3xl bg-white/80 p-6 shadow-sm ring-1 ring-beige-dark md:col-span-2">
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
