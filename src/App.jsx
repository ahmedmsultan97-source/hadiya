import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import PromoBar from "./components/PromoBar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import GiftBuilder from "./pages/GiftBuilder";
import Shop from "./pages/Shop";
import Product from "./pages/Product";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Account from "./pages/Account";
import Wishlist from "./pages/Wishlist";
import { seedReviews } from "./data/reviews";
import { ui } from "./i18n";
import Admin from "./pages/Admin";
import Login from "./pages/Login";
import TrackOrder from "./pages/TrackOrder";
import About from "./pages/About";

// حساب الأدمن الجاهز — بيتزرع أول مرة بس ومحدش يقدر يسجل نفسه أدمن
const ADMIN_USER = {
  name: "المسؤول",
  email: "admin@hadiya.com",
  password: "admin123",
  role: "admin",
};

// قراءة آمنة من localStorage — لو مفيش بيانات أو البيانات بايظة نرجع الافتراضي
function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function App() {
  const [page, setPage] = useState("home");
  const [lang, setLang] = useState(() => load("hadiya-lang", "ar"));
  const t = ui[lang];
  const [theme, setTheme] = useState(() => load("hadiya-theme", "light"));

  // الوضع الليلي: كلاس dark على الصفحة كلها + حفظ الاختيار
  useEffect(() => {
    localStorage.setItem("hadiya-theme", JSON.stringify(theme));
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.dataset.theme =
      theme === "dark" ? "hadiya-dark" : "hadiya";
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("hadiya-lang", JSON.stringify(lang));
    document.documentElement.lang = lang;
    document.documentElement.dir = t.dir;
  }, [lang, t.dir]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartItems, setCartItems] = useState(() => load("hadiya-cart", []));
  const [orders, setOrders] = useState(() => load("hadiya-orders", []));

  const [wishlist, setWishlist] = useState(() => load("hadiya-wishlist", []));

  const toggleWishlist = (product) => {
    setWishlist((prev) =>
      prev.includes(product.id)
        ? prev.filter((id) => id !== product.id)
        : [...prev, product.id],
    );
  };

  const [coupon, setCoupon] = useState(null);

  // الحسابات التجريبية — المستخدمين والجلسة في localStorage
  const [users, setUsers] = useState(() => {
    const stored = load("hadiya-users", []);
    return stored.some((u) => u.role === "admin")
      ? stored
      : [ADMIN_USER, ...stored];
  });
  const [session, setSession] = useState(() => load("hadiya-session", null));
  useEffect(() => {
    localStorage.setItem("hadiya-users", JSON.stringify(users));
  }, [users]);
  useEffect(() => {
    localStorage.setItem("hadiya-session", JSON.stringify(session));
  }, [session]);
  const currentUser = users.find((u) => u.email === session) || null;
  const isAdmin = currentUser?.role === "admin";

  const login = (email, password) => {
    const u = users.find((x) => x.email === email.trim().toLowerCase());
    if (!u || u.password !== password) return "wrong";
    setSession(u.email);
    return null;
  };

  const register = (name, email, password) => {
    const e = email.trim().toLowerCase();
    if (users.some((x) => x.email === e)) return "exists";
    setUsers((prev) => [
      ...prev,
      { name: name.trim(), email: e, password, role: "user" },
    ]);
    setSession(e);
    return null;
  };

  const logout = () => {
    setSession(null);
    setPage("home");
  };
  const [reviews, setReviews] = useState(() =>
    load("hadiya-reviews", seedReviews),
  );

  // حفظ تلقائي في localStorage مع كل تغيير — البيانات ما تضيعش مع الريلود
  useEffect(() => {
    localStorage.setItem("hadiya-cart", JSON.stringify(cartItems));
  }, [cartItems]);
  useEffect(() => {
    localStorage.setItem("hadiya-orders", JSON.stringify(orders));
  }, [orders]);
  useEffect(() => {
    localStorage.setItem("hadiya-wishlist", JSON.stringify(wishlist));
  }, [wishlist]);
  useEffect(() => {
    localStorage.setItem("hadiya-reviews", JSON.stringify(reviews));
  }, [reviews]);

  const updateOrderStatus = (number, status) => {
    // كل تغيير حالة بيتسجل بتوقيته عشان صفحة تتبع الطلب تعرضه
    setOrders((prev) =>
      prev.map((o) =>
        o.number === number && o.status !== status
          ? {
              ...o,
              status,
              statusHistory: [
                ...(o.statusHistory || []),
                { status, at: new Date().toISOString() },
              ],
            }
          : o,
      ),
    );
  };

  const addReview = (productId, review) => {
    setReviews((prev) => ({
      ...prev,
      [productId]: [review, ...(prev[productId] || [])],
    }));
  };

  const placeOrder = (order) => {
    setOrders((prev) => [
      {
        ...order,
        userEmail: currentUser?.email || "",
        statusHistory: [{ status: order.status, at: new Date().toISOString() }],
      },
      ...prev,
    ]);
    setCartItems([]);
    setCoupon(null);
  };

  // رقم طلب جاي من «حسابي» أو من تأكيد الطلب — صفحة التتبع تعرضه على طول
  const [trackPrefill, setTrackPrefill] = useState(null);
  const goTrack = (number) => {
    setTrackPrefill(number ?? null);
    go("track");
  };

  const go = (next) => {
    setPage(next);
    window.scrollTo({ top: 0 });
  };

  const openProduct = (product) => {
    setSelectedProduct(product);
    go("product");
  };

  // entry: { key, name, emoji, price, qty } — لو نفس الـ key موجود نزود الكمية
  const addToCart = (entry) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === entry.key);
      if (existing) {
        return prev.map((item) =>
          item.key === entry.key
            ? { ...item, qty: item.qty + entry.qty }
            : item,
        );
      }
      return [...prev, entry];
    });
  };

  const updateQty = (key, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, qty: item.qty + delta } : item,
        )
        .filter((item) => item.qty > 0),
    );
  };

  const removeItem = (key) =>
    setCartItems((prev) => prev.filter((item) => item.key !== key));

  const cartCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  // بوابة الدخول: محدش يتصفح الموقع من غير حساب
  if (!currentUser) {
    return (
      <Login
        t={t}
        lang={lang}
        onLogin={login}
        onRegister={register}
        onToggleLang={() => setLang((l) => (l === "ar" ? "en" : "ar"))}
        theme={theme}
        onToggleTheme={() =>
          setTheme((th) => (th === "dark" ? "light" : "dark"))
        }
      />
    );
  }

  // اليوزر العادي يشوف طلباته بس — الأدمن يشوف الكل
  const visibleOrders = isAdmin
    ? orders
    : orders.filter((o) => o.userEmail === currentUser.email);

  return (
    <div className="min-h-screen bg-beige font-cairo text-ink">
      <PromoBar lang={lang} onNavigate={go} />
      <Navbar
        onNavigate={go}
        currentPage={page}
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        t={t}
        lang={lang}
        onToggleLang={() => setLang((l) => (l === "ar" ? "en" : "ar"))}
        theme={theme}
        onToggleTheme={() =>
          setTheme((th) => (th === "dark" ? "light" : "dark"))
        }
        user={currentUser}
        isAdmin={isAdmin}
        onLogout={logout}
      />
      {page === "home" && (
        <Home
          onStartBuilder={() => go("builder")}
          onAddToCart={addToCart}
          t={t}
          lang={lang}
        />
      )}
      {page === "builder" && (
        <GiftBuilder onAddToCart={addToCart} t={t} lang={lang} />
      )}
      {page === "shop" && (
        <Shop
          onSelectProduct={openProduct}
          onAddToCart={addToCart}
          wishlist={wishlist}
          onToggleWishlist={toggleWishlist}
          reviews={reviews}
          t={t}
          lang={lang}
        />
      )}
      {page === "product" && (
        <Product
          product={selectedProduct}
          onBack={() => go("shop")}
          onSelectProduct={openProduct}
          onAddToCart={addToCart}
          wishlist={wishlist}
          onToggleWishlist={toggleWishlist}
          reviews={reviews}
          onAddReview={addReview}
          t={t}
          lang={lang}
          userName={currentUser.name}
        />
      )}
      {page === "wishlist" && (
        <Wishlist
          wishlist={wishlist}
          onToggleWishlist={toggleWishlist}
          onSelectProduct={openProduct}
          onAddToCart={addToCart}
          onGoShop={() => go("shop")}
          t={t}
          lang={lang}
        />
      )}
      {page === "cart" && (
        <Cart
          cartItems={cartItems}
          onUpdateQty={updateQty}
          onRemove={removeItem}
          onCheckout={() => go("checkout")}
          onContinueShopping={() => go("shop")}
          coupon={coupon}
          onSetCoupon={setCoupon}
          t={t}
        />
      )}
      {page === "checkout" && (
        <Checkout
          cartItems={cartItems}
          onPlaceOrder={placeOrder}
          onBackToCart={() => go("cart")}
          onTrackOrder={goTrack}
          coupon={coupon}
          t={t}
          lang={lang}
          userName={currentUser.name}
        />
      )}
      {page === "account" && (
        <Account
          orders={visibleOrders}
          onGoShop={() => go("shop")}
          onTrack={goTrack}
          t={t}
        />
      )}
      {page === "track" && (
        <TrackOrder
          orders={visibleOrders}
          initialNumber={trackPrefill}
          onTrackAgain={() => setTrackPrefill(null)}
          t={t}
          lang={lang}
        />
      )}
      {page === "about" && (
        <About lang={lang} onStartBuilder={() => go("builder")} />
      )}
      {page === "admin" && isAdmin && (
        <Admin
          orders={orders}
          reviews={reviews}
          onUpdateOrderStatus={updateOrderStatus}
          t={t}
        />
      )}
      <Footer onNavigate={go} t={t} lang={lang} isAdmin={isAdmin} />
    </div>
  );
}

export default App;
