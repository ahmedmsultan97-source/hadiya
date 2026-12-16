import { useOrders } from '../../context/useOrders'
import { useUi } from '../../context/useUi'
import { formatStoredDate } from '../../data/displayValues'
import { adminLabels } from './labels'

export default function FeedbackTab() {
  const { lang } = useUi()
  const { L } = adminLabels(lang)
  const { feedbackList, deleteFeedback: onDeleteFeedback } = useOrders()
  return (
    <>
<>
          <h2 className="mt-10 text-2xl font-extrabold">{lang === 'ar' ? '💬 الشكاوى والمقترحات' : '💬 Complaints & Suggestions'}</h2>
          {feedbackList.length === 0 ? (
            <p className="mt-6 rounded-3xl bg-base-100 p-8 text-center text-muted shadow-md">
              {lang === 'ar' ? 'لسه مفيش شكاوى ولا مقترحات — أول رسالة من العملاء هتظهر هنا.' : 'No complaints or suggestions yet — the first customer message will appear here.'}
            </p>
          ) : (
            <div className="mt-6 space-y-4">
              {feedbackList.map((item) => (
                <article key={item.id} className="rounded-3xl bg-base-100 p-6 shadow-md">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="text-lg font-black">{item.subject}</h3>
                    <span className={`rounded-full px-3 py-1 text-sm font-bold text-white ${item.type === 'شكوى' ? 'bg-rose-dark' : 'bg-gold'}`}>
                      {lang === 'ar' ? item.type : item.type === 'شكوى' ? 'Complaint' : 'Suggestion'}
                    </span>
                  </div>
                  <p className="mt-2 leading-relaxed text-muted">{item.message}</p>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-beige-dark pt-3">
                    <p className="text-sm text-muted">
                      {item.name}{item.phone ? ` • ${item.phone}` : ''} • {formatStoredDate(item.date, lang)}
                    </p>
                    <button
                      type="button"
                      onClick={() => onDeleteFeedback(item.id)}
                      className="rounded-full bg-beige px-4 py-1.5 font-bold text-rose-dark ring-1 ring-beige-dark transition hover:ring-rose"
                    >
                      {L.deleteBtn}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </>
      )
    </>
  )
}
