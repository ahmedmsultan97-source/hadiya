import { useOrders } from '../../context/useOrders'
import { useShop } from '../../context/useShop'
import { useUi } from '../../context/useUi'
import { CITY_EN } from '../../data/displayValues'
import { adminLabels } from './labels'

// وقت إنشاء الطلب من أول حالة مسجلة
function orderTime(order) {
  const at = order.statusHistory?.[0]?.at
  return at ? new Date(at).getTime() : 0
}

export default function OverviewTab() {
  const { t, lang } = useUi()
  const { L } = adminLabels(lang)
  const cur = t.shop.currency
  const numLocale = lang === 'ar' ? 'ar-EG' : 'en-EG'
  const { orders, reviews } = useOrders()
  const { catalog: products } = useShop()
  const activeOrders = orders.filter((o) => o.status !== 'ملغي')
  const revenue = activeOrders.reduce((sum, o) => sum + o.total, 0)
  const reviewsCount = Object.values(reviews).reduce((sum, list) => sum + list.length, 0)
  const customers = new Set(activeOrders.map((o) => o.userEmail || o.phone)).size
  const avgOrder = activeOrders.length ? Math.round(revenue / activeOrders.length) : 0
  const [now] = useState(() => Date.now())
  const day = 24 * 60 * 60 * 1000
  const last30 = activeOrders.filter((o) => orderTime(o) > now - 30 * day).reduce((sum, o) => sum + o.total, 0)
  const prev30 = activeOrders.filter((o) => orderTime(o) <= now - 30 * day && orderTime(o) > now - 60 * day).reduce((sum, o) => sum + o.total, 0)
  const growth = prev30 > 0 ? Math.round(((last30 - prev30) / prev30) * 100) : null
  const week = Array.from({ length: 7 }, (_, i) => {
    const start = new Date(now - (6 - i) * day)
    start.setHours(0, 0, 0, 0)
    const end = start.getTime() + day
    const total = activeOrders.filter((o) => orderTime(o) >= start.getTime() && orderTime(o) < end).reduce((sum, o) => sum + o.total, 0)
    return { label: start.toLocaleDateString(numLocale, { weekday: 'short' }), total }
  })
  const weekMax = Math.max(1, ...week.map((d) => d.total))
  const cityCounts = {}
  activeOrders.forEach((o) => { if (o.city) cityCounts[o.city] = (cityCounts[o.city] || 0) + 1 })
  const topCities = Object.entries(cityCounts).sort((a, b) => b[1] - a[1]).slice(0, 5)
  const cityMax = Math.max(1, ...topCities.map(([, n]) => n))
  const customerGoal = 50
  const goalPct = Math.min(100, Math.round((customers / customerGoal) * 100))
  return (
    <>
<>
          <div className="mt-8 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h1 className="text-3xl font-black">{L.title}</h1>
              <p className="mt-1 text-muted">{L.subtitle}</p>
            </div>
            <span className="rounded-full bg-base-100 px-4 py-2 text-sm font-bold text-muted shadow">{L.last30}</span>
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            {/* عمود المبيعات */}
            <div className="flex flex-col gap-4">
              <section className="rounded-3xl bg-gradient-to-l from-rose-dark to-[#8E4A5B] p-6 text-white shadow-lg">
                <p className="font-bold opacity-90">{L.totalSales}</p>
                <p className="mt-2 text-4xl font-black">{revenue.toLocaleString(numLocale)} {cur}</p>
                {growth !== null && (
                  <p className="mt-3 text-sm">
                    <span className="rounded-full bg-white/25 px-2.5 py-0.5 font-black" dir="ltr">{growth >= 0 ? '+' : ''}{growth}%</span>
                    <span className="ms-2 opacity-90">{L.vsLast}</span>
                  </p>
                )}
              </section>
              <section className="rounded-3xl bg-base-100 p-6 shadow-md">
                <p className="font-bold text-muted">{L.avgOrder}</p>
                <p className="mt-2 text-3xl font-black">{avgOrder.toLocaleString(numLocale)} {cur}</p>
                <p className="mt-2 text-sm text-muted">{L.fromOrders(activeOrders.length)}</p>
              </section>
            </div>

            {/* نمو الطلبات */}
            <section className="rounded-3xl bg-base-100 p-6 shadow-md">
              <h2 className="font-extrabold">{L.ordersGrowth}</h2>
              <p className="mt-4 text-4xl font-black">{orders.length.toLocaleString(numLocale)}</p>
              <p className="mt-1 text-sm text-muted">{L.totalOrders}</p>
              <div className="mt-5 h-4 overflow-hidden rounded-full bg-beige-dark">
                <div className="h-full rounded-full bg-gradient-to-l from-rose to-gold transition-all" style={{ width: `${Math.min(100, orders.length * 4)}%` }} />
              </div>
              <div className="mt-3 flex items-center justify-between text-sm font-bold">
                <span className="text-muted">{L.productsReviews(products.length, reviewsCount)}</span>
                <span className="text-rose-dark">{L.todayOrders(activeOrders.filter((o) => orderTime(o) > now - day).length)}</span>
              </div>
            </section>

            {/* حجم العملاء — عداد نصف دائري */}
            <section className="rounded-3xl bg-base-100 p-6 text-center shadow-md">
              <h2 className="text-start font-extrabold">{L.customers}</h2>
              <svg viewBox="0 0 200 110" className="mx-auto mt-2 w-56 max-w-full">
                <path d="M 20 100 A 80 80 0 0 1 180 100" fill="none" stroke="#EFE3D0" strokeWidth="18" strokeLinecap="round" />
                <path
                  d="M 20 100 A 80 80 0 0 1 180 100"
                  fill="none"
                  stroke="#D98A9E"
                  strokeWidth="18"
                  strokeLinecap="round"
                  strokeDasharray={`${(goalPct / 100) * 251.3} 251.3`}
                />
              </svg>
              <p className="-mt-12 text-4xl font-black">{customers.toLocaleString(numLocale)}</p>
              <p className="mt-1 font-bold text-muted">{L.boughtFromUs}</p>
              <p className="mt-3 text-sm text-muted">{L.goal(goalPct, customerGoal)}</p>
            </section>
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-5">
            {/* إحصائيات آخر 7 أيام */}
            <section className="rounded-3xl bg-base-100 p-6 shadow-md lg:col-span-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-extrabold">{L.salesStats}</h2>
                <span className="rounded-full bg-rose-dark px-4 py-1 text-sm font-bold text-white">{L.last7}</span>
              </div>
              <div className="mt-6 flex h-44 items-end gap-3">
                {week.map((d, i) => (
                  <div key={i} className="flex flex-1 flex-col items-center gap-2">
                    <span className="text-xs font-black text-rose-dark">{d.total > 0 ? d.total.toLocaleString(numLocale) : ''}</span>
                    <div
                      className={`w-full rounded-t-2xl transition-all ${i === 6 ? 'bg-gradient-to-t from-rose-dark to-rose' : 'bg-beige-dark'}`}
                      style={{ height: `${Math.max(4, (d.total / weekMax) * 120)}px` }}
                    />
                    <span className="text-xs font-bold text-muted">{d.label}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* أكتر المدن طلبًا */}
            <section className="rounded-3xl bg-base-100 p-6 shadow-md lg:col-span-2">
              <h2 className="font-extrabold">{L.topCities}</h2>
              {topCities.length === 0 ? (
                <p className="mt-6 text-center text-muted">{L.noOrdersYet}</p>
              ) : (
                <ul className="mt-5 space-y-4">
                  {topCities.map(([city, count]) => (
                    <li key={city}>
                      <div className="flex items-center justify-between font-bold">
                        <span>{lang === 'ar' ? city : CITY_EN[city] || city}</span>
                        <span className="text-rose-dark">{count} {L.orderWord}</span>
                      </div>
                      <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-beige-dark">
                        <div className="h-full rounded-full bg-gradient-to-l from-gold to-rose" style={{ width: `${(count / cityMax) * 100}%` }} />
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        </>
      )
    </>
  )
}
