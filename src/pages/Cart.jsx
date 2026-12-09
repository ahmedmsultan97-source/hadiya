import { useState } from "react";
import { findCoupon, couponDiscount, couponError } from "../data/coupons";

export default function Cart({
  cartItems,
  onUpdateQty,
  onRemove,
  onCheckout,
  onContinueShopping,
  coupon,
  onSetCoupon,
  t,
}) {
  const C = t.cart;
  const cur = t.shop.currency;
  const [code, setCode] = useState("");
  const [msg, setMsg] = useState("");

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.qty,
    0,
  );
  const discount = couponDiscount(coupon, subtotal);
  const delivery =
    subtotal === 0 || subtotal >= 1000 || coupon?.type === "ship" ? 0 : 60;
  const total = subtotal - discount + delivery;

  const applyCoupon = () => {
    const found = findCoupon(code);
    const err = couponError(found, subtotal);
    if (err) {
      setMsg(err);
      return;
    }
    onSetCoupon(found);
    setMsg("");
  };

  if (cartItems.length === 0) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-20 text-center">
        <p className="text-6xl">🛒</p>
        <h1 className="mt-4 text-3xl font-black">{C.emptyTitle}</h1>
        <p className="mt-2 text-muted">{C.emptySub}</p>
        <button
          type="button"
          onClick={onContinueShopping}
          className="mt-7 rounded-full bg-rose-dark px-8 py-3 font-bold text-white transition hover:bg-rose"
        >
          {C.continueBtn}
        </button>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-center text-4xl font-black">{C.title}</h1>

      <div className="mt-10 space-y-4">
        {cartItems.map((item) => (
          <div
            key={item.key}
            className="flex flex-wrap items-center gap-4 rounded-3xl bg-white/80 p-5 shadow-sm ring-1 ring-beige-dark"
          >
            <span className="text-4xl">{item.emoji}</span>
            <div className="min-w-40 flex-1">
              <h3 className="font-extrabold">{item.name}</h3>
              <p className="text-sm text-muted">{C.perItem(item.price)}</p>
            </div>
            <div className="flex items-center gap-3 rounded-full bg-beige px-3 py-1.5 ring-1 ring-beige-dark">
              <button
                type="button"
                onClick={() => onUpdateQty(item.key, -1)}
                className="text-xl font-black text-rose-dark"
              >
                −
              </button>
              <span className="min-w-6 text-center font-black">{item.qty}</span>
              <button
                type="button"
                onClick={() => onUpdateQty(item.key, 1)}
                className="text-xl font-black text-rose-dark"
              >
                +
              </button>
            </div>
            <span className="min-w-24 text-lg font-black text-rose-dark">
              {item.price * item.qty} {cur}
            </span>
            <button
              type="button"
              onClick={() => onRemove(item.key)}
              className="font-bold text-muted transition hover:text-rose-dark"
            >
              {C.remove}
            </button>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-3xl bg-white/80 p-6 shadow-sm ring-1 ring-beige-dark">
        {/* كوبون الخصم */}
        {coupon ? (
          <p className="mb-4 flex items-center justify-between rounded-2xl bg-beige p-3 font-bold">
            <span>
              🎟️ {coupon.code} — {coupon.label}
            </span>
            <button
              type="button"
              onClick={() => onSetCoupon(null)}
              className="text-rose-dark hover:underline"
            >
              {C.removeCoupon}
            </button>
          </p>
        ) : (
          <div className="mb-4">
            <div className="flex gap-2">
              <input
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder={C.couponPh}
                className="flex-1 rounded-full bg-white p-3 ring-1 ring-beige-dark outline-none focus:ring-rose"
              />
              <button
                type="button"
                onClick={applyCoupon}
                className="rounded-full bg-gold px-6 py-3 font-bold text-white transition hover:opacity-90"
              >
                {C.apply}
              </button>
            </div>
            {msg && (
              <p className="mt-2 text-sm font-semibold text-rose-dark">{msg}</p>
            )}
          </div>
        )}
        <p className="flex justify-between">
          <span>{C.subtotal}</span>
          <span className="font-bold">
            {subtotal} {cur}
          </span>
        </p>
        {discount > 0 && (
          <p className="mt-2 flex justify-between font-bold text-rose-dark">
            <span>{C.couponDiscount}</span>
            <span>
              − {discount} {cur}
            </span>
          </p>
        )}
        <p className="mt-2 flex justify-between">
          <span>{C.delivery}</span>
          <span className="font-bold">
            {delivery === 0 ? C.free : `${delivery} ${cur}`}
          </span>
        </p>
        {delivery > 0 && (
          <p className="mt-1 text-sm text-muted">{C.freeNote}</p>
        )}
        <p className="mt-4 flex justify-between border-t border-beige-dark pt-4 text-xl font-black">
          <span>{C.total}</span>
          <span className="text-rose-dark">
            {total} {cur}
          </span>
        </p>
        <button
          type="button"
          onClick={onCheckout}
          className="btn btn-primary btn-lg mt-6 w-full rounded-full"
        >
          {C.checkoutBtn}
        </button>
      </div>
    </main>
  );
}
