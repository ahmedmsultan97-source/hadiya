import { boxes } from "../data/boxes";

const occasionKeys = [
  "عيد ميلاد",
  "خطوبة",
  "زواج",
  "تخرج",
  "عيد الأم",
  "عيد الحب",
  "نجاح",
  "مولود جديد",
];
const stepNums = ["١", "٢", "٣"];

export default function Home({ onStartBuilder, onAddToCart, t, lang }) {
  const h = t.home;
  const currency = t.shop.currency;

  return (
    <main>
      {/* Hero */}
      <section className="bg-linear-to-b from-beige-dark/60 to-beige px-4 py-16 text-center md:py-24">
        <p className="mb-4 text-5xl">🎁</p>
        <h1 className="mx-auto max-w-2xl text-4xl font-black leading-snug md:text-6xl md:leading-snug">
          {h.heroTitleA} <span className="text-rose-dark">{h.heroTitleB}</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted">
          {h.heroSub}
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onStartBuilder}
            className="btn btn-primary btn-lg rounded-full"
          >
            {h.buildBtn}
          </button>
          <a href="#boxes" className="btn btn-outline btn-lg rounded-full">
            {h.readyBtn}
          </a>
        </div>
      </section>

      {/* How it works */}
      <section id="builder" className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-center text-3xl font-extrabold">{h.how}</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {h.steps.map((step, i) => (
            <div
              key={step.title}
              className="card bg-base-100 p-6 text-center shadow-md"
            >
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-rose text-xl font-black text-white">
                {lang === "ar" ? stepNums[i] : i + 1}
              </div>
              <h3 className="mt-4 text-xl font-bold">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Occasions */}
      <section className="bg-beige-dark/50 px-4 py-14">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-extrabold">
            {h.occasionsTitle}
          </h2>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            {h.occasions.map((label, i) => (
              <a
                key={occasionKeys[i]}
                href="#boxes"
                className="rounded-3xl bg-white/80 px-4 py-6 text-center text-lg font-bold shadow-sm ring-1 ring-beige-dark transition hover:-translate-y-1 hover:text-rose-dark"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Ready boxes */}
      <section id="boxes" className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-center text-3xl font-extrabold">{h.boxesTitle}</h2>
        <p className="mt-2 text-center text-muted">{h.boxesSub}</p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {boxes.map((box) => (
            <article key={box.id} className="card bg-base-100 p-6 shadow-md">
              <p className="text-4xl">{box.emoji}</p>
              <h3 className="mt-3 text-xl font-extrabold">
                {lang === "en" ? box.nameEn : box.name}
              </h3>
              <span className="mt-2 w-fit rounded-full bg-beige-dark px-3 py-1 text-sm font-semibold text-muted">
                {t.categories[box.occasion] || box.occasion}
              </span>
              <ul className="mt-4 flex-1 space-y-2 text-muted">
                {box.items.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-center justify-between gap-2"
                  >
                    <span>
                      • {lang === "en" ? item.nameEn || item.name : item.name}
                    </span>
                    <span className="font-semibold text-ink">
                      {item.price} {currency}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex items-center justify-between border-t border-beige-dark pt-4">
                <span className="text-lg font-black text-rose-dark">
                  {box.total} {currency}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    onAddToCart({
                      key: `box-${box.id}`,
                      name: box.name,
                      emoji: box.emoji,
                      price: box.total,
                      qty: 1,
                    })
                  }
                  className="rounded-full bg-gold px-5 py-2 font-bold text-white transition hover:opacity-90"
                >
                  {h.addToCart}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Why Hadiya */}
      <section className="bg-beige-dark/50 px-4 py-14">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-extrabold">{h.why}</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {h.perks.map((perk) => (
              <div
                key={perk.title}
                className="card bg-base-100 p-6 text-center shadow-md"
              >
                <p className="text-4xl">{perk.icon}</p>
                <h3 className="mt-3 text-xl font-bold">{perk.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{perk.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-4 py-16 text-center">
        <h2 className="mx-auto max-w-xl text-3xl font-black leading-snug md:text-4xl">
          {h.ctaTitle}
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-muted">{h.ctaSub}</p>
        <button
          type="button"
          onClick={onStartBuilder}
          className="btn btn-primary btn-lg mt-7 rounded-full"
        >
          {h.ctaBtn}
        </button>
      </section>
    </main>
  );
}
