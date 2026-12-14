import { useEffect, useState } from "react";
import ProductImage from "../components/ProductImage";

import { averageRating, starsText } from "../data/reviews";
import CardQr from "../components/CardQr";
import { encodeMessage } from "../data/cardMessage";
import { todayISO, formatStoredDate } from "../data/displayValues";

// مستويات التغليف للمنتج الواحد
const WRAP_TIERS = [
  { id: "none", price: 0, ar: "من غير تغليف", en: "No wrap" },
  { id: "classic", price: 50, ar: "🎀 عادي", en: "🎀 Classic" },
  { id: "luxury", price: 100, ar: "✨ فاخر", en: "✨ Luxury" },
  { id: "royal", price: 200, ar: "👑 ملكي", en: "👑 Royal" },
];

export default function Product({
  products = [],
  product,
  onBack,
  onSelectProduct,
  onAddToCart,
  wishlist,
  onToggleWishlist,
  reviews,
  onAddReview,
  t,
  lang,
  userName = "",
}) {
  const P = t.product;
  const cur = t.shop.currency;
  const pName = (x) => (lang === "en" ? x.nameEn || x.name : x.name);
  const pDesc = (x) => (lang === "en" ? x.descEn || x.desc : x.desc);
  const [reviewName, setReviewName] = useState(userName);
  const [reviewError, setReviewError] = useState("");
  const [reviewDone, setReviewDone] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewText, setReviewText] = useState("");
  const [qty, setQty] = useState(1);
  const [wrapTier, setWrapTier] = useState(WRAP_TIERS[0]);
  const [cardText, setCardText] = useState("");
  const [added, setAdded] = useState(false);

  // كل ما يفتح منتج جديد نرجّع الاختيارات لبدايتها
  useEffect(() => {
    setQty(1);
    setWrapTier(WRAP_TIERS[0]);
    setCardText("");
    setAdded(false);
  }, [product]);

  if (!product) return null;

  const total = product.price * qty + wrapTier.price;
  const related = products.filter(
    (p) => p.category === product.category && p.id !== product.id,
  );

  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <button
        type="button"
        onClick={onBack}
        className="font-bold text-rose-dark hover:underline"
      >
        {P.back}
      </button>

      <div className="mt-6 grid gap-8 md:grid-cols-2">
        {/* صورة المنتج */}
        <div className="card overflow-hidden bg-base-100 shadow-md">
          <ProductImage
            src={product.image}
            emoji={product.emoji}
            alt={pName(product)}
            className="h-80 w-full md:h-full md:min-h-96"
          />
        </div>

        {/* التفاصيل */}
        <div>
          <span className="rounded-full bg-beige-dark px-3 py-1 text-sm font-semibold text-muted">
            {t.categories[product.category] || product.category}
          </span>
          <h1 className="mt-3 text-4xl font-black">{pName(product)}</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">
            {pDesc(product)}
          </p>
          {(reviews[product.id] || []).length > 0 && (
            <p className="mt-3 font-semibold">
              {starsText(averageRating(reviews[product.id]))}{" "}
              <span className="text-muted">
                {P.avgText(
                  averageRating(reviews[product.id]).toFixed(1),
                  (reviews[product.id] || []).length,
                )}
              </span>
            </p>
          )}
          <p className="mt-5 text-3xl font-black text-rose-dark">
            {product.price} {cur}
          </p>

          {/* الكمية */}
          <div className="mt-6 flex items-center gap-4">
            <span className="font-bold">{P.qty}</span>
            <div className="flex items-center gap-3 rounded-full bg-white/80 px-3 py-1.5 ring-1 ring-beige-dark">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="text-xl font-black text-rose-dark"
              >
                −
              </button>
              <span className="min-w-6 text-center font-black">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                className="text-xl font-black text-rose-dark"
              >
                +
              </button>
            </div>
          </div>

          {/* مستويات التغليف */}
          <div className="mt-6">
            <p className="mb-2 font-extrabold">
              {lang === "ar" ? "🎁 مستوى التغليف" : "🎁 Wrapping level"}
            </p>
            <div className="flex flex-wrap gap-2">
              {WRAP_TIERS.map((tier) => (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setWrapTier(tier)}
                  className={`rounded-full px-4 py-2 font-bold ring-1 transition ${
                    wrapTier.id === tier.id
                      ? "bg-rose-dark text-white ring-rose-dark"
                      : "bg-white/80 text-ink ring-beige-dark hover:text-rose-dark"
                  }`}
                >
                  {lang === "ar" ? tier.ar : tier.en}
                  {tier.price ? ` (+${tier.price})` : ""}
                </button>
              ))}
            </div>
          </div>
          <textarea
            value={cardText}
            onChange={(e) => setCardText(e.target.value)}
            placeholder={P.cardPh}
            rows={2}
            className="textarea textarea-bordered mt-4 w-full rounded-2xl text-base"
          />
          <CardQr text={cardText} lang={lang} />

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => {
                onAddToCart({
                  key: `product-${product.id}${wrapTier.id !== "none" ? `-wrap-${wrapTier.id}` : ""}${cardText.trim() ? `-card-${encodeMessage(cardText.trim())}` : ""}`,
                  name:
                    product.name +
                    (wrapTier.id !== "none"
                      ? ` + تغليف ${wrapTier.ar.replace(/^[🎀✨👑] /, "")}`
                      : ""),
                  emoji: product.emoji,
                  price: product.price + wrapTier.price,
                  qty,
                  // رسالة الكارت لازم تسافر مع الطلب عشان الأدمن يطبع الـ QR بتاعها
                  ...(cardText.trim() ? { cardText: cardText.trim() } : {}),
                });
                setAdded(true);
              }}
              className="btn btn-primary btn-lg rounded-full"
            >
              {added ? P.added : P.addToCart}
            </button>
            <span className="text-xl font-black">
              {P.total}: {total} {cur}
            </span>
            <button
              type="button"
              onClick={() => onToggleWishlist(product)}
              className="rounded-full bg-white px-5 py-3 font-bold text-rose-dark ring-1 ring-rose-dark transition hover:bg-beige"
            >
              {wishlist.includes(product.id) ? P.inFav : P.addFav}
            </button>
          </div>
        </div>
      </div>

      {/* التقييمات */}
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
                <p className="mt-1 text-sm text-muted">
                  {formatStoredDate(review.date, lang)}
                </p>
              </article>
            ))}
          </div>
        )}

        <form
          className="mt-8 space-y-4 card bg-base-100 p-6 shadow-md"
          onSubmit={(e) => {
            e.preventDefault();
            if (!reviewText.trim()) {
              setReviewError(
                lang === "ar"
                  ? "اكتب اسمك ورأيك الأول عشان نقدر ننشر التقييم ✍️"
                  : "Write your name and review first so we can publish it ✍️",
              );
              return;
            }
            setReviewError("");
            onAddReview(product.id, {
              name: userName,
              rating: reviewRating,
              text: reviewText.trim(),
              date: todayISO(),
            });
            setReviewRating(5);
            setReviewText("");
            setReviewDone(true);
          }}
        >
          <h3 className="text-xl font-extrabold">{P.writeReview}</h3>
          <input
            value={userName}
            readOnly
            placeholder={P.namePh}
            className="input input-bordered w-full rounded-2xl bg-beige"
          />
          <p className="text-sm text-muted">
            {lang === "ar"
              ? "التقييم بيتنشر باسم حسابك، وتقييم واحد لكل منتج — الجديد بيستبدل القديم."
              : "Reviews are posted under your account name, one per product — a new one replaces yours."}
          </p>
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
                {n <= reviewRating ? "⭐" : "☆"}
              </button>
            ))}
          </div>
          <textarea
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
            placeholder={P.reviewPh}
            rows={3}
            className="textarea textarea-bordered w-full rounded-2xl text-base"
          />
          {reviewError && (
            <div className="alert alert-error font-bold">{reviewError}</div>
          )}
          {reviewDone && !reviewText && (
            <div className="alert alert-success font-bold">
              {lang === "ar"
                ? "اتنشر تقييمك، شكرًا ليك 🎉"
                : "Your review is published, thank you 🎉"}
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

      {/* منتجات شبهها */}
      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-extrabold">{P.related}</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
            {related.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => onSelectProduct(p)}
                className="card bg-base-100 p-6 text-start shadow-md transition hover:-translate-y-1"
              >
                <ProductImage
                  src={p.image}
                  emoji={p.emoji}
                  alt={pName(p)}
                  className="h-36 w-full rounded-2xl"
                />
                <h3 className="mt-3 text-lg font-extrabold">{pName(p)}</h3>
                <p className="mt-2 font-black text-rose-dark">
                  {p.price} {cur}
                </p>
              </button>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
