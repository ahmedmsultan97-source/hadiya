import { useState } from 'react'
import { useAuth } from '../context/useAuth'
import { useRouter } from '../context/useRouter'
import { useUi } from '../context/useUi'
import Logo from './Logo'

const LINK_ICONS = { home: '🏠', builder: '🎁', shop: '🛍️', account: '👤', track: '🚚', about: 'ℹ️', voucher: '🎟️', corporate: '🏢', group: '👥', occasions: '📅', feedback: '💬', cart: '🛒', admin: '📊' }

export default function Footer() {
  const [year] = useState(() => new Date().getFullYear())
  const { t, lang } = useUi()
  const { navigate: onNavigate } = useRouter()
  const { isAdmin } = useAuth()
  const links = isAdmin
    ? [
        { label: t.nav.admin, page: 'admin' },
        { label: lang === 'en' ? 'Preview shop' : 'معاينة المتجر', page: 'shop' },
        { label: lang === 'en' ? 'Preview home' : 'معاينة الرئيسية', page: 'home' },
      ]
    : [
    { label: t.nav.home, page: 'home' },
    { label: t.nav.builder, page: 'builder' },
    { label: t.nav.shop, page: 'shop' },
    { label: t.nav.account, page: 'account' },
    { label: t.nav.track, page: 'track' },
    { label: lang === 'en' ? 'About' : 'من نحن', page: 'about' },
    { label: lang === 'en' ? 'Gift Voucher' : 'كارت إهداء', page: 'voucher' },
    { label: lang === 'en' ? 'Corporate Gifting' : 'هدايا الشركات', page: 'corporate' },
    { label: lang === 'en' ? 'Group Gift' : 'هدية جماعية', page: 'group' },
    { label: lang === 'en' ? 'Occasions' : 'المناسبات', page: 'occasions' },
    { label: lang === 'en' ? 'Complaints & Suggestions' : 'الشكاوى والمقترحات', page: 'feedback' },
    { label: t.nav.cart, page: 'cart' },
      ]

  const go = (page) => (e) => {
    e.preventDefault()
    onNavigate(page)
  }

  return (
    <footer className="bg-ink text-beige">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-8 md:grid-cols-3">
        <div>
          <p className="flex items-center gap-2 text-2xl font-black text-rose"><Logo className="h-10 w-10" />{lang === 'en' ? 'Hadiya' : 'هديّة'}</p>
          <p className="mt-3 leading-relaxed text-beige-dark">{t.footer.tag}</p>
        </div>
        <div>
          <p className="mb-3 font-bold text-gold">{t.footer.links}</p>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-beige-dark">
            {links.map((link) => (
              <li key={link.page}>
                <a href="#" onClick={go(link.page)} className="inline-flex items-center gap-1.5 hover:text-rose">
                  {LINK_ICONS[link.page] && <span className="shrink-0">{LINK_ICONS[link.page]}</span>}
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
      <div className="border-t border-white/10 py-5 text-center">
        <p className="flex flex-wrap items-center justify-center gap-2 text-sm font-semibold text-beige-dark">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-gold text-base font-black text-ink shadow">©</span>
          <span className="font-black text-rose">{year}</span>
          <span className="font-black text-beige">{lang === 'en' ? 'Hadiya' : 'هديّة'}</span>
          <span className="text-gold">•</span>
          <span>{lang === 'en' ? 'All Rights Reserved' : 'جميع الحقوق محفوظة'}</span>
        </p>
      </div>
    </footer>
  )
}
