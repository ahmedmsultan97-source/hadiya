import { useMemo, useState } from "react";
import ProductImage from "../components/ProductImage";
import { categories, products } from "../data/products";

import { averageRating, starsText } from "../data/reviews";

// عناوين أقسام الأكثر مبيعًا ووصل حديثًا
const LABELS = {
  ar: {
    best: "🔥 الأكثر مبيعًا",
    fresh: "✨ وصل حديثًا",
    bestBadge: "الأكثر مبيعًا",
    newBadge: "جديد",
  },
  en: {
    best: "🔥 Best Sellers",
    fresh: "✨ New Arrivals",
    bestBadge: "Best Seller",
    newBadge: "New",
  },
};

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
  const [maxPrice, setMaxPrice] = useState("all");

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
    if (maxPrice !== "all") {
      list = list.filter((p) => p.price <= Number(maxPrice));
    }
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (sort === "name")
      list.sort((a, b) => a.name.localeCompare(b.name, "ar"));
    return list;
  }, [category, query, sort, maxPrice]);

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

      {/* التصنيفات */}
      <div className="mt-8 flex flex-wrap justify-center gap-2">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCategory(c)}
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

      {/* بحث وفلترة وترتيب */}
      <div className="mx-auto mt-8 flex max-w-3xl flex-wrap items-center justify-center gap-3">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={s.searchPh}
          className="input input-bordered min-w-56 flex-1 rounded-full"
        />
        <select
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          className="select select-bordered rounded-full"
        >
          <option value="all">{s.anyPrice}</option>
          <option value="200">{s.upTo(200)}</option>
          <option value="300">{s.upTo(300)}</option>
          <option value="500">{s.upTo(500)}</option>
          <option value="1000">{s.upTo(1000)}</option>
        </select>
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
      <div className="mt-6 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
        {filtered.map((product) => (
          <article
            key={product.id}
            className="card bg-base-100 p-6 shadow-md transition hover:-translate-y-1"
          >
            <button
              type="button"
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
            <div className="mt-5 flex items-center justify-between border-t border-beige-dark pt-4">
              <span className="text-lg font-black text-rose-dark">
                {product.price} {s.currency}
              </span>
              <span className="flex gap-2">
                <button
                  type="button"
                  onClick={() => onToggleWishlist(product)}
                  aria-label="ضيف للمفضلة"
                  className="rounded-full bg-white px-3 py-2 text-lg ring-1 ring-beige-dark transition hover:ring-rose"
                >
                  {wishlist.includes(product.id) ? "❤️" : "🤍"}
                </button>
                <button
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  className="rounded-full bg-white px-4 py-2 font-bold text-rose-dark ring-1 ring-rose-dark transition hover:bg-beige"
                >
                  {s.details}
                </button>
                <button
                  type="button"
                  onClick={() => addToCart(product)}
                  className="rounded-full bg-gold px-5 py-2 font-bold text-white transition hover:opacity-90"
                >
                  {addedIds.includes(product.id) ? s.added : s.addToCart}
                </button>
              </span>
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-10 text-center text-muted">{s.noResults}</p>
      )}
    </main>
  );
}
