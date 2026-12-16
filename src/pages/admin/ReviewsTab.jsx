import { useOrders } from '../../context/useOrders'
import { useShop } from '../../context/useShop'
import { useUi } from '../../context/useUi'
import { formatStoredDate } from '../../data/displayValues'
import { adminLabels } from './labels'

export default function ReviewsTab() {
  const { lang } = useUi()
  const { L } = adminLabels(lang)
  const { catalog: products } = useShop()
  const { reviews, deleteReview: onDeleteReview } = useOrders()
  return (
    <>
<>
          <h2 className="mt-10 text-2xl font-extrabold">{lang === 'ar' ? '⭐ التقييمات' : '⭐ Reviews'}</h2>
          <div className="mt-6 space-y-3">
            {Object.entries(reviews).flatMap(([pid, list]) => list.map((r, i) => ({ pid, r, i }))).length === 0 && (
              <p className="rounded-3xl bg-base-100 p-8 text-center text-muted shadow-md">{lang === 'ar' ? 'لسه مفيش تقييمات.' : 'No reviews yet.'}</p>
            )}
            {Object.entries(reviews).flatMap(([pid, list]) => list.map((r, i) => ({ pid, r, i }))).map(({ pid, r, i }) => (
              <article key={`${pid}-${i}`} className="flex flex-wrap items-center justify-between gap-3 rounded-3xl bg-base-100 p-5 shadow-md">
                <div>
                  <p className="font-extrabold">{products.find((p) => p.id === Number(pid))?.name || `#${pid}`} — {r.name} {'⭐'.repeat(r.rating)}</p>
                  <p className="mt-1 text-muted">{r.text}</p>
                  <p className="mt-1 text-sm text-muted">{formatStoredDate(r.date, lang)}</p>
                </div>
                <button type="button" onClick={() => onDeleteReview(Number(pid), i)} className="rounded-full bg-beige px-4 py-1.5 font-bold text-rose-dark ring-1 ring-beige-dark transition hover:ring-rose">{L.deleteBtn}</button>
              </article>
            ))}
          </div>
        </>
      )
    </>
  )
}
