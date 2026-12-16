import { useEffect, useRef, useState } from "react";
import { useCart } from "../context/useCart";
import { useAuth } from "../context/useAuth";
import { useRouter } from "../context/useRouter";
import { useUi } from "../context/useUi";
import Logo from "./Logo";

const LINK_ICONS = {
  home: "🏠",
  builder: "🎁",
  shop: "🛍️",
  wishlist: "🤍",
  account: "👤",
  track: "🚚",
  about: "ℹ️",
  voucher: "🎟️",
  corporate: "🏢",
  group: "👥",
  occasions: "📅",
  wheel: "🎡",
  feedback: "💬",
  cart: "🛒",
  admin: "📊",
};

export default function Navbar() {
  const {
    t,
    lang,
    theme,
    toggleLang: onToggleLang,
    toggleTheme: onToggleTheme,
  } = useUi();
  const { page: currentPage, navigate: onNavigate } = useRouter();
  const { currentUser: user, isAdmin, logout: authLogout } = useAuth();
  const { cartCount, wishlist } = useCart();
  const wishlistCount = wishlist.length;
  const onLogout = () => {
    authLogout();
    onNavigate("home");
  };
  const onLogin = () => onNavigate("login");
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartFlash, setCartFlash] = useState(false);
  const prevCart = useRef(cartCount);
  useEffect(() => {
    if (cartCount > prevCart.current) {
      setCartFlash(true);
      const id = setTimeout(() => setCartFlash(false), 950);
      prevCart.current = cartCount;
      return () => clearTimeout(id);
    }
    prevCart.current = cartCount;
  }, [cartCount]);

  // الأدمن يشوف لوحة التحكم بس — روابط التسوق للعميل العادي
  const links = isAdmin
    ? [
        { label: t.nav.admin, page: "admin" },
        {
          label: lang === "ar" ? "معاينة المتجر" : "Preview shop",
          page: "shop",
        },
        {
          label: lang === "ar" ? "معاينة الرئيسية" : "Preview home",
          page: "home",
        },
      ]
    : [
        { label: t.nav.home, page: "home" },
        { label: t.nav.builder, page: "builder" },
        { label: t.nav.shop, page: "shop" },
        { label: t.nav.wishlist, page: "wishlist" },
        { label: t.nav.account, page: "account" },
        { label: t.nav.track, page: "track" },
        { label: lang === "ar" ? "من نحن" : "About", page: "about" },
        {
          label: lang === "ar" ? "كارت إهداء" : "Gift Voucher",
          page: "voucher",
        },
        { label: lang === "ar" ? "للشركات" : "Corporate", page: "corporate" },
        { label: lang === "ar" ? "هدية جماعية" : "Group Gift", page: "group" },
        { label: lang === "ar" ? "المناسبات" : "Occasions", page: "occasions" },
        { label: lang === "ar" ? "عجلة الحظ" : "Wheel", page: "wheel" },
        {
          label: lang === "ar" ? "شكاوى ومقترحات" : "Feedback",
          page: "feedback",
        },
        { label: t.nav.cart, page: "cart" },
      ];

  const handle = (link) => (e) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(link.page);
  };

  const linkLabel = (link) => {
    return (
      <>
        {LINK_ICONS[link.page] && (
          <span className="me-1">{LINK_ICONS[link.page]}</span>
        )}
        {link.label}
        {link.page === "cart" && cartCount > 0 && (
          <span className="ms-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1 text-xs font-black text-white">
            {cartCount}
          </span>
        )}
        {link.page === "wishlist" && wishlistCount > 0 && (
          <span className="ms-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-dark px-1 text-xs font-black text-white">
            {wishlistCount}
          </span>
        )}
      </>
    );
  };

  return (
    <header className="sticky top-0 z-50 border-b border-beige-dark bg-beige/90 backdrop-blur">
      <nav className="mx-auto flex w-full max-w-368 items-center justify-between gap-2 px-3 py-3 sm:gap-4 sm:px-4 lg:px-8">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            setMenuOpen(false);
            onNavigate("home");
          }}
          className="shrink-0 text-xl font-black text-rose-dark sm:text-2xl md:text-3xl"
        >
          <span className="flex items-center gap-2">
            <Logo className="h-8 w-8 sm:h-9 sm:w-9" />
            {lang === "ar" ? "هديّة" : "Hadiya"}
          </span>
        </a>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            data-no-done
            onClick={onToggleTheme}
            aria-label="الوضع الليلي"
            className="rounded-full bg-white px-3 py-1.5 text-base ring-1 ring-beige-dark transition hover:ring-rose"
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
          <button
            type="button"
            data-no-done
            onClick={onToggleLang}
            className="hidden rounded-full bg-white px-3.5 py-1.5 font-black text-rose-dark ring-1 ring-rose-dark transition hover:bg-beige lg:block"
          >
            <span className="inline-flex items-center gap-1.5">
              🌐{t.nav.langBtn}
            </span>
          </button>
          {!user && (
            <button
              type="button"
              data-no-done
              onClick={onLogin}
              className="rounded-full bg-rose-dark px-4 py-1.5 font-black text-white transition hover:bg-rose"
            >
              {t.auth.loginBtn}
            </button>
          )}
          {user && (
            <>
              <span className="hidden rounded-full bg-beige-dark px-3.5 py-1.5 font-bold text-ink 2xl:block">
                <span className="inline-flex items-center gap-1.5">
                  👤{user.name}
                </span>
              </span>
              <button
                type="button"
                data-no-done
                onClick={onLogout}
                className="hidden rounded-full bg-white px-4 py-1.5 font-black text-rose-dark ring-1 ring-rose-dark transition hover:bg-beige sm:block"
              >
                {t.nav.logout}
              </button>
            </>
          )}
          {/* زرار السلة على الموبايل مكان زرار اللغة */}
          {!isAdmin && (
            <button
              type="button"
              data-no-done
              onClick={() => {
                setMenuOpen(false);
                onNavigate("cart");
              }}
              aria-label={t.nav.cart}
              className={`relative rounded-full bg-white px-3 py-1.5 text-lg ring-1 ring-beige-dark transition hover:ring-rose lg:hidden ${cartFlash ? "cart-flash bg-gold/30" : ""}`}
            >
              🛒
              {cartCount > 0 && (
                <span className="absolute -top-1.5 inset-e-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-gold px-1 text-xs font-black text-white">
                  {cartCount}
                </span>
              )}
            </button>
          )}
          {/* زرار القائمة على الموبايل */}
          <button
            type="button"
            data-no-done
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={lang === "ar" ? "القائمة" : "Menu"}
            aria-expanded={menuOpen}
            className="rounded-full bg-rose-dark px-3.5 py-1.5 text-lg font-black text-white transition hover:bg-rose lg:hidden"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      {/* روابط اللاب والشاشات الكبيرة — سطر تاني عشان ما تزحمش زرار الخروج */}
      <ul className="mx-auto hidden w-full max-w-368 flex-wrap items-center justify-center gap-x-5 gap-y-1 px-4 pb-3 lg:flex lg:px-8">
        {links.map((link) => (
          <li key={link.page}>
            <a
              href="#"
              onClick={handle(link)}
              className={`whitespace-nowrap rounded-full px-2 py-0.5 text-[15px] font-semibold transition hover:text-rose-dark ${
                link.page === currentPage ? "text-rose-dark" : "text-ink"
              } ${link.page === "cart" && cartFlash ? "cart-flash bg-gold/30" : ""}`}
            >
              {linkLabel(link)}
            </a>
          </li>
        ))}
      </ul>

      {/* قائمة الموبايل المنسدلة */}
      {menuOpen && (
        <div className="border-t border-beige-dark bg-beige px-4 pb-4 pt-2 lg:hidden">
          <ul className="grid grid-cols-2 gap-2">
            {links.map((link) => (
              <li key={link.page}>
                <a
                  href="#"
                  onClick={handle(link)}
                  className={`block rounded-2xl px-4 py-3 text-center font-bold ring-1 transition ${
                    link.page === currentPage
                      ? "bg-rose-dark text-white ring-rose-dark"
                      : "bg-white/80 text-ink ring-beige-dark hover:text-rose-dark"
                  }`}
                >
                  {linkLabel(link)}
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            data-no-done
            onClick={onToggleLang}
            className="mt-3 w-full rounded-2xl bg-white/80 px-4 py-3 text-center font-black text-rose-dark ring-1 ring-beige-dark transition hover:ring-rose"
          >
            <span className="inline-flex items-center gap-1.5">
              🌐{t.nav.langBtn}
            </span>
          </button>
          {user && (
            <div className="mt-3 flex items-center justify-between gap-2">
              <span className="rounded-full bg-beige-dark px-3.5 py-2 font-bold text-ink">
                <span className="inline-flex items-center gap-1.5">
                  👤{user.name}
                </span>
              </span>
              <button
                type="button"
                data-no-done
                onClick={() => {
                  setMenuOpen(false);
                  onLogout();
                }}
                className="rounded-full bg-white px-4 py-2 font-black text-rose-dark ring-1 ring-beige-dark transition hover:ring-rose"
              >
                {t.nav.logout}
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
