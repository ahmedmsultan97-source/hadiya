import Logo from "../components/Logo";

// صفحة «من نحن» — المحتوى بالعربي والإنجليزي حسب لغة الموقع
const CONTENT = {
  ar: {
    title: "من نحن 🎁",
    intro:
      "«هديّة» بدأت من سؤال بسيط بيتكرر قبل كل مناسبة: «أجيب هدية إيه؟». إحنا بنحوّل الحيرة دي لتجربة سهلة وممتعة — تقولنا المناسبة والميزانية واهتمامات اللي هتهديه، وإحنا نركّب لك بوكس جاهز بتغليف أنيق وكارت برسالتك، ويوصل لحد باب بيته.",
    valuesTitle: "إحنا بنؤمن بـ",
    values: [
      {
        icon: "💝",
        title: "الهدية الصح",
        text: "هدية مدروسة على ذوق صاحبها وميزانيتك، مش أي حاجة والسلام.",
      },
      {
        icon: "✨",
        title: "التفاصيل الصغيرة",
        text: "التغليف والكارت والفيونكة — التفاصيل هي اللي بتخلي الهدية تتحس.",
      },
      {
        icon: "🤝",
        title: "راحتك أولًا",
        text: "من التركيب للتوصيل للتتبع، كل خطوة معمولة عشان توفر وقتك ومجهودك.",
      },
    ],
    stats: [
      { value: "+1200", label: "بوكس وصل لأصحابه" },
      { value: "27", label: "محافظة بنوصلها" },
      { value: "4.9⭐", label: "تقييم عملائنا" },
    ],
    ctaTitle: "جاهز تهدي حد بتحبه؟",
    ctaBtn: "ركّب هديتك دلوقتي 🎁",
  },
  en: {
    title: "About Us 🎁",
    intro:
      'Hadiya started with one simple question before every occasion: "What gift should I get?" We turn that confusion into an easy, joyful experience — tell us the occasion, your budget, and what they love, and we build a ready box with elegant wrapping and a card with your message, delivered to their door.',
    valuesTitle: "What we believe in",
    values: [
      {
        icon: "💝",
        title: "The right gift",
        text: "A gift chosen for their taste and your budget — never just anything.",
      },
      {
        icon: "✨",
        title: "The little details",
        text: "Wrapping, card, and ribbon — details are what make a gift felt.",
      },
      {
        icon: "🤝",
        title: "Your comfort first",
        text: "From building to delivery to tracking, every step saves you time and effort.",
      },
    ],
    stats: [
      { value: "+1200", label: "Boxes delivered" },
      { value: "27", label: "Governorates served" },
      { value: "4.9⭐", label: "Customer rating" },
    ],
    ctaTitle: "Ready to gift someone you love?",
    ctaBtn: "Build your gift now 🎁",
  },
};

export default function About({ lang, onStartBuilder }) {
  const c = CONTENT[lang] || CONTENT.ar;

  return (
    <main className="mx-auto max-w-4xl px-4 py-14">
      <div className="text-center">
        <Logo className="mx-auto h-24 w-24" />
        <h1 className="mt-4 text-4xl font-black">{c.title}</h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-loose text-muted">
          {c.intro}
        </p>
      </div>

      <div className="stats stats-vertical mt-12 w-full shadow-md md:stats-horizontal">
        {c.stats.map((stat) => (
          <div key={stat.label} className="stat text-center">
            <div className="stat-value text-primary">{stat.value}</div>
            <div className="stat-desc mt-1 text-sm font-semibold">
              {stat.label}
            </div>
          </div>
        ))}
      </div>

      <h2 className="mt-14 text-center text-3xl font-extrabold">
        {c.valuesTitle}
      </h2>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {c.values.map((value) => (
          <div
            key={value.title}
            className="card bg-base-100 p-6 text-center shadow-md"
          >
            <p className="text-4xl">{value.icon}</p>
            <h3 className="mt-3 text-xl font-bold">{value.title}</h3>
            <p className="mt-2 leading-relaxed text-muted">{value.text}</p>
          </div>
        ))}
      </div>

      <section className="py-14 text-center">
        <h2 className="text-3xl font-black">{c.ctaTitle}</h2>
        <button
          type="button"
          onClick={onStartBuilder}
          className="btn btn-primary btn-lg mt-7 rounded-full"
        >
          {c.ctaBtn}
        </button>
      </section>
    </main>
  );
}
