import { products } from "../data/products";
import ProductImage from "../components/ProductImage";

export default function Wishlist({
  wishlist,
  onToggleWishlist,
  onSelectProduct,
  onAddToCart,
  onGoShop,
  t,
  lang,
}) {
  const W = t.wishlist;
  const cur = t.shop.currency;
  const pName = (p) => (lang === "en" ? p.nameEn || p.name : p.name);
  const pDesc = (p) => (lang === "en" ? p.descEn || p.desc : p.desc);
  const items = products.filter((p) => wishlist.includes(p.id));

  if (items.length === 0) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-20 text-center">
        <p className="text-6xl">🤍</p>
        <h1 className="mt-4 text-3xl font-black">{W.emptyTitle}</h1>
        <p className="mt-2 text-muted">{W.emptySub}</p>
        <button
          type="button"
          onClick={onGoShop}
          className="mt-7 rounded-full bg-rose-dark px-8 py-3 font-bold text-white transition hover:bg-rose"
        >
          {W.shopBtn}
        </button>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-center text-4xl font-black">{W.title}</h1>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 md:grid-cols-3">
        {items.map((product) => (
          <article key={product.id} className="card bg-base-100 p-6 shadow-md">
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
              <h3 className="mt-3 text-xl font-extrabold">{pName(product)}</h3>
            </button>
            <p className="mt-3 flex-1 leading-relaxed text-muted">
              {pDesc(product)}
            </p>
            <div className="mt-5 flex items-center justify-between border-t border-beige-dark pt-4">
              <span className="text-lg font-black text-rose-dark">
                {product.price} {cur}
              </span>
              <span className="flex gap-2">
                <button
                  type="button"
                  onClick={() => onToggleWishlist(product)}
                  className="rounded-full bg-white px-4 py-2 font-bold text-rose-dark ring-1 ring-rose-dark transition hover:bg-beige"
                >
                  {W.remove}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onAddToCart({
                      key: `product-${product.id}`,
                      name: product.name,
                      emoji: product.emoji,
                      price: product.price,
                      qty: 1,
                    })
                  }
                  className="rounded-full bg-gold px-5 py-2 font-bold text-white transition hover:opacity-90"
                >
                  {W.addToCart}
                </button>
              </span>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
