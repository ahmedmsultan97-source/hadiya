import { useEffect, useState } from "react";

// شريط عروض أعلى الموقع — رسائل بتلف تلقائيًا، ويتقفل ويتحفظ اختيار القفل
const MESSAGES = {
  ar: [
    "🚚 توصيل مجاني للطلبات من 1000 ج فأكتر",
    "🎉 خصم 10% بكود HADIYA10 على أول طلب",
    "💌 كارت برسالتك وتغليف أنيق مع كل بوكس",
  ],
  en: [
    "🚚 Free delivery on orders of 1000 EGP or more",
    "🎉 10% off your first order with code HADIYA10",
    "💌 A card with your message and elegant wrapping with every box",
  ],
};

export default function PromoBar({ lang, onNavigate }) {
  const [index, setIndex] = useState(0);
  const [dismissed, setDismissed] = useState(() => {
    try {
      return localStorage.getItem("hadiya-promo-dismissed") === "1";
    } catch {
      return false;
    }
  });

  const messages = MESSAGES[lang] || MESSAGES.ar;

  useEffect(() => {
    if (dismissed) return;
    const timer = setInterval(
      () => setIndex((i) => (i + 1) % messages.length),
      4000,
    );
    return () => clearInterval(timer);
  }, [dismissed, messages.length]);

  if (dismissed) return null;

  const close = () => {
    setDismissed(true);
    try {
      localStorage.setItem("hadiya-promo-dismissed", "1");
    } catch {
      // تجاهل — الشريط هيظهر تاني مع الريلود بس
    }
  };

  return (
    <div className="relative bg-rose-dark px-10 py-2.5 text-center text-sm font-bold text-white">
      <button
        type="button"
        onClick={() => onNavigate && onNavigate("shop")}
        className="transition hover:opacity-90"
      >
        {messages[index % messages.length]}
      </button>
      <button
        type="button"
        onClick={close}
        aria-label={lang === "ar" ? "اقفل الشريط" : "Close"}
        className="absolute inset-e-3 top-1/2 -translate-y-1/2 rounded-full px-2 py-0.5 text-base leading-none transition hover:bg-white/20"
      >
        ✕
      </button>
    </div>
  );
}
