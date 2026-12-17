import { useState } from 'react'
import { useCart } from '../../context/useCart'
import { useShop } from '../../context/useShop'
import { useUi } from '../../context/useUi'
import { couponError } from '../../data/coupons'

// خصومات السلة: كوبون وكارت إهداء ونقاط ولاء
export default function DiscountsSection({ subtotal }) {
  const { t, lang } = useUi()
  const C = t.cart
  const cur = t.shop.currency
  const { couponsList } = useShop()
  const { coupon, setCoupon: onSetCoupon, appliedVoucher: voucher, myPoints: points, usePoints, setUsePoints: onTogglePoints, applyVoucher: onApplyVoucher, setAppliedVoucher } = useCart()
  const onRemoveVoucher = () => setAppliedVoucher(null)
  const [code, setCode] = useState('')
  const [msg, setMsg] = useState('')
  const [voucherCode, setVoucherCode] = useState('')
  const [voucherMsg, setVoucherMsg] = useState('')
  const applyCoupon = () => {
    const found = couponsList.find((c) => c.code === code.trim().toUpperCase()) || null
    const err = couponError(found, subtotal, lang)
    if (err) {
      setMsg(err)
      return
    }
    onSetCoupon(found)
    setMsg('')
  }
  return (
    <>
        {/* كوبون الخصم */}
        {coupon ? (
          <p className="alert alert-success mb-4 flex items-center justify-between font-bold">
            <span>🎟️ {coupon.code} — {lang === 'ar' ? coupon.label : coupon.labelEn || coupon.label}</span>
            <button type="button" onClick={() => onSetCoupon(null)} className="text-rose-dark hover:underline">
              {C.removeCoupon}
            </button>
          </p>
        ) : (
          <div className="mb-4">
            <div className="flex gap-2">
              <input aria-label="code" name="code"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder={C.couponPh}
                className="input input-bordered flex-1 rounded-full"
              />
              <button
                type="button"
                onClick={applyCoupon}
                className="rounded-full bg-gold px-6 py-3 font-bold text-white transition hover:opacity-90"
              >
                {C.apply}
              </button>
            </div>
            {msg && <p className="mt-2 text-sm font-semibold text-rose-dark">{msg}</p>}
          </div>
        )}
        {/* كارت الإهداء */}
        {voucher ? (
          <p className="alert alert-success mb-4 flex items-center justify-between font-bold">
            <span>🎟️ {voucher.code} — {lang === 'ar' ? `رصيد ${voucher.balance} ${cur}` : `Balance ${voucher.balance} ${cur}`}</span>
            <button type="button" onClick={onRemoveVoucher} className="text-rose-dark hover:underline">
              {C.removeCoupon}
            </button>
          </p>
        ) : (
          <div className="mb-4">
            <div className="flex gap-2">
              <input aria-label="voucherCode" name="voucherCode"
                value={voucherCode}
                onChange={(e) => setVoucherCode(e.target.value)}
                placeholder={lang === 'ar' ? 'عندك كارت إهداء؟ اكتب الكود هنا (GIFT-…)' : 'Have a gift voucher? Enter its code (GIFT-…)'}
                className="input input-bordered flex-1 rounded-full"
                dir="ltr"
              />
              <button
                type="button"
                onClick={() => setVoucherMsg(onApplyVoucher(voucherCode) ? '' : lang === 'ar' ? 'الكود ده مش موجود أو رصيده خلص.' : 'This code does not exist or its balance is used up.')}
                className="rounded-full bg-rose-dark px-6 py-3 font-bold text-white transition hover:opacity-90"
              >
                {C.apply}
              </button>
            </div>
            {voucherMsg && <p className="mt-2 text-sm font-semibold text-rose-dark">{voucherMsg}</p>}
          </div>
        )}
        {/* نقاط الولاء */}
        {points >= 100 && (
          <label className="mb-4 flex cursor-pointer items-center justify-between gap-3 rounded-2xl bg-beige p-4 ring-1 ring-beige-dark">
            <span className="font-bold">
              ⭐ {lang === 'ar' ? `عندك ${points} نقطة — استخدمها واخصم ${Math.floor(points / 100) * 50} ${cur}` : `You have ${points} points — redeem ${Math.floor(points / 100) * 50} ${cur} off`}
            </span>
            <input aria-label="checkbox" name="checkbox" type="checkbox" checked={usePoints} onChange={(e) => onTogglePoints(e.target.checked)} className="toggle toggle-primary" />
          </label>
        )}
    </>
  )
}
