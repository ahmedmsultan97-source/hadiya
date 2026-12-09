import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import GiftBuilder from "./pages/GiftBuilder";
import Shop from "./pages/Shop";
import Product from "./pages/Product";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Account from "./pages/Account";
import Wishlist from "./pages/Wishlist";
import Admin from "./pages/Admin";
import { seedReviews } from "./data/reviews";
import { ui } from "./i18n";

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

  // اللغة واتجاه الصفحة
  useEffect(() => {
    localStorage.setItem("hadiya-lang", JSON.stringify(lang));
    document.documentElement.lang = lang;
    document.documentElement.dir = t.dir;
  }, [lang, t.dir]);

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartItems, setCartItems] = useState(() => load("hadiya-cart", []));
  const [orders, setOrders] = useState(() => load("hadiya-orders", []));
  const [wishlist, setWishlist] = useState(() => load("hadiya-wishlist", []));
  const [coupon, setCoupon] = useState(null);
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

  const placeOrder = (order) => {
    setOrders((prev) => [order, ...prev]);
    setCartItems([]);
    setCoupon(null);
  };

  const updateOrderStatus = (number, status) => {
    setOrders((prev) =>
      prev.map((o) => (o.number === number ? { ...o, status } : o)),
    );
  };

  const toggleWishlist = (product) => {
    setWishlist((prev) =>
      prev.includes(product.id)
        ? prev.filter((id) => id !== product.id)
        : [...prev, product.id],
    );
  };

  const addReview = (productId, review) => {
    setReviews((prev) => ({
      ...prev,
      [productId]: [review, ...(prev[productId] || [])],
    }));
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

  return (
    <div className="min-h-screen bg-beige font-cairo text-ink">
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
          coupon={coupon}
          t={t}
          lang={lang}
        />
      )}
      {page === "account" && (
        <Account orders={orders} onGoShop={() => go("shop")} t={t} />
      )}
      {page === "admin" && (
        <Admin
          orders={orders}
          reviews={reviews}
          onUpdateOrderStatus={updateOrderStatus}
          t={t}
        />
      )}
      <Footer onNavigate={go} t={t} lang={lang} />{" "}
    </div>
  );
}

export default App;
