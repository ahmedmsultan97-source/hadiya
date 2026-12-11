import Logo from "./Logo";

export default function Footer({ onNavigate, t, lang, isAdmin = false }) {
  const links = [
    { label: t.nav.home, page: "home" },
    { label: t.nav.builder, page: "builder" },
    { label: t.nav.shop, page: "shop" },
    { label: t.nav.account, page: "account" },
    { label: t.nav.track, page: "track" },
    { label: lang === "en" ? "About" : "من نحن", page: "about" },
    { label: t.nav.cart, page: "cart" },
    ...(isAdmin ? [{ label: t.nav.admin, page: "admin" }] : []),
  ];

  const go = (page) => (e) => {
    e.preventDefault();
    onNavigate(page);
  };

  return (
    <footer className="bg-ink text-beige">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <p className="flex items-center gap-2 text-2xl font-black text-rose">
            <Logo className="h-10 w-10" />
            {lang === "en" ? "Hadiya" : "هديّة"}
          </p>
          <p className="mt-3 leading-relaxed text-beige-dark">{t.footer.tag}</p>
        </div>
        <div>
          <p className="mb-3 font-bold text-gold">{t.footer.links}</p>
          <ul className="space-y-2 text-beige-dark">
            {links.map((link) => (
              <li key={link.page}>
                <a href="#" onClick={go(link.page)} className="hover:text-rose">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="mb-3 font-bold text-gold">{t.footer.contact}</p>
          <ul className="space-y-2 text-beige-dark">
            <li>{t.footer.email}</li>
            <li>{t.footer.whatsapp}</li>
            <li>{t.footer.city}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-sm text-beige-dark">
        {t.footer.rights}
      </div>
    </footer>
  );
}
