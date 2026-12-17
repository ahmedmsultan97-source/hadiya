import { useState } from 'react'
import { useAuth } from '../../context/useAuth'
import { useOrders } from '../../context/useOrders'
import { useUi } from '../../context/useUi'
import { starsText } from '../../data/reviews'
import { todayISO, formatStoredDate } from '../../data/displayValues'

// تقييمات المنتج ونموذج كتابة تقييم
export default function ReviewsSection({ product }) {
  const { t, lang } = useUi()
  const P = t.product
  const { reviews, addReview: onAddReview } = useOrders()
  const { currentUser } = useAuth()
  const userName = currentUser?.name || ''
  const [reviewRating, setReviewRating] = useState(5)
  const [reviewText, setReviewText] = useState('')
  const [reviewError, setReviewError] = useState('')
  const [reviewDone, setReviewDone] = useState(false)
  return (
<section className="mt-16">
        <h2 className="text-2xl font-extrabold">{P.reviewsTitle}</h2>
        {(reviews[product.id] || []).length === 0 ? (
          <p className="mt-4 text-muted">{P.noReviews}</p>
        ) : (
          <div className="mt-6 space-y-4">
            {(reviews[product.id] || []).map((review, i) => (
              <article key={i} className="card bg-base-100 p-5 shadow-md">
                <p className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-extrabold">{review.name}</span>
                  <span>{starsText(review.rating)}</span>
                </p>
                <p className="mt-2 leading-relaxed text-muted">{review.text}</p>
                <p className="mt-1 text-sm text-muted">{formatStoredDate(review.date, lang)}</p>
              </article>
            ))}
          </div>
        )}

        <form
          className="mt-8 space-y-4 card bg-base-100 p-6 shadow-md"
          onSubmit={(e) => {
            e.preventDefault()
            if (!reviewText.trim()) {
              setReviewError(lang === 'ar' ? 'اكتب اسمك ورأيك الأول عشان نقدر ننشر التقييم ✍️' : 'Write your name and review first so we can publish it ✍️')
              return
            }
            setReviewError('')
            onAddReview(product.id, {
              name: userName,
              rating: reviewRating,
              text: reviewText.trim(),
              date: todayISO(),
            })
            setReviewRating(5)
            setReviewText('')
            setReviewDone(true)
          }}
        >
          <h3 className="text-xl font-extrabold">{P.writeReview}</h3>
          <input aria-label="userName" name="userName"
            value={userName}
            readOnly
            placeholder={P.namePh}
            className="input input-bordered w-full rounded-2xl bg-beige"
          />
          <p className="text-sm text-muted">{lang === 'ar' ? 'التقييم بيتنشر باسم حسابك، وتقييم واحد لكل منتج — الجديد بيستبدل القديم.' : 'Reviews are posted under your account name, one per product — a new one replaces yours.'}</p>
          <div className="flex items-center gap-2">
            <span className="font-bold">{P.ratingLabel}</span>
            {[1, 2, 3, 4, 5].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setReviewRating(n)}
                className="text-2xl"
                aria-label={`${n} نجوم`}
              >
                {n <= reviewRating ? '⭐' : '☆'}
              </button>
            ))}
          </div>
          <textarea aria-label="reviewText" name="reviewText"
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
            placeholder={P.reviewPh}
            rows={3}
            className="textarea textarea-bordered w-full rounded-2xl text-base"
          />
          {reviewError && <div className="alert alert-error font-bold">{reviewError}</div>}
          {reviewDone && !reviewText && (
            <div className="alert alert-success font-bold">
              {lang === 'ar' ? 'اتنشر تقييمك، شكرًا ليك 🎉' : 'Your review is published, thank you 🎉'}
            </div>
          )}
          <button
            type="submit"
            className="rounded-full bg-rose-dark px-8 py-3 font-bold text-white transition hover:bg-rose"
          >
            {P.publish}
          </button>
        </form>
      </section>
  )
}
