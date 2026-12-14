import { useEffect, useMemo, useState } from "react";
import ProductImage from "../components/ProductImage";
import { categories } from "../data/products";

import { averageRating, starsText } from "../data/reviews";

// عناوين أقسام الأكثر مبيعًا ووصل حديثًا
const LABELS = {
  ar: {
    best: "🔥 الأكثر مبيعًا",
    fresh: "✨ وصل حديثًا",
    bestBadge: "الأكثر مبيعًا",
    newBadge: "جديد",
    budget: "💰 تسوق حسب الميزانية",
  },
  en: {
    best: "🔥 Best Sellers",
    fresh: "✨ New Arrivals",
    bestBadge: "Best Seller",
    newBadge: "New",
    budget: "💰 Shop by budget",
  },
};

// المجموعات الموسمية
const SEASONS = [
  {
    id: "ramadan",
    ar: "🌙 رمضان",
    en: "🌙 Ramadan",
    hintAr: "قهوة وشوكولاتة وليالي رمضان الحلوة",
    hintEn: "Coffee, chocolate and sweet Ramadan nights",
  },
  {
    id: "eid",
    ar: "🎉 العيد",
    en: "🎉 Eid",
    hintAr: "هدايا العيدية والفرحة لكل العيلة",
    hintEn: "Eid gifts and joy for the whole family",
  },
  {
    id: "valentine",
    ar: "💘 عيد الحب",
    en: "💘 Valentine's",
    hintAr: "ورد وشوكولاتة وكلام من القلب",
    hintEn: "Flowers, chocolate and words from the heart",
  },
];

// نطاقات الميزانية — min شامل و max غير شامل
const BUDGETS = [
  { id: "all", ar: "أي ميزانية", en: "Any budget", min: 0, max: Infinity },
  { id: "u300", ar: "أقل من 300 ج", en: "Under 300 EGP", min: 0, max: 300 },
  { id: "300-500", ar: "300 – 500 ج", en: "300 – 500 EGP", min: 300, max: 500 },
  { id: "500-800", ar: "500 – 800 ج", en: "500 – 800 EGP", min: 500, max: 800 },
  {
    id: "o800",
    ar: "أكتر من 800 ج",
    en: "Over 800 EGP",
    min: 800,
    max: Infinity,
  },
];

function ProductRow({ title, items, pName, currency, onSelectProduct }) {
  if (items.length === 0) return null;
  return (
    <section className="mt-10">
      <h2 className="text-2xl font-extrabold">{title}</h2>
      <div className="mt-5 flex gap-4 overflow-x-auto pb-3">
        {items.map((product) => (
          <button
            key={product.id}
            type="button"
            onClick={() => onSelectProduct(product)}
            data-no-done
            className="card w-44 shrink-0 bg-base-100 p-3 text-start shadow-md transition hover:-translate-y-1"
          >
            <ProductImage
              src={product.image}
              emoji={product.emoji}
              alt={pName(product)}
              className="h-28 w-full rounded-xl"
            />
            <h3 className="mt-2 line-clamp-2 font-extrabold leading-snug">
              {pName(product)}
            </h3>
            <p className="mt-1 font-black text-rose-dark">
              {product.price} {currency}
            </p>
          </button>
        ))}
      </div>
    </section>
  );
}

export default function Shop({
  products = [],
  onSelectProduct,
  onAddToCart,
  wishlist,
  onToggleWishlist,
  reviews,
  t,
  lang,
}) {
  const s = t.shop;
  const pName = (p) => (lang === "en" ? p.nameEn || p.name : p.name);
  const pDesc = (p) => (lang === "en" ? p.descEn || p.desc : p.desc);
  const [category, setCategory] = useState("الكل");
  const [addedIds, setAddedIds] = useState([]);
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("default");
  const [budget, setBudget] = useState("all");
  const [season, setSeason] = useState("ramadan");
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    setLoading(true);
    const id = setTimeout(() => setLoading(false), 450);
    return () => clearTimeout(id);
  }, [category, budget, season]);
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 300);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const filtered = useMemo(() => {
    let list =
      category === "الكل"
        ? [...products]
        : products.filter((p) => p.category === category);
    const q = query.trim();
    if (q) {
      list = list.filter(
        (p) =>
          p.name.includes(q) ||
          p.desc.includes(q) ||
          p.category.includes(q) ||
          (p.nameEn || "").toLowerCase().includes(q.toLowerCase()) ||
          (p.descEn || "").toLowerCase().includes(q.toLowerCase()),
      );
    }
    const range = BUDGETS.find((b) => b.id === budget);
    if (range && range.id !== "all") {
      list = list.filter((p) => p.price >= range.min && p.price < range.max);
    }
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (sort === "name")
      list.sort((a, b) => a.name.localeCompare(b.name, "ar"));
    return list;
  }, [category, query, sort, budget]);

  const addToCart = (product) => {
    onAddToCart({
      key: `product-${product.id}`,
      name: product.name,
      emoji: product.emoji,
      price: product.price,
      qty: 1,
    });
    setAddedIds((prev) =>
      prev.includes(product.id) ? prev : [...prev, product.id],
    );
  };

  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-center text-4xl font-black">{s.title}</h1>
      <p className="mt-3 text-center text-muted">{s.sub}</p>

      <ProductRow
        title={LABELS[lang].best}
        items={products.filter((p) => p.bestSeller)}
        pName={pName}
        currency={s.currency}
        onSelectProduct={onSelectProduct}
      />
      <ProductRow
        title={LABELS[lang].fresh}
        items={products.filter((p) => p.isNew)}
        pName={pName}
        currency={s.currency}
        onSelectProduct={onSelectProduct}
      />

      {/* المجموعات الموسمية */}
      <section className="mt-12 card bg-base-100 p-6 shadow-md">
        <h2 className="text-center text-2xl font-extrabold">
          {lang === "ar" ? "🗓️ مجموعات موسمية" : "🗓️ Seasonal Collections"}
        </h2>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {SEASONS.map((x) => (
            <button
              key={x.id}
              type="button"
              onClick={() => setSeason(x.id)}
              data-no-done
              className={`rounded-full px-6 py-2.5 font-bold ring-1 transition ${season === x.id ? "bg-rose-dark text-white ring-rose-dark" : "bg-beige text-ink ring-beige-dark hover:text-rose-dark"}`}
            >
              {lang === "ar" ? x.ar : x.en}
            </button>
          ))}
        </div>
        <p className="mt-3 text-center text-muted">
          {lang === "ar"
            ? SEASONS.find((x) => x.id === season).hintAr
            : SEASONS.find((x) => x.id === season).hintEn}
        </p>
        <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {products
            .filter((p) => p.season === season)
            .map((product) => (
              <button
                key={product.id}
                type="button"
                onClick={() => onSelectProduct(product)}
                data-no-done
                className="card bg-beige p-3 text-start ring-1 ring-beige-dark transition hover:-translate-y-1"
              >
                <ProductImage
                  src={product.image}
                  emoji={product.emoji}
                  alt={pName(product)}
                  className="h-24 w-full rounded-xl"
                />
                <h3 className="mt-2 line-clamp-2 font-extrabold leading-snug">
                  {pName(product)}
                </h3>
                <p className="mt-1 font-black text-rose-dark">
                  {product.price} {s.currency}
                </p>
              </button>
            ))}
        </div>
      </section>

      {/* التصنيفات */}
      <div className="mt-8 flex flex-wrap justify-center gap-2">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCategory(c)}
            data-no-done
            className={`rounded-full px-5 py-2.5 font-bold ring-1 transition ${
              category === c
                ? "bg-rose-dark text-white ring-rose-dark"
                : "bg-white/80 text-ink ring-beige-dark hover:text-rose-dark"
            }`}
          >
            {t.categories[c] || c}
          </button>
        ))}
      </div>

      {/* تسوق حسب الميزانية */}
      <div className="mt-10">
        <h2 className="text-center text-2xl font-extrabold">
          {LABELS[lang].budget}
        </h2>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {BUDGETS.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setBudget(b.id)}
              data-no-done
              className={`rounded-full px-5 py-2.5 font-bold ring-1 transition ${
                budget === b.id
                  ? "bg-gold text-white ring-gold"
                  : "bg-white/80 text-ink ring-beige-dark hover:text-rose-dark"
              }`}
            >
              {lang === "ar" ? b.ar : b.en}
            </button>
          ))}
        </div>
      </div>

      {/* بحث وفلترة وترتيب */}
      <div className="mx-auto mt-8 flex max-w-3xl flex-wrap items-center justify-center gap-3">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={s.searchPh}
          className="input input-bordered w-full min-w-0 flex-1 rounded-full sm:min-w-56"
        />
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="select select-bordered rounded-full"
        >
          <option value="default">{s.sortDefault}</option>
          <option value="price-asc">{s.sortPriceAsc}</option>
          <option value="price-desc">{s.sortPriceDesc}</option>
          <option value="name">{s.sortName}</option>
        </select>
      </div>

      <p className="mt-6 text-center text-sm text-muted">
        {s.count(filtered.length)}
      </p>

      {/* المنتجات */}
      {loading ? (
        <div
          className="mt-6 grid gap-6 sm:grid-cols-2 md:grid-cols-3"
          aria-hidden="true"
        >
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="card bg-base-100 p-6 shadow-md">
              <div className="skeleton h-48 w-full rounded-2xl" />
              <div className="skeleton mt-4 h-6 w-3/4 rounded-full" />
              <div className="skeleton mt-3 h-4 w-full rounded-full" />
              <div className="skeleton mt-2 h-4 w-2/3 rounded-full" />
              <div className="mt-5 flex items-center justify-between border-t border-beige-dark pt-4">
                <div className="skeleton h-6 w-20 rounded-full" />
                <div className="skeleton h-10 w-32 rounded-full" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-6 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {filtered.map((product) => (
            <article
              key={product.id}
              className="card bg-base-100 p-6 shadow-md transition hover:-translate-y-1"
            >
              <button
                type="button"
                data-no-done
                onClick={() => onSelectProduct(product)}
                className="text-start"
              >
                <ProductImage
                  src={product.image}
                  emoji={product.emoji}
                  alt={pName(product)}
                  className="h-48 w-full rounded-2xl"
                />
                <h3 className="mt-3 text-xl font-extrabold transition hover:text-rose-dark">
                  {pName(product)}
                </h3>
              </button>
              <span className="mt-2 flex flex-wrap gap-2">
                <span className="w-fit rounded-full bg-beige-dark px-3 py-1 text-sm font-semibold text-muted">
                  {t.categories[product.category] || product.category}
                </span>
                {product.bestSeller && (
                  <span className="w-fit rounded-full bg-rose-dark px-3 py-1 text-sm font-bold text-white">
                    🔥 {LABELS[lang].bestBadge}
                  </span>
                )}
                {product.isNew && (
                  <span className="w-fit rounded-full bg-gold px-3 py-1 text-sm font-bold text-white">
                    ✨ {LABELS[lang].newBadge}
                  </span>
                )}
              </span>
              {(reviews[product.id] || []).length > 0 && (
                <p className="mt-2 text-sm font-semibold">
                  {starsText(averageRating(reviews[product.id]))}{" "}
                  <span className="text-muted">
                    {s.reviews((reviews[product.id] || []).length)}
                  </span>
                </p>
              )}
              <p className="mt-3 flex-1 leading-relaxed text-muted">
                {pDesc(product)}
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-beige-dark pt-4">
                <span className="whitespace-nowrap text-lg font-black text-rose-dark">
                  {product.price} {s.currency}
                </span>
                <span className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => onToggleWishlist(product)}
                    aria-label="إضافة للمفضلة"
                    className="rounded-full bg-white px-2.5 py-2 text-base ring-1 ring-beige-dark transition hover:ring-rose"
                  >
                    {wishlist.includes(product.id) ? "❤️" : "🤍"}
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    data-no-done
                    className="whitespace-nowrap rounded-full bg-white px-3 py-2 text-sm font-bold text-rose-dark ring-1 ring-rose-dark transition hover:bg-beige sm:px-4 sm:text-base"
                  >
                    {s.details}
                  </button>
                  <button
                    type="button"
                    onClick={() => addToCart(product)}
                    className="whitespace-nowrap rounded-full bg-gold px-3 py-2 text-sm font-bold text-white transition hover:opacity-90 sm:px-5 sm:text-base"
                  >
                    {addedIds.includes(product.id) ? s.added : s.addToCart}
                  </button>
                </span>
              </div>
            </article>
          ))}
        </div>
      )}
      {filtered.length === 0 && !loading && (
        <p className="mt-10 text-center text-muted">{s.noResults}</p>
      )}

      {/* زرار الرجوع لأول الصفحة — ثابت تحت الشاشة ويظهر أول ما تنزل سكرول */}
      <button
        type="button"
        data-no-done
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label={lang === "ar" ? "ارجع لأول الصفحة" : "Back to top"}
        className={`fixed bottom-24 inset-e-4 z-40 flex h-12 w-12 items-center justify-center rounded-full bg-rose-dark text-white shadow-lg transition-all duration-300 hover:bg-rose ${showTop ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}
      >
        <svg
          viewBox="0 0 24 24"
          className="h-6 w-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 19V5" />
          <path d="m5 12 7-7 7 7" />
        </svg>
      </button>
    </main>
  );
}
