import { useMemo, useState } from "react";
import { categories, products } from "../data/products";
import { averageRating, starsText } from "../data/reviews";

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
          className="min-w-56 flex-1 rounded-full bg-white p-3.5 ring-1 ring-beige-dark outline-none focus:ring-rose"
        />
        <select
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          className="rounded-full bg-white p-3.5 ring-1 ring-beige-dark outline-none focus:ring-rose"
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
          className="rounded-full bg-white p-3.5 ring-1 ring-beige-dark outline-none focus:ring-rose"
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
              <p className="text-5xl">{product.emoji}</p>
              <h3 className="mt-3 text-xl font-extrabold transition hover:text-rose-dark">
                {pName(product)}
              </h3>
            </button>
            <span className="mt-2 w-fit rounded-full bg-beige-dark px-3 py-1 text-sm font-semibold text-muted">
              {t.categories[product.category] || product.category}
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
