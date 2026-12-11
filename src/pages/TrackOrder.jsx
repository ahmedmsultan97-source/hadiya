import { useEffect, useState } from "react";

// صفحة مستقلة «تتبع طلبك»: العميل يدخل رقم الطلب + رقم الموبايل (تحقق خفيف)
// ويشوف خط زمني بصري: تم الاستلام → بيتم تجهيز الهدية → خرج للتوصيل → تم التوصيل
// كل مرحلة بتوقيتها، والوقت بيتسجل لما الأدمن يغيّر الحالة من لوحة التحكم.
// الستاتوسات الحالية في الأدمن: 'جديد — بيتم تجهيزه' / 'تم الشحن' / 'تم التوصيل' / 'ملغي'
const STAGE_FOR_STATUS = {
  "جديد — بيتم تجهيزه": 1,
  "تم الشحن": 2,
  "تم التوصيل": 3,
};

function digitsOnly(v) {
  return String(v || "").replace(/\D/g, "");
}

function phonesMatch(a, b) {
  const x = digitsOnly(a);
  const y = digitsOnly(b);
  if (!x || !y) return false;
  // نقارن آخر 9 أرقام عشان نستحمل 0 في الأول أو +20
  return x.slice(-9) === y.slice(-9);
}

// عرض تاريخ التوصيل المختار لو موجود في الطلب
function deliveryText(order) {
  if (!order.deliveryDate) return "";
  const d = new Date(order.deliveryDate + "T12:00:00").toLocaleDateString(
    "ar-EG",
    { weekday: "long", day: "numeric", month: "long" },
  );
  return `📅 التوصيل: ${d}${order.deliverySlot ? ` — ${order.deliverySlot}` : ""}`;
}

export default function TrackOrder({
  orders,
  initialNumber = null,
  onTrackAgain,
  t,
  lang,
}) {
  const K = t.track;
  const cur = t.shop.currency;
  const [numberInput, setNumberInput] = useState("");
  const [phoneInput, setPhoneInput] = useState("");
  const [order, setOrder] = useState(null);
  const [error, setError] = useState("");

  const findOrder = (num) =>
    orders.find((o) => String(o.number) === String(num).trim());

  // جاي من «حسابي» أو من شاشة تأكيد الطلب: الطلب بتاعه أصلًا، نعرضه على طول
  useEffect(() => {
    if (initialNumber) {
      const found = findOrder(initialNumber);
      if (found) {
        setNumberInput(String(initialNumber));
        setOrder(found);
        setError("");
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialNumber]);

  const search = (e) => {
    if (e) e.preventDefault();
    setOrder(null);
    if (!numberInput.trim() || !phoneInput.trim()) {
      setError(K.errFill);
      return;
    }
    const found = findOrder(numberInput);
    if (!found) {
      setError(K.errNotFound);
      return;
    }
    if (!phonesMatch(found.phone, phoneInput)) {
      setError(K.errPhone);
      return;
    }
    setError("");
    setOrder(found);
  };

  const reset = () => {
    setOrder(null);
    setError("");
    setNumberInput("");
    setPhoneInput("");
    if (onTrackAgain) onTrackAgain();
  };

  const formatTime = (at) => {
    if (!at) return null;
    const d = new Date(at);
    if (Number.isNaN(d.getTime())) return String(at);
    return d.toLocaleString(lang === "ar" ? "ar-EG" : "en-EG", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  // توقيت كل مرحلة من سجل الحالات (بيتسجل في App لما الأدمن يغيّر الحالة)
  // طلبات قديمة من غير سجل: مرحلة الاستلام بتاخد تاريخ الطلب، والباقي من غير توقيت
  const timeForStage = (ord, idx) => {
    const history = ord.statusHistory || [];
    const statusForStage = [
      null,
      "جديد — بيتم تجهيزه",
      "تم الشحن",
      "تم التوصيل",
    ][idx];
    if (idx === 0) {
      const first = history[0];
      return first ? first.at : ord.date;
    }
    const entry = [...history]
      .reverse()
      .find((h) => h.status === statusForStage);
    return entry ? entry.at : null;
  };

  const renderResult = () => {
    const cancelled = order.status === "ملغي";
    const currentIdx = cancelled ? -1 : (STAGE_FOR_STATUS[order.status] ?? 1);
    // لو اتلغى: المراحل اللي خلصت قبل الإلغاء تفضل معلّمة
    const doneBeforeCancel = cancelled
      ? Math.max(
          0,
          ...(order.statusHistory || []).map(
            (h) => STAGE_FOR_STATUS[h.status] ?? -1,
          ),
        )
      : -1;
    const cancelledAt = (order.statusHistory || []).find(
      (h) => h.status === "ملغي",
    )?.at;

    return (
      <div className="mt-10">
        {cancelled ? (
          <div className="alert alert-error shadow-md">
            <span className="font-black">{K.cancelled}</span>
            <span>
              {K.cancelledNote}
              {cancelledAt ? ` — ${formatTime(cancelledAt)}` : ""}
            </span>
          </div>
        ) : currentIdx === 3 ? (
          <div className="alert alert-success shadow-md">
            <span className="font-black">{K.deliveredNote}</span>
          </div>
        ) : null}

        {/* ملخص الطلب */}
        <section className="card mt-6 bg-base-100 p-6 shadow-md">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-xl font-black">{K.orderNo(order.number)}</h2>
            <span
              className={`rounded-full px-3 py-1 text-sm font-bold text-white ${cancelled ? "bg-red-500" : "bg-gold"}`}
            >
              {t.statusMap[order.status] || order.status}
            </span>
          </div>
          <p className="mt-2 text-muted">
            {order.name} • {order.city} — {order.address}
          </p>
          <p className="mt-1 text-sm text-muted">
            {order.date} • {K.total}: {order.total} {cur}
            {deliveryText(order) && (
              <>
                <br />
                {deliveryText(order)}
              </>
            )}
          </p>
          <ul className="mt-3 space-y-1 text-muted">
            {order.items.map((item) => (
              <li key={item.key}>
                {item.emoji} {item.name} × {item.qty} — {item.price * item.qty}{" "}
                {cur}
              </li>
            ))}
          </ul>
        </section>

        {/* الخط الزمني */}
        <ol className="mt-8 space-y-0">
          {K.stages.map((label, idx) => {
            const done = cancelled
              ? idx <= doneBeforeCancel
              : idx < currentIdx || currentIdx === 3;
            const current =
              !cancelled && idx === currentIdx && currentIdx !== 3;
            const at = timeForStage(order, idx);
            const isLast = idx === K.stages.length - 1;
            return (
              <li key={label} className="relative flex gap-4 pb-8 last:pb-0">
                {!isLast && (
                  <span
                    aria-hidden
                    className={`absolute inset-s-4.75 top-10 h-[calc(100%-2.5rem)] w-1 rounded ${done ? "bg-rose-dark" : "bg-beige-dark"}`}
                  />
                )}
                <span
                  className={`relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-lg font-black ${
                    done
                      ? "bg-rose-dark text-white"
                      : current
                        ? "bg-white text-rose-dark ring-2 ring-rose-dark"
                        : "bg-beige-dark text-muted"
                  }`}
                >
                  {done ? "✓" : idx + 1}
                </span>
                <div className="pt-1">
                  <p
                    className={`font-extrabold ${done || current ? "text-ink" : "text-muted"}`}
                  >
                    {label}
                    {current && (
                      <span className="ms-2 rounded-full bg-rose px-2 py-0.5 text-xs font-bold text-white">
                        {K.current}
                      </span>
                    )}
                  </p>
                  <p className="mt-0.5 text-sm text-muted">
                    {at ? formatTime(at) : K.pending}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>

        <button
          type="button"
          onClick={reset}
          className="btn btn-outline mt-8 rounded-full"
        >
          {K.trackAgain}
        </button>
      </div>
    );
  };

  return (
    <main className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="text-center text-4xl font-black">{K.title}</h1>
      <p className="mt-3 text-center text-muted">{K.subtitle}</p>

      {order ? (
        renderResult()
      ) : (
        <form
          onSubmit={search}
          className="card mt-10 bg-base-100 p-6 shadow-md md:p-8"
        >
          <div className="grid gap-4">
            <div>
              <label className="mb-1.5 block font-bold">{K.numberLabel}</label>
              <input
                value={numberInput}
                onChange={(e) => setNumberInput(e.target.value)}
                className="input input-bordered w-full rounded-2xl text-base"
                placeholder={K.numberPh}
                inputMode="numeric"
                dir="ltr"
              />
            </div>
            <div>
              <label className="mb-1.5 block font-bold">{K.phoneLabel}</label>
              <input
                value={phoneInput}
                onChange={(e) => setPhoneInput(e.target.value)}
                className="input input-bordered w-full rounded-2xl text-base"
                placeholder={K.phonePh}
                inputMode="tel"
                dir="ltr"
              />
            </div>
            {error && (
              <div className="alert alert-error font-bold">{error}</div>
            )}
            <button
              type="submit"
              className="btn btn-primary btn-lg w-full rounded-full"
            >
              {K.searchBtn}
            </button>
          </div>
        </form>
      )}
    </main>
  );
}
