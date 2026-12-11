// عرض تاريخ التوصيل المختار لو موجود في الطلب
function deliveryText(order) {
  if (!order.deliveryDate) return "";
  const d = new Date(order.deliveryDate + "T12:00:00").toLocaleDateString(
    "ar-EG",
    { weekday: "long", day: "numeric", month: "long" },
  );
  return `📅 التوصيل: ${d}${order.deliverySlot ? ` — ${order.deliverySlot}` : ""}`;
}

export default function Account({ orders, onGoShop, onTrack, t }) {
  const A = t.account;
  const cur = t.shop.currency;
  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-center text-4xl font-black">{A.title}</h1>

      <section className="mt-10 card bg-base-100 p-6 text-center shadow-md">
        <p className="text-5xl">🎁</p>
        <h2 className="mt-3 text-2xl font-extrabold">{A.welcome}</h2>
        <p className="mt-2 text-muted">{A.demoNote}</p>
      </section>

      <h2 className="mt-12 text-2xl font-extrabold">{A.ordersTitle}</h2>

      {orders.length === 0 ? (
        <div className="mt-6 card bg-base-100 p-10 text-center shadow-md">
          <p className="text-muted">{A.empty}</p>
          <button
            type="button"
            onClick={onGoShop}
            className="mt-5 rounded-full bg-rose-dark px-8 py-3 font-bold text-white transition hover:bg-rose"
          >
            {A.shopBtn}
          </button>
        </div>
      ) : (
        <div className="mt-6 space-y-4">
          {orders.map((order) => (
            <article
              key={order.number}
              className="card bg-base-100 p-6 shadow-md"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-lg font-black">
                  {A.orderNo(order.number)}
                </h3>
                <span className="rounded-full bg-gold px-3 py-1 text-sm font-bold text-white">
                  {t.statusMap[order.status] || order.status}
                </span>
              </div>
              <p className="mt-1 text-sm text-muted">
                {order.date} • {order.city} • {A.payment}: {order.payment}
                {deliveryText(order) && (
                  <>
                    <br />
                    {deliveryText(order)}
                  </>
                )}
              </p>
              <ul className="mt-4 space-y-1.5 text-muted">
                {order.items.map((item) => (
                  <li key={item.key} className="flex justify-between gap-2">
                    <span>
                      {item.emoji} {item.name} × {item.qty}
                    </span>
                    <span className="font-semibold text-ink">
                      {item.price * item.qty} {cur}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 flex justify-between border-t border-beige-dark pt-3 text-lg font-black">
                <span>{A.totalIncl}</span>
                <span className="text-rose-dark">
                  {order.total} {cur}
                </span>
              </p>
              {onTrack && (
                <button
                  type="button"
                  onClick={() => onTrack(order.number)}
                  className="btn btn-outline mt-4 rounded-full"
                >
                  📦 {t.track.trackBtn}
                </button>
              )}
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
