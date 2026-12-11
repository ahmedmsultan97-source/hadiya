import { products } from "../data/products";

const STATUSES = ["جديد — بيتم تجهيزه", "تم الشحن", "تم التوصيل", "ملغي"];

// عرض تاريخ التوصيل المختار لو موجود في الطلب
function deliveryText(order) {
  if (!order.deliveryDate) return "";
  const d = new Date(order.deliveryDate + "T12:00:00").toLocaleDateString(
    "ar-EG",
    { weekday: "long", day: "numeric", month: "long" },
  );
  return `📅 التوصيل: ${d}${order.deliverySlot ? ` — ${order.deliverySlot}` : ""}`;
}

export default function Admin({ orders, reviews, onUpdateOrderStatus, t }) {
  const D = t.admin;
  const cur = t.shop.currency;
  const revenue = orders
    .filter((o) => o.status !== "ملغي")
    .reduce((sum, o) => sum + o.total, 0);
  const reviewsCount = Object.values(reviews).reduce(
    (sum, list) => sum + list.length,
    0,
  );

  const stats = [
    { label: D.ordersCount, value: orders.length, icon: "📦" },
    { label: D.revenue, value: `${revenue} ${cur}`, icon: "💰" },
    { label: D.productsCount, value: products.length, icon: "🛍️" },
    { label: D.reviewsCount, value: reviewsCount, icon: "⭐" },
  ];

  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-center text-4xl font-black">{D.title}</h1>
      <p className="mt-3 text-center text-muted">{D.demoNote}</p>

      <div className="stats stats-vertical mt-10 w-full bg-base-100 shadow md:stats-horizontal">
        {stats.map((stat) => (
          <div key={stat.label} className="stat place-items-center">
            <div className="stat-figure text-3xl">{stat.icon}</div>
            <div className="stat-title">{stat.label}</div>
            <div className="stat-value text-primary">{stat.value}</div>
          </div>
        ))}
      </div>

      <h2 className="mt-12 text-2xl font-extrabold">{D.ordersTitle}</h2>
      {orders.length === 0 ? (
        <p className="mt-6 card bg-base-100 p-8 text-center text-muted shadow-md">
          {D.empty}
        </p>
      ) : (
        <div className="mt-6 space-y-4">
          {orders.map((order) => (
            <article
              key={order.number}
              className="card bg-base-100 p-6 shadow-md"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-lg font-black">
                  {D.orderNo(order.number)}
                </h3>
                <select
                  value={order.status}
                  onChange={(e) =>
                    onUpdateOrderStatus(order.number, e.target.value)
                  }
                  className="select select-bordered rounded-full font-bold"
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {t.statusMap[s] || s}
                    </option>
                  ))}
                </select>
              </div>
              <p className="mt-2 text-muted">
                {order.name} • {order.phone} • {order.city} — {order.address}
              </p>
              <p className="mt-1 text-sm text-muted">
                {order.date} • {D.payment}: {order.payment}
                {deliveryText(order) && (
                  <>
                    <br />
                    {deliveryText(order)}
                  </>
                )}
                {order.coupon && (
                  <> • {D.coupon(order.coupon, order.discount)}</>
                )}
              </p>
              <ul className="mt-3 space-y-1 text-muted">
                {order.items.map((item) => (
                  <li key={item.key}>
                    {item.emoji} {item.name} × {item.qty} —{" "}
                    {item.price * item.qty} {cur}
                  </li>
                ))}
              </ul>
              <p className="mt-3 border-t border-beige-dark pt-3 text-lg font-black">
                {D.total}:{" "}
                <span className="text-rose-dark">
                  {order.total} {cur}
                </span>
              </p>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
