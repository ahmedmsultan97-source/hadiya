import { lazy, Suspense, useEffect } from 'react'
import { Navigate, Route, Routes, useParams } from 'react-router-dom'
import { useAuth } from '../context/useAuth'
import { useRouter } from '../context/useRouter'
import { useShop } from '../context/useShop'
import { useOrders } from '../context/useOrders'
import { useUi } from '../context/useUi'
import RouteGuard from '../routes/RouteGuard'
import Navbar from '../components/Navbar'
import ScrollProgress from '../components/ScrollProgress'
import PromoBar from '../components/PromoBar'
import Footer from '../components/Footer'
import WhatsAppButton from '../components/WhatsAppButton'
// الصفحات بتتحمل عند فتحها بس (lazy) عشان الموقع يفتح أسرع
const Home = lazy(() => import('../pages/Home'))
const GiftBuilder = lazy(() => import('../pages/GiftBuilder'))
const Shop = lazy(() => import('../pages/Shop'))
const Product = lazy(() => import('../pages/Product'))
const Cart = lazy(() => import('../pages/Cart'))
const Checkout = lazy(() => import('../pages/Checkout'))
const Account = lazy(() => import('../pages/Account'))
const Wishlist = lazy(() => import('../pages/Wishlist'))
const Admin = lazy(() => import('../pages/Admin'))
const Login = lazy(() => import('../pages/Login'))
const TrackOrder = lazy(() => import('../pages/TrackOrder'))
const About = lazy(() => import('../pages/About'))
const SharedBox = lazy(() => import('../pages/SharedBox'))
const CardMessage = lazy(() => import('../pages/CardMessage'))
const Voucher = lazy(() => import('../pages/Voucher'))
const Corporate = lazy(() => import('../pages/Corporate'))
const GroupGift = lazy(() => import('../pages/GroupGift'))
const Occasions = lazy(() => import('../pages/Occasions'))
const Wheel = lazy(() => import('../pages/Wheel'))
const Feedback = lazy(() => import('../pages/Feedback'))
const NotFound = lazy(() => import('../pages/NotFound'))

// هيكل الموقع: الإطار العام والروتس بس — كل صفحة بتاخد حالتها
// من الـ contexts مباشرة من غير props
export default function AppShell() {
  const { page, navigate, adminPreview } = useRouter()
  const { currentUser, isAdmin } = useAuth()
  const { lang } = useUi()
  const { upcomingReminder } = useOrders()
  const bare = page === 'login' || page === 'msg'

  // الأدمن يدخل على الـ Dashboard على طول — الرئيسية للمعاينة بس لما يطلبها
  useEffect(() => {
    if (isAdmin && page === 'home' && !adminPreview) navigate('admin')
  }, [isAdmin, page, adminPreview, navigate])

  return (
    <div className="min-h-screen bg-beige font-cairo text-ink">
      <ScrollProgress />
      {!isAdmin && !bare && <PromoBar />}
      {!isAdmin && upcomingReminder && page !== 'account' && (
        <button
          type="button"
          onClick={() => navigate('account')}
          className="block w-full bg-gold px-4 py-2.5 text-center text-sm font-bold text-white transition hover:opacity-90"
        >
          {lang === 'ar'
            ? `🔔 قربت مناسبة: ${upcomingReminder.occasion} ${upcomingReminder.person} ${upcomingReminder.days === 0 ? 'النهارده!' : upcomingReminder.days === 1 ? 'بكرة!' : `بعد ${upcomingReminder.days} يوم`} — جهّز الهدية من دلوقتي 🎁`
            : `🔔 Coming up: ${upcomingReminder.person}'s occasion ${upcomingReminder.days === 0 ? 'is today!' : upcomingReminder.days === 1 ? 'is tomorrow!' : `in ${upcomingReminder.days} days`} — prepare the gift now 🎁`}
        </button>
      )}
      {!bare && <Navbar />}
      <Suspense fallback={<div className="flex min-h-[50vh] items-center justify-center text-5xl">🎁</div>}>
      <Routes>
        <Route path="/" element={<RouteGuard page="home"><div className="page-enter"><Home /></div></RouteGuard>} />
        <Route path="/builder" element={<RouteGuard page="builder"><div className="page-enter"><GiftBuilder /></div></RouteGuard>} />
        <Route path="/shop" element={<RouteGuard page="shop"><div className="page-enter"><Shop /></div></RouteGuard>} />
        <Route path="/product/:id" element={<RouteGuard page="product"><div className="page-enter"><ProductRoute /></div></RouteGuard>} />
        <Route path="/product" element={<Navigate to="/shop" replace />} />
        <Route path="/wishlist" element={<RouteGuard page="wishlist"><div className="page-enter"><Wishlist /></div></RouteGuard>} />
        <Route path="/cart" element={<RouteGuard page="cart"><div className="page-enter"><Cart /></div></RouteGuard>} />
        <Route path="/checkout" element={<RouteGuard page="checkout"><div className="page-enter"><Checkout /></div></RouteGuard>} />
        <Route path="/account" element={<RouteGuard page="account"><div className="page-enter"><Account /></div></RouteGuard>} />
        <Route path="/track-order" element={<RouteGuard page="track"><div className="page-enter"><TrackOrder /></div></RouteGuard>} />
        <Route path="/shared-box" element={<RouteGuard page="shared"><div className="page-enter"><SharedBox /></div></RouteGuard>} />
        <Route path="/feedback" element={<RouteGuard page="feedback"><div className="page-enter"><Feedback /></div></RouteGuard>} />
        <Route path="/about" element={<RouteGuard page="about"><div className="page-enter"><About /></div></RouteGuard>} />
        <Route path="/voucher" element={<RouteGuard page="voucher"><div className="page-enter"><Voucher /></div></RouteGuard>} />
        <Route path="/corporate" element={<RouteGuard page="corporate"><div className="page-enter"><Corporate /></div></RouteGuard>} />
        <Route path="/wheel" element={<RouteGuard page="wheel"><div className="page-enter"><Wheel /></div></RouteGuard>} />
        <Route path="/occasions" element={<RouteGuard page="occasions"><div className="page-enter"><Occasions /></div></RouteGuard>} />
        <Route path="/group-gift" element={<RouteGuard page="group"><div className="page-enter"><GroupGift /></div></RouteGuard>} />
        <Route path="/card-message" element={<RouteGuard page="msg"><div className="page-enter"><CardMessage /></div></RouteGuard>} />
        <Route path="/admin" element={<RouteGuard page="admin"><div className="page-enter"><Admin /></div></RouteGuard>} />
        <Route path="/login" element={currentUser ? <Navigate to={isAdmin ? '/admin' : '/'} replace /> : <Login />} />
        <Route path="*" element={<RouteGuard page="notfound"><div className="page-enter"><NotFound /></div></RouteGuard>} />
      </Routes>
      </Suspense>
      {!bare && <Footer />}
      {!isAdmin && !bare && <WhatsAppButton lang={lang} />}
    </div>
  )
}

// صفحة المنتج بتتفتح برقمه من اللينك نفسه — الريفريش أو مشاركة اللينك
// يفتحوا نفس المنتج، ولو الرقم مش موجود نرجع للمتجر
function ProductRoute() {
  const { id } = useParams()
  const { catalog } = useShop()
  const product = catalog.find((p) => String(p.id) === String(id))
  if (!product) return <Navigate to="/shop" replace />
  return <Product key={product.id} product={product} />
}
