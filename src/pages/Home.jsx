import ProductImage from "../components/ProductImage";
import DealOfDay from "../components/DealOfDay";
import BoxPreview3D from "../components/BoxPreview3D";
import Reveal from "../components/Reveal";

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

// آراء عملاء وأسئلة شائعة — محتوى تجريبي للعرض
const TESTIMONIALS = {
  ar: [
    {
      name: "سارة م.",
      occasion: "بوكس عيد ميلاد",
      stars: 5,
      text: "ركّبت بوكس لصاحبتي في دقيقتين، ووصل متغلف بشكل شيك جدًا والكارت كان لمسة حلوة أوي. أكيد هطلب تاني!",
    },
    {
      name: "محمود ع.",
      occasion: "بوكس عيد الأم",
      stars: 5,
      text: "كنت محتار أجيب إيه لماما، البنّاء اقترح بوكس مناسب لميزانيتي بالظبط ووصل في ميعاده. شكرًا هديّة.",
    },
    {
      name: "نورهان س.",
      occasion: "بوكس خطوبة",
      stars: 4,
      text: "التغليف والورد كانوا أجمل من الصور، والتوصيل كان سريع. تجربة مريحة من أولها لآخرها.",
    },
  ],
  en: [
    {
      name: "Sara M.",
      occasion: "Birthday Box",
      stars: 5,
      text: "Built a box for my friend in two minutes. It arrived beautifully wrapped and the card was such a sweet touch. Definitely ordering again!",
    },
    {
      name: "Mahmoud A.",
      occasion: "Mother's Day Box",
      stars: 5,
      text: "I had no idea what to get my mom. The builder suggested a box that fit my budget exactly, and it arrived on time. Thank you, Hadiya.",
    },
    {
      name: "Nourhan S.",
      occasion: "Engagement Box",
      stars: 4,
      text: "The wrapping and flowers were even prettier than the photos, and delivery was fast. A smooth experience start to finish.",
    },
  ],
};

const faqFor = (freeThreshold) => ({
  ar: [
    {
      q: "التوصيل بياخد وقت قد إيه؟",
      a: `داخل القاهرة والجيزة من يوم ليومين عمل، وباقي المحافظات من يومين لأربعة. والتوصيل مجاني للطلبات من ${freeThreshold} ج فأكتر.`,
    },
    {
      q: "إيه طرق الدفع المتاحة؟",
      a: "الدفع عند الاستلام متاح دلوقتي، والدفع بالبطاقة البنكية جاي قريبًا.",
    },
    {
      q: "أقدر أبدّل قطعة في البوكس؟",
      a: "أيوه — وانت بتركّب هديتك تقدر تحذف أي قطعة من البوكس المقترح، والسعر بيتحسب فورًا قبل ما تأكد الطلب.",
    },
    {
      q: "ممكن أبعت الهدية من غير ما اسمي يظهر؟",
      a: "أيوه، اكتب في رسالة الكارت اللي تحبه بس، وإحنا مش بنكتب اسم المُرسل على البوكس.",
    },
    {
      q: "لو الهدية وصلت فيها مشكلة؟",
      a: "كلمنا واتساب خلال 48 ساعة من الاستلام وهنبدّل القطعة التالفة أو نرجّع قيمتها.",
    },
  ],
  en: [
    {
      q: "How long does delivery take?",
      a: `1–2 business days in Cairo and Giza, 2–4 days for other governorates. Delivery is free on orders of ${freeThreshold} EGP or more.`,
    },
    {
      q: "What payment methods are available?",
      a: "Cash on delivery is available now; bank card payment is coming soon.",
    },
    {
      q: "Can I swap an item in the box?",
      a: "Yes — while building your gift you can remove any item from the suggested box, and the price updates instantly before you confirm.",
    },
    {
      q: "Can I send a gift anonymously?",
      a: "Yes. Write whatever you like in the card message — we never put the sender name on the box.",
    },
    {
      q: "What if something arrives damaged?",
      a: "Message us on WhatsApp within 48 hours of delivery and we will replace the damaged item or refund its value.",
    },
  ],
});

const SECTION_TITLES = {
  ar: { testimonials: "عملاؤنا بيقولوا إيه؟ 💬", faq: "أسئلة شائعة ❓" },
  en: {
    testimonials: "What our customers say 💬",
    faq: "Frequently Asked Questions ❓",
  },
};

// صور بوكسات وصلت لعملائنا — صور تجريبية للعرض
const GALLERY = {
  ar: [
    { image: "/images/g1.jpg", caption: "بوكس عيد ميلاد — القاهرة" },
    { image: "/images/g2.jpg", caption: "هدية خطوبة — الجيزة" },
    { image: "/images/g3.jpg", caption: "بوكس عيد الأم — الإسكندرية" },
    { image: "/images/g4.jpg", caption: "بوكس تخرج — المنصورة" },
    { image: "/images/g5.jpg", caption: "هدية عيد الحب — القاهرة" },
    { image: "/images/g6.jpg", caption: "بوكس مولود جديد — طنطا" },
  ],
  en: [
    { image: "/images/g1.jpg", caption: "Birthday Box — Cairo" },
    { image: "/images/g2.jpg", caption: "Engagement Gift — Giza" },
    { image: "/images/g3.jpg", caption: "Mother's Day Box — Alexandria" },
    { image: "/images/g4.jpg", caption: "Graduation Box — Mansoura" },
    { image: "/images/g5.jpg", caption: "Valentine's Gift — Cairo" },
    { image: "/images/g6.jpg", caption: "New Baby Box — Tanta" },
  ],
};

const GALLERY_TITLE = {
  ar: "📸 بوكسات وصلت لأصحابها",
  en: "📸 Boxes that reached their people",
};

export default function Home({
  onStartBuilder,
  onAddToCart,
  t,
  lang,
  products,
  boxes = [],
  settings,
}) {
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
            data-no-done
            onClick={onStartBuilder}
            className="btn btn-primary btn-lg rounded-full"
          >
            {h.buildBtn}
          </button>
          <a
            href="#boxes"
            data-no-done
            className="btn btn-outline btn-lg rounded-full"
          >
            {h.readyBtn}
          </a>
        </div>
      </section>

      {/* How it works */}
      <Reveal>
        <DealOfDay
          products={products}
          onAddToCart={onAddToCart}
          t={t}
          lang={lang}
          discountPct={settings?.dealDiscount ?? 25}
        />
      </Reveal>
      <Reveal>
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
      </Reveal>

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

      <Reveal>
        {/* Ready boxes */}
        <section id="boxes" className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="text-center text-3xl font-extrabold">
            {h.boxesTitle}
          </h2>
          <p className="mt-2 text-center text-muted">{h.boxesSub}</p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {boxes.map((box) => (
              <article key={box.id} className="card bg-base-100 p-6 shadow-md">
                <ProductImage
                  src={box.image}
                  emoji={box.emoji}
                  alt={lang === "en" ? box.nameEn : box.name}
                  className="h-48 w-full rounded-2xl"
                />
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
                      <span className="whitespace-nowrap font-semibold text-ink">
                        {item.price} {currency}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-beige-dark pt-4">
                  <span className="whitespace-nowrap text-lg font-black text-rose-dark">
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
                    className="whitespace-nowrap rounded-full bg-gold px-3 py-2 text-sm font-bold text-white transition hover:opacity-90 sm:px-5 sm:text-base"
                  >
                    {h.addToCart}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </Reveal>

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

      <Reveal>
        <BoxPreview3D lang={lang} />
      </Reveal>

      <Reveal>
        {/* Testimonials */}
        <section className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="text-center text-3xl font-extrabold">
            {SECTION_TITLES[lang].testimonials}
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS[lang].map((item) => (
              <figure
                key={item.name}
                className="card bg-base-100 p-6 shadow-md"
              >
                <p className="text-lg">
                  {"⭐".repeat(item.stars)}
                  {"☆".repeat(5 - item.stars)}
                </p>
                <blockquote className="mt-3 flex-1 leading-relaxed text-muted">
                  “{item.text}”
                </blockquote>
                <figcaption className="mt-4 border-t border-beige-dark pt-3">
                  <span className="font-extrabold">{item.name}</span>
                  <span className="ms-2 text-sm font-semibold text-rose-dark">
                    {item.occasion}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Customer gallery */}
      <section className="bg-beige-dark/50 px-4 py-14">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-extrabold">
            {GALLERY_TITLE[lang]}
          </h2>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
            {GALLERY[lang].map((item) => (
              <figure
                key={item.image}
                className="group relative overflow-hidden rounded-3xl shadow-md"
              >
                <ProductImage
                  src={item.image}
                  emoji="🎁"
                  alt={item.caption}
                  className="h-56 w-full transition duration-300 group-hover:scale-105 md:h-64"
                />
                <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/60 to-transparent px-4 pb-3 pt-10 font-bold text-white">
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <Reveal>
        {/* FAQ */}
        <section className="bg-beige-dark/50 px-4 py-14">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-center text-3xl font-extrabold">
              {SECTION_TITLES[lang].faq}
            </h2>
            <div className="mt-10 space-y-3">
              {faqFor(settings?.freeThreshold ?? 1000)[lang].map((item) => (
                <div
                  key={item.q}
                  className="collapse collapse-arrow bg-base-100 shadow-md"
                >
                  <input type="checkbox" />
                  <div className="collapse-title font-extrabold">{item.q}</div>
                  <div className="collapse-content leading-relaxed text-muted">
                    <p>{item.a}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* Final CTA */}
      <section className="px-4 py-16 text-center">
        <h2 className="mx-auto max-w-xl text-3xl font-black leading-snug md:text-4xl">
          {h.ctaTitle}
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-muted">{h.ctaSub}</p>
        <button
          type="button"
          data-no-done
          onClick={onStartBuilder}
          className="btn btn-primary btn-lg mt-7 rounded-full"
        >
          {h.ctaBtn}
        </button>
      </section>
    </main>
  );
}
