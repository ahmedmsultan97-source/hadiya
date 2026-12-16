import { useCart } from '../context/useCart'
import { useShop } from '../context/useShop'
import { useRouter } from '../context/useRouter'
import { useUi } from '../context/useUi'
import { couponDiscount } from '../data/coupons'
import { whatsappLink } from '../data/contact'
import WhatsAppIcon from '../components/WhatsAppIcon'
import DiscountsSection from './cart/DiscountsSection'

export default function Cart() {
  const { t, lang } = useUi()
  const { navigate } = useRouter()
  const { settings } = useShop()
  const { cartItems, updateQty: onUpdateQty, removeItem: onRemove, coupon, appliedVoucher: voucher, myPoints: points, usePoints } = useCart()
  const onCheckout = () => navigate('checkout')
  const onContinueShopping = () => navigate('shop')
  const C = t.cart
  const cur = t.shop.currency

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0)
  const discount = couponDiscount(coupon, subtotal)
  const delivery = subtotal === 0 || subtotal >= (settings?.freeThreshold ?? 1000) || coupon?.type === 'ship' ? 0 : (settings?.deliveryFee ?? 60)
  const voucherUsed = voucher ? Math.min(voucher.balance, subtotal - discount) : 0
  // كل 100 نقطة = 50 جنيه، والخصم ما يعدّيش قيمة الطلب
  const pointsValue = usePoints ? Math.min(Math.floor(points / 100) * 50, subtotal - discount - voucherUsed) : 0
  const total = subtotal - discount - voucherUsed - pointsValue + delivery

  if (cartItems.length === 0) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-20 text-center">
        <p className="text-6xl">🛒</p>
        <h1 className="mt-4 text-3xl font-black">{C.emptyTitle}</h1>
        <p className="mt-2 text-muted">{C.emptySub}</p>
        <button
          type="button"
          onClick={onContinueShopping}
          className="mt-7 rounded-full bg-rose-dark px-8 py-3 font-bold text-white transition hover:bg-rose"
        >
          {C.continueBtn}
        </button>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-center text-4xl font-black">{C.title}</h1>

      <div className="mt-10 grid items-start gap-6 lg:grid-cols-5">
      <div className="space-y-4 lg:col-span-3">
        {cartItems.map((item) => (
          <div key={item.key} className="card bg-base-100 p-5 shadow-md">
            <div className="flex items-start gap-4">
              <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-beige text-4xl ring-1 ring-beige-dark">{item.emoji}</span>
              <div className="min-w-0 flex-1">
                <h3 className="font-extrabold leading-snug">{item.name}</h3>
                <p className="mt-0.5 text-sm text-muted">{C.perItem(item.price)}</p>
                {item.cardText && <p className="mt-1.5 rounded-xl bg-beige px-3 py-1.5 text-sm font-semibold text-rose-dark">💌 «{item.cardText}»</p>}
              </div>
              <span className="shrink-0 text-lg font-black text-rose-dark">{item.price * item.qty} {cur}</span>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-beige-dark pt-4">
              <div className="flex items-center gap-1 rounded-full bg-beige p-1 ring-1 ring-beige-dark">
                <button type="button" onClick={() => onUpdateQty(item.key, -1)} aria-label="−" className="flex h-9 w-9 items-center justify-center rounded-full bg-base-100 text-xl font-black text-rose-dark shadow-sm transition hover:ring-1 hover:ring-rose">−</button>
                <span className="min-w-8 text-center font-black">{item.qty}</span>
                <button type="button" onClick={() => onUpdateQty(item.key, 1)} aria-label="+" className="flex h-9 w-9 items-center justify-center rounded-full bg-base-100 text-xl font-black text-rose-dark shadow-sm transition hover:ring-1 hover:ring-rose">+</button>
              </div>
              <button type="button" onClick={() => onRemove(item.key)} className="rounded-full px-4 py-2 font-bold text-muted ring-1 ring-beige-dark transition hover:bg-beige hover:text-rose-dark hover:ring-rose">
                {C.remove}
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="card bg-base-100 p-6 shadow-md lg:sticky lg:top-24 lg:col-span-2">
        <DiscountsSection subtotal={subtotal} />
        <div className="border-t border-beige-dark pt-4">
        <p className="flex justify-between"><span>{C.subtotal}</span><span className="font-bold">{subtotal} {cur}</span></p>
        {discount > 0 && (
          <p className="mt-2 flex justify-between font-bold text-rose-dark">
            <span>{C.couponDiscount}</span>
            <span>− {discount} {cur}</span>
          </p>
        )}
        {voucherUsed > 0 && (
          <p className="mt-2 flex justify-between font-bold text-rose-dark">
            <span>{lang === 'ar' ? 'كارت الإهداء' : 'Gift voucher'}</span>
            <span>− {voucherUsed} {cur}</span>
          </p>
        )}
        {pointsValue > 0 && (
          <p className="mt-2 flex justify-between font-bold text-rose-dark">
            <span>{lang === 'ar' ? 'نقاط الولاء ⭐' : 'Loyalty points ⭐'}</span>
            <span>− {pointsValue} {cur}</span>
          </p>
        )}
        <p className="mt-2 flex justify-between">
          <span>{C.delivery}</span>
          <span className="font-bold">{delivery === 0 ? C.free : `${delivery} ${cur}`}</span>
        </p>
        {delivery > 0 && <p className="mt-1 text-sm text-muted">{C.freeNote(settings?.freeThreshold ?? 1000)}</p>}
        </div>
        <p className="mt-4 flex justify-between border-t border-beige-dark pt-4 text-xl font-black">
          <span>{C.total}</span><span className="text-rose-dark">{total} {cur}</span>
        </p>
        <button
          type="button"
          onClick={onCheckout}
          className="btn btn-primary btn-lg mt-6 w-full rounded-full"
        >
          {C.checkoutBtn}
        </button>
        <a
          href={whatsappLink(
            (lang === 'ar' ? 'أهلًا هديّة 🎁 عاوز أطلب:' : 'Hello Hadiya 🎁 I would like to order:') +
              '\n' +
              cartItems.map((item) => `• ${item.name} × ${item.qty} — ${item.price * item.qty} ${cur}${item.cardText ? `\n  💌 رسالة الكارت: «${item.cardText}»` : ''}`).join('\n') +
              (discount > 0 ? `\n${lang === 'ar' ? 'خصم الكوبون' : 'Coupon discount'}: −${discount} ${cur}` : '') +
              `\n${lang === 'ar' ? 'التوصيل' : 'Delivery'}: ${delivery === 0 ? (lang === 'ar' ? 'مجاني' : 'Free') : `${delivery} ${cur}`}` +
              `\n${lang === 'ar' ? 'الإجمالي' : 'Total'}: ${total} ${cur}`,
          )}
          target="_blank"
          rel="noreferrer"
          className="btn btn-lg mt-3 w-full rounded-full bg-[#25D366] font-bold text-white hover:opacity-90"
        >
          <WhatsAppIcon className="h-6 w-6" />
          {lang === 'ar' ? 'أو اطلب واتساب على طول' : 'Or order via WhatsApp'}
        </a>
      </div>
      </div>
    </main>
  )
}
