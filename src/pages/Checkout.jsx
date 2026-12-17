import { useState } from 'react'
import { useAuth } from '../context/useAuth'
import { useOrders } from '../context/useOrders'
import { useCart } from '../context/useCart'
import { useShop } from '../context/useShop'
import { useRouter } from '../context/useRouter'
import { useUi } from '../context/useUi'

import { couponDiscount } from '../data/coupons'
import { todayISO } from '../data/displayValues'

import { DELIVERY_LABELS, SLOT_VALUES, ANON_LABELS, PAYMENT_METHODS, PAY_LABELS, dateAfter } from './checkout/constants'
import OrderSuccess from './checkout/OrderSuccess'
import QuickAddons from './checkout/QuickAddons'

export default function Checkout() {
  const { t, lang } = useUi()
  const { navigate } = useRouter()
  const { settings } = useShop()
  const { cartItems, appliedVoucher: voucher, myPoints: points, usePoints, coupon } = useCart()
  const { placeOrder: onPlaceOrder } = useOrders()
  const { currentUser } = useAuth()
  const userName = currentUser?.name || ''
  const onBackToCart = () => navigate('cart')
  const K = t.checkout
  const cur = t.shop.currency
  const cityValues = ['القاهرة', 'الجيزة', 'الإسكندرية', 'المنصورة', 'أسيوط', 'مدينة أخرى']
  const L = DELIVERY_LABELS[lang] || DELIVERY_LABELS.ar
  const [form, setForm] = useState({ name: userName, phone: '', city: 'القاهرة', address: '', payment: 'عند الاستلام', deliveryDate: dateAfter(1), deliverySlot: SLOT_VALUES[0], anonymous: false, recipientName: '', recipientPhone: '', walletNumber: '' })
  const [orderNumber, setOrderNumber] = useState(null)
  const [placedOrder, setPlacedOrder] = useState(null)

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.qty, 0)
  const discount = couponDiscount(coupon, subtotal)
  const delivery = subtotal === 0 || subtotal >= (settings?.freeThreshold ?? 1000) || coupon?.type === 'ship' ? 0 : (settings?.deliveryFee ?? 60)
  const voucherUsed = voucher ? Math.min(voucher.balance, subtotal - discount) : 0
  const pointsValue = usePoints ? Math.min(Math.floor(points / 100) * 50, subtotal - discount - voucherUsed) : 0
  const pointsUsed = pointsValue > 0 ? (pointsValue / 50) * 100 : 0
  const total = subtotal - discount - voucherUsed - pointsValue + delivery

  const set = (field) => (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }))
  const canSubmit = form.name.trim() && form.phone.trim() && form.address.trim() && cartItems.length > 0 && (!form.anonymous || (form.recipientName.trim() && form.recipientPhone.trim())) && (form.payment !== 'محفظة موبايل' || form.walletNumber.trim().length >= 10)

  const submit = () => {
    const number = Math.floor(100000 + Math.random() * 900000)
    const order = {
      number,
      items: cartItems,
      total,
      name: form.name,
      phone: form.phone,
      city: form.city,
      address: form.address,
      payment: form.payment,
      paymentStatus: form.payment === 'فوري' ? 'بانتظار الدفع (فوري)' : form.payment === 'عند الاستلام' ? 'الدفع عند الاستلام' : 'مدفوع (تجريبي)',
      fawryCode: form.payment === 'فوري' ? String(Math.floor(100000000 + Math.random() * 900000000)) : null,
      walletNumber: form.payment === 'محفظة موبايل' ? form.walletNumber : '',
      deliveryDate: form.deliveryDate,
      deliverySlot: form.deliverySlot,
      anonymous: form.anonymous,
      recipientName: form.anonymous ? form.recipientName : '',
      recipientPhone: form.anonymous ? form.recipientPhone : '',
      coupon: coupon ? coupon.code : null,
      discount,
      voucherCode: voucher ? voucher.code : null,
      voucherUsed,
      pointsUsed,
      date: todayISO(),
      status: K.statusNew,
    }
    setOrderNumber(number)
    setPlacedOrder(order)
    onPlaceOrder(order)
  }

  if (orderNumber) {
    return <OrderSuccess form={form} orderNumber={orderNumber} placedOrder={placedOrder} />
  }

  const inputCls = 'input input-bordered w-full rounded-2xl text-base'
  const selectCls = 'select select-bordered w-full rounded-2xl text-base'

  return (
    <main className="mx-auto max-w-4xl px-4 py-12">
      <button type="button" onClick={onBackToCart} className="font-bold text-rose-dark hover:underline">
        {K.back}
      </button>
      <h1 className="mt-4 text-center text-4xl font-black">{K.title}</h1>

      <div className="mt-10 grid gap-8 md:grid-cols-5">
        <section className="space-y-4 md:col-span-3">
          <input aria-label="name" name="name" value={form.name} onChange={set('name')} placeholder={K.namePh} className={inputCls} />
          <input aria-label="phone" name="phone" value={form.phone} onChange={set('phone')} placeholder={K.phonePh} className={inputCls} dir="rtl" />
          <select aria-label="city" name="city" value={form.city} onChange={set('city')} className={selectCls}>
            {cityValues.map((c, i) => (
              <option key={c} value={c}>{K.cities[i]}</option>
            ))}
          </select>
          <textarea aria-label="address" name="address" value={form.address} onChange={set('address')} placeholder={K.addressPh} rows={3} className={inputCls} />

          <div className="card bg-base-100 p-5 shadow-md">
            <p className="font-extrabold">{L.title}</p>
            <p className="mt-1 text-sm text-muted">{L.hint}</p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <label className="block">
                <span className="mb-1.5 block font-bold">{L.date}</span>
                <input aria-label="deliveryDate" name="deliveryDate"
                  type="date"
                  value={form.deliveryDate}
                  min={dateAfter(1)}
                  max={dateAfter(60)}
                  onChange={set('deliveryDate')}
                  className={inputCls}
                />
              </label>
              <label className="block">
                <span className="mb-1.5 block font-bold">{L.slot}</span>
                <select aria-label="deliverySlot" name="deliverySlot" value={form.deliverySlot} onChange={set('deliverySlot')} className={selectCls}>
                  {SLOT_VALUES.map((slot, i) => (
                    <option key={slot} value={slot}>{L.slots[i]}</option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          <div className="card bg-base-100 p-5 shadow-md">
            <label className="flex cursor-pointer items-center justify-between gap-3">
              <span className="font-extrabold">{ANON_LABELS[lang].title}</span>
              <input aria-label="checkbox" name="checkbox"
                type="checkbox"
                checked={form.anonymous}
                onChange={(e) => setForm((prev) => ({ ...prev, anonymous: e.target.checked }))}
                className="toggle toggle-primary"
              />
            </label>
            <p className="mt-1 text-sm text-muted">{ANON_LABELS[lang].hint}</p>
            {form.anonymous && (
              <div className="mt-4 space-y-3">
                <input aria-label="recipientName" name="recipientName" value={form.recipientName} onChange={set('recipientName')} placeholder={ANON_LABELS[lang].recipientName} className={inputCls} />
                <input aria-label="recipientPhone" name="recipientPhone" value={form.recipientPhone} onChange={set('recipientPhone')} placeholder={ANON_LABELS[lang].recipientPhone} className={inputCls} dir="rtl" />
                <p className="text-sm font-bold text-rose-dark">{ANON_LABELS[lang].note}</p>
              </div>
            )}
          </div>

          <div className="card bg-base-100 p-5 shadow-md">
            <p className="font-extrabold">{K.paymentLabel}</p>
            <div className="mt-3 space-y-2">
              {PAYMENT_METHODS.map((method) => (
                <label key={method.id} className="flex cursor-pointer items-center gap-3 font-semibold">
                  <input aria-label="payment"
                    type="radio"
                    name="payment"
                    checked={form.payment === method.value}
                    onChange={() => setForm((prev) => ({ ...prev, payment: method.value }))}
                    className="radio radio-primary"
                  />
                  <span>{lang === 'ar' ? method.ar : method.en}</span>
                </label>
              ))}
            </div>
            {form.payment === 'بطاقة بنكية (Paymob)' && (
              <p className="mt-3 rounded-2xl bg-beige p-3 text-sm font-semibold text-muted">{PAY_LABELS[lang].cardNote}</p>
            )}
            {form.payment === 'فوري' && (
              <p className="mt-3 rounded-2xl bg-beige p-3 text-sm font-semibold text-muted">{PAY_LABELS[lang].fawryNote}</p>
            )}
            {form.payment === 'محفظة موبايل' && (
              <div className="mt-3">
                <input aria-label="walletNumber" name="walletNumber" value={form.walletNumber} onChange={set('walletNumber')} placeholder={PAY_LABELS[lang].walletPh} className={inputCls} dir="rtl" />
                <p className="mt-2 text-sm font-semibold text-muted">{PAY_LABELS[lang].walletNote}</p>
              </div>
            )}
          </div>
        </section>

        <aside className="card h-fit bg-base-100 p-6 shadow-md md:col-span-2">
          <h2 className="text-xl font-extrabold">{K.summary}</h2>
          <ul className="mt-4 space-y-2 text-muted">
            {cartItems.map((item) => (
              <li key={item.key} className="flex justify-between gap-2">
                <span>{item.name} × {item.qty}</span>
                <span className="font-semibold text-ink">{item.price * item.qty} {cur}</span>
              </li>
            ))}
          </ul>
          {discount > 0 && (
            <p className="mt-4 flex justify-between font-bold text-rose-dark">
              <span>{K.discount(coupon.code)}</span><span>− {discount} {cur}</span>
            </p>
          )}
          {voucherUsed > 0 && (
            <p className="mt-4 flex justify-between font-bold text-rose-dark">
              <span>{lang === 'ar' ? 'كارت الإهداء' : 'Gift voucher'} ({voucher.code})</span><span>− {voucherUsed} {cur}</span>
            </p>
          )}
          {pointsValue > 0 && (
            <p className="mt-4 flex justify-between font-bold text-rose-dark">
              <span>{lang === 'ar' ? 'نقاط الولاء ⭐' : 'Loyalty points ⭐'}</span><span>− {pointsValue} {cur}</span>
            </p>
          )}
          <p className="mt-4 flex justify-between border-t border-beige-dark pt-3">
            <span>{K.delivery}</span><span className="font-bold">{delivery === 0 ? K.free : `${delivery} ${cur}`}</span>
          </p>
          <p className="mt-2 flex justify-between text-xl font-black">
            <span>{K.total}</span><span className="text-rose-dark">{total} {cur}</span>
          </p>
          <button
            type="button"
            disabled={!canSubmit}
            onClick={submit}
            className="btn btn-primary mt-6 w-full rounded-full"
          >
            {K.confirm}
          </button>
          {!canSubmit && <p className="mt-2 text-center text-sm text-muted">{K.fillHint}</p>}

          <QuickAddons />
        </aside>
      </div>
    </main>
  )
}
