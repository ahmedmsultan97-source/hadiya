import { useState } from "react";
import CardQr from "../components/CardQr";
import ProductImage from "../components/ProductImage";
import { categories } from "../data/products";
import { customerWhatsappLink, orderStatusMessage } from "../data/contact";
import { showDone } from "../data/done";
import WhatsAppIcon from "../components/WhatsAppIcon";
import {
  SLOT_EN,
  PAYMENT_EN,
  PAYMENT_STATUS_EN,
  CORP_OCCASION_EN,
  displayValue,
  formatStoredDate,
} from "../data/displayValues";

const EMPTY_FORM = {
  id: null,
  name: "",
  nameEn: "",
  price: "",
  category: "بوكسات",
  emoji: "🎁",
  image: "",
  desc: "",
};

const STATUSES = ["جديد — بيتم تجهيزه", "تم الشحن", "تم التوصيل", "ملغي"];

// عرض تاريخ التوصيل المختار لو موجود في الطلب
function deliveryText(order, lang = "ar") {
  if (!order.deliveryDate) return "";
  const d = new Date(order.deliveryDate + "T12:00:00").toLocaleDateString(
    lang === "ar" ? "ar-EG" : "en-EG",
    { weekday: "long", day: "numeric", month: "long" },
  );
  return `${lang === "ar" ? "📅 التوصيل" : "📅 Delivery"}: ${d}${order.deliverySlot ? ` — ${displayValue(SLOT_EN, order.deliverySlot, lang)}` : ""}`;
}

// وقت إنشاء الطلب من أول حالة مسجلة
function orderTime(order) {
  const at = order.statusHistory?.[0]?.at;
  return at ? new Date(at).getTime() : 0;
}

export default function Admin({
  orders,
  reviews,
  onUpdateOrderStatus,
  t,
  lang = "ar",
  products = [],
  onSaveProduct,
  onDeleteProduct,
  onResetCatalog,
  corpRequests = [],
  settings,
  onSaveSettings,
  boxes = [],
  onSaveBox,
  couponsList = [],
  onSaveCoupon,
  onDeleteCoupon,
  feedbackList = [],
  onDeleteFeedback,
  onChangePassword,
  onDeleteReview,
}) {
  const D = t.admin;
  const cur = t.shop.currency;
  const numLocale = lang === "ar" ? "ar-EG" : "en-EG";
  const CITY_EN = {
    القاهرة: "Cairo",
    الجيزة: "Giza",
    الإسكندرية: "Alexandria",
    المنصورة: "Mansoura",
    أسيوط: "Assiut",
    طنطا: "Tanta",
    "مدينة أخرى": "Other city",
  };
  const L = {
    ar: {
      overview: "📊 نظرة عامة",
      orders: "📦 الطلبات",
      products: "🛍️ المنتجات",
      corp: "🏢 الشركات",
      settings: "⚙️ الإعدادات",
      coupons: "🎟️ الكوبونات",
      boxesTab: "🎁 البوكسات",
      title: "نظرة عامة على المبيعات",
      subtitle: "ملخص مبيعات «هديّة» ونشاط الطلبات",
      last30: "آخر 30 يوم",
      totalSales: "إجمالي المبيعات",
      vsLast: "مقارنة بالشهر اللي فات",
      avgOrder: "متوسط قيمة الطلب",
      fromOrders: (n) => `من ${n} طلب نشط`,
      ordersGrowth: "نمو الطلبات",
      totalOrders: "إجمالي الطلبات المسجلة",
      productsReviews: (p, r) => `${p} منتج • ${r} تقييم ⭐`,
      todayOrders: (n) => `${n} طلب النهارده`,
      customers: "حجم العملاء",
      boughtFromUs: "عميل اشترى من عندنا",
      goal: (pct, g) => `وصلنا لـ ${pct}% من هدف ${g} عميل 🎯`,
      salesStats: "إحصائيات المبيعات",
      last7: "آخر 7 أيام",
      topCities: "أكتر المدن طلبًا 📍",
      noOrdersYet: "لسه مفيش طلبات — أول طلب هيظهر هنا 🎁",
      orderWord: "طلب",
      manageProducts: "🛍️ إدارة المنتجات",
      edit: "تعديل",
      addNew: "إضافة منتج جديد",
      namePh: "اسم المنتج *",
      nameEnPh: "الاسم بالإنجليزي (اختياري)",
      pricePh: "السعر بالجنيه *",
      emojiPh: "إيموجي 🎁",
      imagePh: "رابط صورة (اختياري)",
      descPh: "وصف قصير",
      saveEdit: "احفظ التعديل",
      addProduct: "إضافة المنتج ➕",
      cancelEdit: "إلغاء التعديل",
      resetCatalog: "↩️ رجّع المنتجات الأصلية",
      catalogNote:
        "التعديلات بتتحفظ في متصفحك وبتظهر في المتجر فورًا. مع الخادم الحقيقي هتتحفظ لكل العملاء.",
      editBtn: "تعديل",
      deleteBtn: "حذف",
      corpTitle: "🏢 طلبات هدايا الشركات",
      noCorp: "لسه مفيش طلبات شركات.",
      qty: "الكمية",
      boxes: "بوكس",
      budget: "ميزانية البوكس",
      occasion: "المناسبة",
      details: "تفاصيل",
      anonymous: (n, p) =>
        `🕵️ إهداء مجهول — المستلم: ${n} • ${p} (اسم المُرسل مخفي)`,
      payStatus: "💳 حالة الدفع",
      fawryCode: "كود فوري",
      wallet: "محفظة",
      cardMsg: "💌 رسالة الكارت",
      sendWa: "ابعت تحديث واتساب للعميل",
      waHint:
        "غيّر حالة الطلب من القائمة فوق، وبعدين دوس الزر — هيفتح واتساب برسالة جاهزة على رقم العميل حسب المرحلة.",
      fillNamePrice: "اكتب اسم المنتج وسعر أكبر من صفر ✍️",
      edited: "اتعدّل المنتج ✓",
      added: "اتضاف المنتج ✓ هيظهر في المتجر على طول",
      resetDone: "رجعنا للمنتجات الأصلية ✓",
      delivery: "📅 التوصيل",
    },
    en: {
      overview: "📊 Overview",
      orders: "📦 Orders",
      products: "🛍️ Products",
      corp: "🏢 Corporate",
      settings: "⚙️ Settings",
      coupons: "🎟️ Coupons",
      boxesTab: "🎁 Boxes",
      title: "Sales Overview",
      subtitle: "Your Hadiya sales summary and order activity",
      last30: "Last 30 days",
      totalSales: "Total Sales",
      vsLast: "vs last month",
      avgOrder: "Average Order Value",
      fromOrders: (n) => `from ${n} active orders`,
      ordersGrowth: "Orders Growth",
      totalOrders: "Total registered orders",
      productsReviews: (p, r) => `${p} products • ${r} reviews ⭐`,
      todayOrders: (n) => `${n} orders today`,
      customers: "Customers Volume",
      boughtFromUs: "customers bought from us",
      goal: (pct, g) => `Reached ${pct}% of the ${g}-customer goal 🎯`,
      salesStats: "Sales Statistics",
      last7: "Last 7 days",
      topCities: "Top Cities by Orders 📍",
      noOrdersYet: "No orders yet — the first one will show here 🎁",
      orderWord: "orders",
      manageProducts: "🛍️ Product Management",
      edit: "Edit",
      addNew: "Add a new product",
      namePh: "Product name *",
      nameEnPh: "English name (optional)",
      pricePh: "Price in EGP *",
      emojiPh: "Emoji 🎁",
      imagePh: "Image URL (optional)",
      descPh: "Short description",
      saveEdit: "Save changes",
      addProduct: "Add product ➕",
      cancelEdit: "Cancel editing",
      resetCatalog: "↩️ Restore original products",
      catalogNote:
        "Changes are saved in your browser and appear in the shop instantly. With a real server they will apply to all customers.",
      editBtn: "Edit",
      deleteBtn: "Delete",
      corpTitle: "🏢 Corporate Gift Requests",
      noCorp: "No corporate requests yet.",
      qty: "Quantity",
      boxes: "boxes",
      budget: "Budget per box",
      occasion: "Occasion",
      details: "Details",
      anonymous: (n, p) =>
        `🕵️ Anonymous gift — recipient: ${n} • ${p} (sender hidden)`,
      payStatus: "💳 Payment status",
      fawryCode: "Fawry code",
      wallet: "Wallet",
      cardMsg: "💌 Card message",
      sendWa: "Send WhatsApp update to customer",
      waHint:
        "Change the order status above, then tap the button — WhatsApp opens with a ready message for that stage.",
      fillNamePrice: "Enter a product name and a price above zero ✍️",
      edited: "Product updated ✓",
      added: "Product added ✓ it is live in the shop now",
      resetDone: "Original products restored ✓",
      delivery: "📅 Delivery",
    },
  }[lang];
  const [tab, setTab] = useState("overview");

  const activeOrders = orders.filter((o) => o.status !== "ملغي");
  const revenue = activeOrders.reduce((sum, o) => sum + o.total, 0);
  const reviewsCount = Object.values(reviews).reduce(
    (sum, list) => sum + list.length,
    0,
  );
  const customers = new Set(activeOrders.map((o) => o.userEmail || o.phone))
    .size;
  const avgOrder = activeOrders.length
    ? Math.round(revenue / activeOrders.length)
    : 0;

  // مقارنة آخر 30 يوم بالـ 30 اللي قبلهم — نسبة نمو المبيعات
  const now = Date.now();
  const day = 24 * 60 * 60 * 1000;
  const last30 = activeOrders
    .filter((o) => orderTime(o) > now - 30 * day)
    .reduce((s, o) => s + o.total, 0);
  const prev30 = activeOrders
    .filter(
      (o) => orderTime(o) <= now - 30 * day && orderTime(o) > now - 60 * day,
    )
    .reduce((s, o) => s + o.total, 0);
  const growth =
    prev30 > 0 ? Math.round(((last30 - prev30) / prev30) * 100) : null;

  // مبيعات آخر 7 أيام للرسم البياني
  const week = Array.from({ length: 7 }, (_, i) => {
    const start = new Date(now - (6 - i) * day);
    start.setHours(0, 0, 0, 0);
    const end = start.getTime() + day;
    const total = activeOrders
      .filter((o) => orderTime(o) >= start.getTime() && orderTime(o) < end)
      .reduce((s, o) => s + o.total, 0);
    return {
      label: start.toLocaleDateString(numLocale, { weekday: "short" }),
      total,
    };
  });
  const weekMax = Math.max(1, ...week.map((d) => d.total));

  // أكتر المدن طلبًا
  const cityCounts = {};
  activeOrders.forEach((o) => {
    if (o.city) cityCounts[o.city] = (cityCounts[o.city] || 0) + 1;
  });
  const topCities = Object.entries(cityCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);
  const cityMax = Math.max(1, ...topCities.map(([, n]) => n));

  // هدف العملاء الشهري — نسبة الوصول للعداد الدائري
  const customerGoal = 50;
  const goalPct = Math.min(100, Math.round((customers / customerGoal) * 100));

  const [form, setForm] = useState(EMPTY_FORM);
  const [formMsg, setFormMsg] = useState("");
  const [settingsForm, setSettingsForm] = useState(
    settings || {
      deliveryFee: 60,
      freeThreshold: 1000,
      dealDiscount: 25,
      promoAr: "",
      promoEn: "",
    },
  );
  const [settingsMsg, setSettingsMsg] = useState("");
  const [couponForm, setCouponForm] = useState({
    code: "",
    type: "percent",
    value: "",
    min: "",
  });
  const [boxEdits, setBoxEdits] = useState({});
  const [pw, setPw] = useState({ current: "", next: "", confirm: "" });
  const [pwMsg, setPwMsg] = useState("");
  const S =
    lang === "ar"
      ? {
          settingsTitle: "⚙️ إعدادات الموقع",
          settingsHint: "أي تعديل هنا بيسمع في صفحات العميل فورًا.",
          deliveryFee: "رسوم التوصيل (جنيه)",
          freeThreshold: "التوصيل المجاني من (جنيه)",
          dealDiscount: "خصم عرض اليوم (%)",
          promoAr: "رسالة الشريط العلوي (عربي)",
          promoEn: "رسالة الشريط العلوي (إنجليزي)",
          save: "احفظ الإعدادات ✓",
          saved: "اتحفظت الإعدادات وظهرت عند العميل ✓",
          couponsTitle: "🎟️ أكواد الخصم",
          code: "الكود (مثال: SALE20)",
          percent: "نسبة %",
          fixed: "مبلغ ثابت",
          ship: "توصيل مجاني",
          value: "القيمة",
          min: "حد أدنى للطلب (اختياري)",
          addCoupon: "إضافة الكوبون ➕",
          boxesTitle: "🎁 البوكسات الجاهزة",
          boxName: "اسم البوكس",
          boxPrice: "السعر",
          saveBox: "احفظ ✓",
        }
      : {
          settingsTitle: "⚙️ Site Settings",
          settingsHint: "Any change here appears on customer pages instantly.",
          deliveryFee: "Delivery fee (EGP)",
          freeThreshold: "Free delivery from (EGP)",
          dealDiscount: "Deal of the day discount (%)",
          promoAr: "Top bar message (Arabic)",
          promoEn: "Top bar message (English)",
          save: "Save settings ✓",
          saved: "Settings saved and live for customers ✓",
          couponsTitle: "🎟️ Discount Codes",
          code: "Code (e.g. SALE20)",
          percent: "Percent %",
          fixed: "Fixed amount",
          ship: "Free delivery",
          value: "Value",
          min: "Minimum order (optional)",
          addCoupon: "Add coupon ➕",
          boxesTitle: "🎁 Ready Boxes",
          boxName: "Box name",
          boxPrice: "Price",
          saveBox: "Save ✓",
        };
  const setF = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  const submitProduct = () => {
    if (!form.name.trim() || !(Number(form.price) > 0)) {
      setFormMsg(L.fillNamePrice);
      return;
    }
    onSaveProduct({
      ...form,
      name: form.name.trim(),
      price: Number(form.price),
    });
    setFormMsg(form.id ? L.edited : L.added);
    setForm(EMPTY_FORM);
  };

  const tabs = [
    { id: "overview", label: L.overview },
    {
      id: "orders",
      label: `${L.orders}${orders.length ? ` (${orders.length})` : ""}`,
    },
    { id: "products", label: L.products },
    {
      id: "corp",
      label: `${L.corp}${corpRequests.length ? ` (${corpRequests.length})` : ""}`,
    },
    { id: "boxes", label: L.boxesTab },
    { id: "coupons", label: L.coupons },
    { id: "settings", label: L.settings },
    { id: "reviews", label: lang === "ar" ? "⭐ التقييمات" : "⭐ Reviews" },
    {
      id: "feedback",
      label: `${lang === "ar" ? "💬 الشكاوى والمقترحات" : "💬 Feedback"}${feedbackList.length ? ` (${feedbackList.length})` : ""}`,
    },
  ];

  return (
    <main className="mx-auto max-w-7xl px-4 py-8">
      {/* شريط التبويبات العلوي — زي داشبورد Salesly */}
      <nav className="flex items-center gap-1 overflow-x-auto rounded-full bg-base-100 p-1.5 shadow-md sm:flex-wrap sm:justify-center">
        {tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`whitespace-nowrap rounded-full px-5 py-2 font-bold transition ${tab === item.id ? "bg-rose-dark text-white shadow" : "text-muted hover:bg-beige hover:text-ink"}`}
          >
            {item.label}
          </button>
        ))}
      </nav>

      {tab === "overview" && (
        <>
          <div className="mt-8 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h1 className="text-3xl font-black">{L.title}</h1>
              <p className="mt-1 text-muted">{L.subtitle}</p>
            </div>
            <span className="rounded-full bg-base-100 px-4 py-2 text-sm font-bold text-muted shadow">
              {L.last30}
            </span>
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            {/* عمود المبيعات */}
            <div className="flex flex-col gap-4">
              <section className="rounded-3xl bg-linear-to-l from-rose-dark to-[#8E4A5B] p-6 text-white shadow-lg">
                <p className="font-bold opacity-90">{L.totalSales}</p>
                <p className="mt-2 text-4xl font-black">
                  {revenue.toLocaleString(numLocale)} {cur}
                </p>
                {growth !== null && (
                  <p className="mt-3 text-sm">
                    <span
                      className="rounded-full bg-white/25 px-2.5 py-0.5 font-black"
                      dir="ltr"
                    >
                      {growth >= 0 ? "+" : ""}
                      {growth}%
                    </span>
                    <span className="ms-2 opacity-90">{L.vsLast}</span>
                  </p>
                )}
              </section>
              <section className="rounded-3xl bg-base-100 p-6 shadow-md">
                <p className="font-bold text-muted">{L.avgOrder}</p>
                <p className="mt-2 text-3xl font-black">
                  {avgOrder.toLocaleString(numLocale)} {cur}
                </p>
                <p className="mt-2 text-sm text-muted">
                  {L.fromOrders(activeOrders.length)}
                </p>
              </section>
            </div>

            {/* نمو الطلبات */}
            <section className="rounded-3xl bg-base-100 p-6 shadow-md">
              <h2 className="font-extrabold">{L.ordersGrowth}</h2>
              <p className="mt-4 text-4xl font-black">
                {orders.length.toLocaleString(numLocale)}
              </p>
              <p className="mt-1 text-sm text-muted">{L.totalOrders}</p>
              <div className="mt-5 h-4 overflow-hidden rounded-full bg-beige-dark">
                <div
                  className="h-full rounded-full bg-linear-to-l from-rose to-gold transition-all"
                  style={{ width: `${Math.min(100, orders.length * 4)}%` }}
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-sm font-bold">
                <span className="text-muted">
                  {L.productsReviews(products.length, reviewsCount)}
                </span>
                <span className="text-rose-dark">
                  {L.todayOrders(
                    activeOrders.filter((o) => orderTime(o) > now - day).length,
                  )}
                </span>
              </div>
            </section>

            {/* حجم العملاء — عداد نصف دائري */}
            <section className="rounded-3xl bg-base-100 p-6 text-center shadow-md">
              <h2 className="text-start font-extrabold">{L.customers}</h2>
              <svg
                viewBox="0 0 200 110"
                className="mx-auto mt-2 w-56 max-w-full"
              >
                <path
                  d="M 20 100 A 80 80 0 0 1 180 100"
                  fill="none"
                  stroke="#EFE3D0"
                  strokeWidth="18"
                  strokeLinecap="round"
                />
                <path
                  d="M 20 100 A 80 80 0 0 1 180 100"
                  fill="none"
                  stroke="#D98A9E"
                  strokeWidth="18"
                  strokeLinecap="round"
                  strokeDasharray={`${(goalPct / 100) * 251.3} 251.3`}
                />
              </svg>
              <p className="-mt-12 text-4xl font-black">
                {customers.toLocaleString(numLocale)}
              </p>
              <p className="mt-1 font-bold text-muted">{L.boughtFromUs}</p>
              <p className="mt-3 text-sm text-muted">
                {L.goal(goalPct, customerGoal)}
              </p>
            </section>
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-5">
            {/* إحصائيات آخر 7 أيام */}
            <section className="rounded-3xl bg-base-100 p-6 shadow-md lg:col-span-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-extrabold">{L.salesStats}</h2>
                <span className="rounded-full bg-rose-dark px-4 py-1 text-sm font-bold text-white">
                  {L.last7}
                </span>
              </div>
              <div className="mt-6 flex h-44 items-end gap-3">
                {week.map((d, i) => (
                  <div
                    key={i}
                    className="flex flex-1 flex-col items-center gap-2"
                  >
                    <span className="text-xs font-black text-rose-dark">
                      {d.total > 0 ? d.total.toLocaleString(numLocale) : ""}
                    </span>
                    <div
                      className={`w-full rounded-t-2xl transition-all ${i === 6 ? "bg-linear-to-t from-rose-dark to-rose" : "bg-beige-dark"}`}
                      style={{
                        height: `${Math.max(4, (d.total / weekMax) * 120)}px`,
                      }}
                    />
                    <span className="text-xs font-bold text-muted">
                      {d.label}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* أكتر المدن طلبًا */}
            <section className="rounded-3xl bg-base-100 p-6 shadow-md lg:col-span-2">
              <h2 className="font-extrabold">{L.topCities}</h2>
              {topCities.length === 0 ? (
                <p className="mt-6 text-center text-muted">{L.noOrdersYet}</p>
              ) : (
                <ul className="mt-5 space-y-4">
                  {topCities.map(([city, count]) => (
                    <li key={city}>
                      <div className="flex items-center justify-between font-bold">
                        <span>
                          {lang === "ar" ? city : CITY_EN[city] || city}
                        </span>
                        <span className="text-rose-dark">
                          {count} {L.orderWord}
                        </span>
                      </div>
                      <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-beige-dark">
                        <div
                          className="h-full rounded-full bg-linear-to-l from-gold to-rose"
                          style={{ width: `${(count / cityMax) * 100}%` }}
                        />
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        </>
      )}

      {tab === "products" && (
        <>
          <h2 className="mt-10 text-2xl font-extrabold">{L.manageProducts}</h2>
          <section className="mt-6 rounded-3xl bg-base-100 p-6 shadow-md">
            <h3 className="font-extrabold">
              {form.id ? `${L.edit}: ${form.name}` : L.addNew}
            </h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <input
                value={form.name}
                onChange={setF("name")}
                placeholder={L.namePh}
                className="input input-bordered rounded-2xl"
              />
              <input
                value={form.nameEn}
                onChange={setF("nameEn")}
                placeholder={L.nameEnPh}
                className="input input-bordered rounded-2xl"
                dir="ltr"
              />
              <input
                value={form.price}
                onChange={setF("price")}
                placeholder={L.pricePh}
                type="number"
                min="1"
                className="input input-bordered rounded-2xl"
              />
              <select
                value={form.category}
                onChange={setF("category")}
                className="select select-bordered rounded-2xl"
              >
                {categories
                  .filter((c) => c !== "الكل")
                  .map((c) => (
                    <option key={c} value={c}>
                      {t.categories[c] || c}
                    </option>
                  ))}
              </select>
              <input
                value={form.emoji}
                onChange={setF("emoji")}
                placeholder={L.emojiPh}
                className="input input-bordered rounded-2xl"
              />
              <input
                value={form.image}
                onChange={setF("image")}
                placeholder={L.imagePh}
                className="input input-bordered rounded-2xl"
                dir="ltr"
              />
              <input
                value={form.desc}
                onChange={setF("desc")}
                placeholder={L.descPh}
                className="input input-bordered rounded-2xl sm:col-span-2"
              />
            </div>
            {formMsg && (
              <p className="mt-3 font-bold text-rose-dark">{formMsg}</p>
            )}
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={submitProduct}
                className="btn btn-primary rounded-full"
              >
                {form.id ? L.saveEdit : L.addProduct}
              </button>
              {form.id && (
                <button
                  type="button"
                  onClick={() => setForm(EMPTY_FORM)}
                  className="btn btn-outline rounded-full"
                >
                  {L.cancelEdit}
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  onResetCatalog();
                  setForm(EMPTY_FORM);
                  setFormMsg(L.resetDone);
                }}
                className="btn btn-ghost rounded-full text-muted"
              >
                {L.resetCatalog}
              </button>
            </div>
            <p className="mt-3 text-sm text-muted">{L.catalogNote}</p>
          </section>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {products.map((p) => (
              <div
                key={p.id}
                className="flex items-center gap-3 rounded-3xl bg-base-100 p-3 shadow-md"
              >
                <ProductImage
                  src={p.image}
                  emoji={p.emoji}
                  alt={p.name}
                  className="h-14 w-14 shrink-0 rounded-xl"
                />
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-extrabold">
                    {p.name}
                  </span>
                  <span className="text-sm text-muted">
                    {t.categories[p.category] || p.category} •{" "}
                    <span className="font-black text-rose-dark">
                      {p.price} {cur}
                    </span>
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setForm({ ...EMPTY_FORM, ...p });
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="rounded-full bg-beige px-4 py-1.5 font-bold ring-1 ring-beige-dark transition hover:ring-rose"
                >
                  {L.editBtn}
                </button>
                <button
                  type="button"
                  onClick={() => onDeleteProduct(p.id)}
                  className="rounded-full bg-beige px-4 py-1.5 font-bold text-rose-dark ring-1 ring-beige-dark transition hover:ring-rose"
                >
                  {L.deleteBtn}
                </button>
              </div>
            ))}
          </div>
        </>
      )}

      {tab === "corp" && (
        <>
          <h2 className="mt-10 text-2xl font-extrabold">{L.corpTitle}</h2>
          {corpRequests.length === 0 ? (
            <p className="mt-6 rounded-3xl bg-base-100 p-8 text-center text-muted shadow-md">
              {L.noCorp}
            </p>
          ) : (
            <div className="mt-6 space-y-4">
              {corpRequests.map((req, i) => (
                <article
                  key={i}
                  className="rounded-3xl bg-base-100 p-6 shadow-md"
                >
                  <h3 className="text-lg font-black">{req.company}</h3>
                  <p className="mt-1 text-muted">
                    {req.person && <>{req.person} • </>}
                    {req.phone} • {formatStoredDate(req.date, lang)}
                    <br />
                    {L.qty}: {req.qty} {L.boxes} • {L.budget}: {req.budget}{" "}
                    {cur} • {L.occasion}:{" "}
                    {displayValue(CORP_OCCASION_EN, req.occasion, lang)}
                    {req.notes && (
                      <>
                        <br />
                        {L.details}: {req.notes}
                      </>
                    )}
                  </p>
                </article>
              ))}
            </div>
          )}
        </>
      )}

      {tab === "settings" && (
        <>
          <h2 className="mt-10 text-2xl font-extrabold">{S.settingsTitle}</h2>
          <p className="mt-1 text-muted">{S.settingsHint}</p>
          <div className="mt-6 grid gap-4 rounded-3xl bg-base-100 p-6 shadow-md md:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block font-bold">{S.deliveryFee}</span>
              <input
                type="number"
                min="0"
                value={settingsForm.deliveryFee}
                onChange={(e) =>
                  setSettingsForm({
                    ...settingsForm,
                    deliveryFee: Number(e.target.value),
                  })
                }
                className="input input-bordered w-full rounded-2xl"
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block font-bold">{S.freeThreshold}</span>
              <input
                type="number"
                min="0"
                value={settingsForm.freeThreshold}
                onChange={(e) =>
                  setSettingsForm({
                    ...settingsForm,
                    freeThreshold: Number(e.target.value),
                  })
                }
                className="input input-bordered w-full rounded-2xl"
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block font-bold">{S.dealDiscount}</span>
              <input
                type="number"
                min="0"
                max="90"
                value={settingsForm.dealDiscount}
                onChange={(e) =>
                  setSettingsForm({
                    ...settingsForm,
                    dealDiscount: Number(e.target.value),
                  })
                }
                className="input input-bordered w-full rounded-2xl"
              />
            </label>
            <label className="block">
              <span className="mb-1.5 block font-bold">{S.promoAr}</span>
              <input
                value={settingsForm.promoAr}
                onChange={(e) =>
                  setSettingsForm({ ...settingsForm, promoAr: e.target.value })
                }
                className="input input-bordered w-full rounded-2xl"
              />
            </label>
            <label className="block md:col-span-2">
              <span className="mb-1.5 block font-bold">{S.promoEn}</span>
              <input
                value={settingsForm.promoEn}
                onChange={(e) =>
                  setSettingsForm({ ...settingsForm, promoEn: e.target.value })
                }
                className="input input-bordered w-full rounded-2xl"
                dir="ltr"
              />
            </label>
            <div className="md:col-span-2">
              <button
                type="button"
                onClick={() => {
                  onSaveSettings(settingsForm);
                  setSettingsMsg(S.saved);
                }}
                className="btn btn-primary rounded-full"
              >
                {S.save}
              </button>
              {settingsMsg && (
                <span className="ms-3 font-bold text-green-600">
                  {settingsMsg}
                </span>
              )}
            </div>
          </div>
          <div className="mt-4 rounded-3xl bg-base-100 p-6 shadow-md">
            <h3 className="text-lg font-extrabold">
              {lang === "ar"
                ? "🔐 تغيير كلمة مرور الأدمن"
                : "🔐 Change admin password"}
            </h3>
            <div className="mt-4 grid gap-3 md:grid-cols-3">
              <input
                type="password"
                value={pw.current}
                onChange={(e) => setPw({ ...pw, current: e.target.value })}
                placeholder={
                  lang === "ar" ? "كلمة المرور الحالية" : "Current password"
                }
                className="input input-bordered rounded-2xl"
              />
              <input
                type="password"
                value={pw.next}
                onChange={(e) => setPw({ ...pw, next: e.target.value })}
                placeholder={
                  lang === "ar" ? "كلمة المرور الجديدة" : "New password"
                }
                className="input input-bordered rounded-2xl"
              />
              <input
                type="password"
                value={pw.confirm}
                onChange={(e) => setPw({ ...pw, confirm: e.target.value })}
                placeholder={lang === "ar" ? "تأكيد الجديدة" : "Confirm new"}
                className="input input-bordered rounded-2xl"
              />
            </div>
            <button
              type="button"
              className="btn btn-primary mt-4 rounded-full"
              onClick={async () => {
                if (pw.next.length < 6) {
                  setPwMsg(
                    lang === "ar"
                      ? "الجديدة لازم 6 حروف على الأقل ✍️"
                      : "New password needs at least 6 characters ✍️",
                  );
                  return;
                }
                if (pw.next !== pw.confirm) {
                  setPwMsg(
                    lang === "ar"
                      ? "التأكيد مش زي الجديدة ✍️"
                      : "Confirmation does not match ✍️",
                  );
                  return;
                }
                const err = await onChangePassword(pw.current, pw.next);
                if (err) {
                  setPwMsg(
                    lang === "ar"
                      ? "كلمة المرور الحالية غلط ❌"
                      : "Current password is wrong ❌",
                  );
                  return;
                }
                setPw({ current: "", next: "", confirm: "" });
                setPwMsg(
                  lang === "ar"
                    ? "اتغيّرت كلمة المرور ✓"
                    : "Password changed ✓",
                );
              }}
            >
              {lang === "ar" ? "غيّر كلمة المرور" : "Change password"}
            </button>
            {pwMsg && (
              <span className="ms-3 font-bold text-rose-dark">{pwMsg}</span>
            )}
          </div>
        </>
      )}

      {tab === "coupons" && (
        <>
          <h2 className="mt-10 text-2xl font-extrabold">{S.couponsTitle}</h2>
          <div className="mt-6 grid gap-3 rounded-3xl bg-base-100 p-6 shadow-md md:grid-cols-5">
            <input
              value={couponForm.code}
              onChange={(e) =>
                setCouponForm({
                  ...couponForm,
                  code: e.target.value.toUpperCase(),
                })
              }
              placeholder={S.code}
              className="input input-bordered rounded-2xl"
              dir="ltr"
            />
            <select
              value={couponForm.type}
              onChange={(e) =>
                setCouponForm({ ...couponForm, type: e.target.value })
              }
              className="select select-bordered rounded-2xl"
            >
              <option value="percent">{S.percent}</option>
              <option value="fixed">{S.fixed}</option>
              <option value="ship">{S.ship}</option>
            </select>
            <input
              type="number"
              min="0"
              value={couponForm.value}
              onChange={(e) =>
                setCouponForm({ ...couponForm, value: e.target.value })
              }
              placeholder={S.value}
              className="input input-bordered rounded-2xl"
            />
            <input
              type="number"
              min="0"
              value={couponForm.min}
              onChange={(e) =>
                setCouponForm({ ...couponForm, min: e.target.value })
              }
              placeholder={S.min}
              className="input input-bordered rounded-2xl"
            />
            <button
              type="button"
              onClick={() => {
                if (!couponForm.code.trim()) return;
                const value = Number(couponForm.value) || 0;
                onSaveCoupon({
                  code: couponForm.code.trim(),
                  type: couponForm.type,
                  value,
                  min: Number(couponForm.min) || 0,
                  label:
                    couponForm.type === "ship"
                      ? "توصيل مجاني"
                      : couponForm.type === "percent"
                        ? `خصم ${value}%`
                        : `خصم ${value} ج`,
                  labelEn:
                    couponForm.type === "ship"
                      ? "Free delivery"
                      : couponForm.type === "percent"
                        ? `${value}% off`
                        : `${value} EGP off`,
                });
                setCouponForm({
                  code: "",
                  type: "percent",
                  value: "",
                  min: "",
                });
              }}
              className="btn btn-primary rounded-full"
            >
              {S.addCoupon}
            </button>
          </div>
          <div className="mt-4 space-y-2">
            {couponsList.map((c) => (
              <div
                key={c.code}
                className="flex items-center justify-between gap-3 rounded-2xl bg-base-100 p-4 shadow-md"
              >
                <span className="font-black" dir="ltr">
                  {c.code}
                </span>
                <span className="text-muted">
                  {lang === "ar" ? c.label : c.labelEn || c.label}
                  {c.min ? ` • ${S.min}: ${c.min}` : ""}
                </span>
                <button
                  type="button"
                  onClick={() => onDeleteCoupon(c.code)}
                  className="rounded-full bg-beige px-4 py-1.5 font-bold text-rose-dark ring-1 ring-beige-dark hover:ring-rose"
                >
                  {L.deleteBtn}
                </button>
              </div>
            ))}
          </div>
        </>
      )}

      {tab === "boxes" && (
        <>
          <h2 className="mt-10 text-2xl font-extrabold">{S.boxesTitle}</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {boxes.map((box) => {
              const edit = boxEdits[box.id] || {};
              return (
                <div
                  key={box.id}
                  className="rounded-3xl bg-base-100 p-5 shadow-md"
                >
                  <p className="text-3xl">{box.emoji}</p>
                  <label className="mt-3 block">
                    <span className="mb-1 block text-sm font-bold">
                      {S.boxName}
                    </span>
                    <input
                      value={edit.name ?? box.name}
                      onChange={(e) =>
                        setBoxEdits({
                          ...boxEdits,
                          [box.id]: { ...edit, name: e.target.value },
                        })
                      }
                      className="input input-bordered w-full rounded-2xl"
                    />
                  </label>
                  <label className="mt-3 block">
                    <span className="mb-1 block text-sm font-bold">
                      {S.boxPrice} ({cur})
                    </span>
                    <input
                      type="number"
                      min="0"
                      value={edit.total ?? box.total}
                      onChange={(e) =>
                        setBoxEdits({
                          ...boxEdits,
                          [box.id]: { ...edit, total: Number(e.target.value) },
                        })
                      }
                      className="input input-bordered w-full rounded-2xl"
                    />
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      onSaveBox({
                        id: box.id,
                        name: edit.name ?? box.name,
                        total: edit.total ?? box.total,
                      })
                    }
                    className="btn btn-primary mt-4 rounded-full"
                  >
                    {S.saveBox}
                  </button>
                </div>
              );
            })}
          </div>
        </>
      )}

      {tab === "reviews" && (
        <>
          <h2 className="mt-10 text-2xl font-extrabold">
            {lang === "ar" ? "⭐ التقييمات" : "⭐ Reviews"}
          </h2>
          <div className="mt-6 space-y-3">
            {Object.entries(reviews).flatMap(([pid, list]) =>
              list.map((r, i) => ({ pid, r, i })),
            ).length === 0 && (
              <p className="rounded-3xl bg-base-100 p-8 text-center text-muted shadow-md">
                {lang === "ar" ? "لسه مفيش تقييمات." : "No reviews yet."}
              </p>
            )}
            {Object.entries(reviews)
              .flatMap(([pid, list]) => list.map((r, i) => ({ pid, r, i })))
              .map(({ pid, r, i }) => (
                <article
                  key={`${pid}-${i}`}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-3xl bg-base-100 p-5 shadow-md"
                >
                  <div>
                    <p className="font-extrabold">
                      {products.find((p) => p.id === Number(pid))?.name ||
                        `#${pid}`}{" "}
                      — {r.name} {"⭐".repeat(r.rating)}
                    </p>
                    <p className="mt-1 text-muted">{r.text}</p>
                    <p className="mt-1 text-sm text-muted">
                      {formatStoredDate(r.date, lang)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onDeleteReview(Number(pid), i)}
                    className="rounded-full bg-beige px-4 py-1.5 font-bold text-rose-dark ring-1 ring-beige-dark transition hover:ring-rose"
                  >
                    {L.deleteBtn}
                  </button>
                </article>
              ))}
          </div>
        </>
      )}

      {tab === "feedback" && (
        <>
          <h2 className="mt-10 text-2xl font-extrabold">
            {lang === "ar"
              ? "💬 الشكاوى والمقترحات"
              : "💬 Complaints & Suggestions"}
          </h2>
          {feedbackList.length === 0 ? (
            <p className="mt-6 rounded-3xl bg-base-100 p-8 text-center text-muted shadow-md">
              {lang === "ar"
                ? "لسه مفيش شكاوى ولا مقترحات — أول رسالة من العملاء هتظهر هنا."
                : "No complaints or suggestions yet — the first customer message will appear here."}
            </p>
          ) : (
            <div className="mt-6 space-y-4">
              {feedbackList.map((item) => (
                <article
                  key={item.id}
                  className="rounded-3xl bg-base-100 p-6 shadow-md"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="text-lg font-black">{item.subject}</h3>
                    <span
                      className={`rounded-full px-3 py-1 text-sm font-bold text-white ${item.type === "شكوى" ? "bg-rose-dark" : "bg-gold"}`}
                    >
                      {lang === "ar"
                        ? item.type
                        : item.type === "شكوى"
                          ? "Complaint"
                          : "Suggestion"}
                    </span>
                  </div>
                  <p className="mt-2 leading-relaxed text-muted">
                    {item.message}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-beige-dark pt-3">
                    <p className="text-sm text-muted">
                      {item.name}
                      {item.phone ? ` • ${item.phone}` : ""} •{" "}
                      {formatStoredDate(item.date, lang)}
                    </p>
                    <button
                      type="button"
                      onClick={() => onDeleteFeedback(item.id)}
                      className="rounded-full bg-beige px-4 py-1.5 font-bold text-rose-dark ring-1 ring-beige-dark transition hover:ring-rose"
                    >
                      {L.deleteBtn}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </>
      )}

      {tab === "orders" && (
        <>
          <h2 className="mt-10 text-2xl font-extrabold">{D.ordersTitle}</h2>
          {orders.length === 0 ? (
            <p className="mt-6 rounded-3xl bg-base-100 p-8 text-center text-muted shadow-md">
              {D.empty}
            </p>
          ) : (
            <div className="mt-6 space-y-4">
              {orders.map((order) => (
                <article
                  key={order.number}
                  className="rounded-3xl bg-base-100 p-6 shadow-md"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="text-lg font-black">
                      {D.orderNo(order.number)}
                    </h3>
                    <select
                      value={order.status}
                      onChange={(e) =>
                        onUpdateOrderStatus(order.number, e.target.value)
                      }
                      className="select select-bordered rounded-full font-bold"
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {t.statusMap[s] || s}
                        </option>
                      ))}
                    </select>
                  </div>
                  <p className="mt-2 text-muted">
                    {order.name} • {order.phone} •{" "}
                    {lang === "ar"
                      ? order.city
                      : CITY_EN[order.city] || order.city}{" "}
                    — {order.address}
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    {formatStoredDate(order.date, lang)} • {D.payment}:{" "}
                    {displayValue(PAYMENT_EN, order.payment, lang)}
                    {deliveryText(order, lang) && (
                      <>
                        <br />
                        {deliveryText(order, lang)}
                      </>
                    )}
                    {order.anonymous && (
                      <>
                        <br />
                        {L.anonymous(order.recipientName, order.recipientPhone)}
                      </>
                    )}
                    {order.coupon && (
                      <> • {D.coupon(order.coupon, order.discount)}</>
                    )}
                    {order.paymentStatus && (
                      <>
                        <br />
                        {L.payStatus}:{" "}
                        {displayValue(
                          PAYMENT_STATUS_EN,
                          order.paymentStatus,
                          lang,
                        )}
                        {order.fawryCode
                          ? ` — ${L.fawryCode}: ${order.fawryCode}`
                          : ""}
                        {order.walletNumber
                          ? ` — ${L.wallet}: ${order.walletNumber}`
                          : ""}
                      </>
                    )}
                  </p>
                  <ul className="mt-3 space-y-1 text-muted">
                    {order.items.map((item) => (
                      <li key={item.key}>
                        {item.emoji} {item.name} × {item.qty} —{" "}
                        {item.price * item.qty} {cur}
                        {item.cardText && (
                          <>
                            <span className="mt-1 block font-semibold text-rose-dark">
                              {L.cardMsg}: «{item.cardText}»
                            </span>
                            <CardQr text={item.cardText} lang={lang} />
                          </>
                        )}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-beige-dark pt-3">
                    <p className="text-lg font-black">
                      {D.total}:{" "}
                      <span className="text-rose-dark">
                        {order.total} {cur}
                      </span>
                    </p>
                    <a
                      href={customerWhatsappLink(
                        order.phone,
                        orderStatusMessage(order),
                      )}
                      onClick={showDone}
                      target="_blank"
                      rel="noreferrer"
                      className="btn rounded-full bg-[#25D366] font-bold text-white hover:opacity-90"
                    >
                      <WhatsAppIcon className="h-5 w-5" />
                      {L.sendWa}
                    </a>
                  </div>
                  <p className="mt-2 text-sm text-muted">{L.waHint}</p>
                </article>
              ))}
            </div>
          )}
        </>
      )}
    </main>
  );
}
