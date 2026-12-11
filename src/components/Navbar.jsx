import { useState } from "react";
import Logo from "./Logo";

export default function Navbar({
  onNavigate,
  currentPage,
  cartCount = 0,
  wishlistCount = 0,
  t,
  lang,
  onToggleLang,
  theme,
  onToggleTheme,
  user = null,
  isAdmin = false,
  onLogout,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { label: t.nav.home, page: "home" },
    { label: t.nav.builder, page: "builder" },
    { label: t.nav.shop, page: "shop" },
    { label: t.nav.wishlist, page: "wishlist" },
    { label: t.nav.account, page: "account" },
    { label: t.nav.track, page: "track" },
    { label: lang === "ar" ? "من نحن" : "About", page: "about" },
    { label: t.nav.cart, page: "cart" },
    ...(isAdmin ? [{ label: t.nav.admin, page: "admin" }] : []),
  ];

  const handle = (link) => (e) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(link.page);
  };

  const linkLabel = (link) => (
    <>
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

  return (
    <header className="sticky top-0 z-50 border-b border-beige-dark bg-beige/90 backdrop-blur">
      <nav className="mx-auto flex w-full max-w-368 items-center justify-between gap-4 px-4 py-3 lg:px-8">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            setMenuOpen(false);
            onNavigate("home");
          }}
          className="shrink-0 text-2xl font-black text-rose-dark md:text-3xl"
        >
          <span className="flex items-center gap-2">
            <Logo className="h-9 w-9" />
            {lang === "ar" ? "هديّة" : "Hadiya"}
          </span>
        </a>

        {/* روابط الشاشات الكبيرة */}
        <ul className="hidden flex-1 items-center justify-center gap-5 xl:gap-7 lg:flex">
          {links.map((link) => (
            <li key={link.page}>
              <a
                href="#"
                onClick={handle(link)}
                className={`whitespace-nowrap text-[15px] font-semibold transition hover:text-rose-dark ${
                  link.page === currentPage ? "text-rose-dark" : "text-ink"
                }`}
              >
                {linkLabel(link)}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="الوضع الليلي"
            className="rounded-full bg-white px-3 py-1.5 text-base ring-1 ring-beige-dark transition hover:ring-rose"
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
          <button
            type="button"
            onClick={onToggleLang}
            className="rounded-full bg-white px-3.5 py-1.5 font-black text-rose-dark ring-1 ring-rose-dark transition hover:bg-beige"
          >
            🌐 {t.nav.langBtn}
          </button>
          {user && (
            <>
              <span className="hidden rounded-full bg-beige-dark px-3.5 py-1.5 font-bold text-ink xl:block">
                👋 {user.name}
              </span>
              <button
                type="button"
                onClick={onLogout}
                className="hidden rounded-full bg-white px-4 py-1.5 font-black text-rose-dark ring-1 ring-beige-dark transition hover:ring-rose lg:block"
              >
                {t.nav.logout}
              </button>
            </>
          )}
          {/* زرار القائمة على الموبايل */}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={lang === "ar" ? "القائمة" : "Menu"}
            aria-expanded={menuOpen}
            className="rounded-full bg-rose-dark px-3.5 py-1.5 text-lg font-black text-white transition hover:bg-rose lg:hidden"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </nav>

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
          {user && (
            <div className="mt-3 flex items-center justify-between gap-2">
              <span className="rounded-full bg-beige-dark px-3.5 py-2 font-bold text-ink">
                👋 {user.name}
              </span>
              <button
                type="button"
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
