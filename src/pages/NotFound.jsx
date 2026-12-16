import Logo from '../components/Logo'
import { useRouter } from '../context/useRouter'
import { useUi } from '../context/useUi'

const LABELS = {
  ar: { title: 'الصفحة دي مش موجودة', text: 'شكلها الهدية ضاعت في الطريق 🎁 جرّب ترجع للرئيسية أو شوف المتجر.', home: 'الرجوع للرئيسية', shop: 'شوف المتجر' },
  en: { title: 'This page does not exist', text: 'Looks like the gift got lost on the way 🎁 Head back home or browse the shop.', home: 'Back to home', shop: 'Browse the shop' },
}

export default function NotFound() {
  const { lang } = useUi()
  const { navigate } = useRouter()
  const onGoHome = () => navigate('home')
  const onGoShop = () => navigate('shop')
  const L = LABELS[lang] || LABELS.ar
  return (
    <main className="mx-auto flex max-w-2xl flex-col items-center px-4 py-20 text-center">
      <Logo className="h-20 w-20" />
      <p className="mt-6 text-7xl font-black tracking-tight text-rose-dark">404</p>
      <h1 className="mt-3 text-3xl font-black text-ink">{L.title}</h1>
      <p className="mt-3 leading-relaxed text-muted">{L.text}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <button type="button" onClick={onGoHome} className="btn rounded-full border-0 bg-rose-dark px-7 text-white hover:bg-rose">
          🏠 {L.home}
        </button>
        <button type="button" onClick={onGoShop} className="btn rounded-full border-0 bg-gold px-7 text-white hover:opacity-90">
          🛍️ {L.shop}
        </button>
      </div>
    </main>
  )
}
