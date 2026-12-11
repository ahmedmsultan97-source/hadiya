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
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("home");
          }}
          className="text-3xl font-black text-rose-dark"
        >
          <span className="flex items-center gap-2">
            <Logo className="h-9 w-9" />
            {lang === "ar" ? "هديّة" : "Hadiya"}
          </span>
        </a>
        <ul className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <li key={link.page}>
              <a
                href="#"
                onClick={handle(link)}
                className={`font-semibold transition hover:text-rose-dark ${
                  link.page === currentPage ? "text-rose-dark" : "text-ink"
                }`}
              >
                {linkLabel(link)}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="الوضع الليلي"
            className="rounded-full bg-white px-3.5 py-2 text-lg ring-1 ring-beige-dark transition hover:ring-rose"
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
          <button
            type="button"
            onClick={onToggleLang}
            className="rounded-full bg-white px-4 py-2 font-black text-rose-dark ring-1 ring-rose-dark transition hover:bg-beige"
          >
            🌐 {t.nav.langBtn}
          </button>
          {user && (
            <>
              <span className="hidden rounded-full bg-beige-dark px-3.5 py-2 font-bold text-ink lg:block">
                👋 {user.name}
              </span>
              <button
                type="button"
                onClick={onLogout}
                className="rounded-full bg-white px-4 py-2 font-black text-rose-dark ring-1 ring-beige-dark transition hover:ring-rose"
              >
                {t.nav.logout}
              </button>
            </>
          )}
          <button
            type="button"
            onClick={() => onNavigate("builder")}
            className="rounded-full bg-rose-dark px-5 py-2 font-bold text-white transition hover:bg-rose md:hidden"
          >
            {t.nav.builder}
          </button>
        </div>
      </nav>
      <ul className="flex items-center justify-center gap-5 pb-3 md:hidden">
        {links.map((link) => (
          <li key={link.page}>
            <a
              href="#"
              onClick={handle(link)}
              className="text-sm font-semibold text-ink"
            >
              {linkLabel(link)}
            </a>
          </li>
        ))}
      </ul>
    </header>
  );
}
