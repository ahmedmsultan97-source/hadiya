import { useState } from 'react'
import { useShop } from '../../context/useShop'
import { useUi } from '../../context/useUi'
import { adminLabels } from './labels'

export default function CouponsTab() {
  const { lang } = useUi()
  const { L, S } = adminLabels(lang)
  const { couponsList, saveCoupon: onSaveCoupon, deleteCoupon: onDeleteCoupon } = useShop()
  const [couponForm, setCouponForm] = useState({ code: '', type: 'percent', value: '', min: '' })
  return (
    <>
<>
          <h2 className="mt-10 text-2xl font-extrabold">{S.couponsTitle}</h2>
          <div className="mt-6 grid gap-3 rounded-3xl bg-base-100 p-6 shadow-md md:grid-cols-5">
            <input aria-label="code" name="code" value={couponForm.code} onChange={(e) => setCouponForm({ ...couponForm, code: e.target.value.toUpperCase() })} placeholder={S.code} className="input input-bordered rounded-2xl" dir="ltr" />
            <select aria-label="type" name="type" value={couponForm.type} onChange={(e) => setCouponForm({ ...couponForm, type: e.target.value })} className="select select-bordered rounded-2xl">
              <option value="percent">{S.percent}</option>
              <option value="fixed">{S.fixed}</option>
              <option value="ship">{S.ship}</option>
            </select>
            <input aria-label="value" name="value" type="number" min="0" value={couponForm.value} onChange={(e) => setCouponForm({ ...couponForm, value: e.target.value })} placeholder={S.value} className="input input-bordered rounded-2xl" />
            <input aria-label="min" name="min" type="number" min="0" value={couponForm.min} onChange={(e) => setCouponForm({ ...couponForm, min: e.target.value })} placeholder={S.min} className="input input-bordered rounded-2xl" />
            <button type="button" onClick={() => {
              if (!couponForm.code.trim()) return
              const value = Number(couponForm.value) || 0
              onSaveCoupon({ code: couponForm.code.trim(), type: couponForm.type, value, min: Number(couponForm.min) || 0, label: couponForm.type === 'ship' ? 'توصيل مجاني' : couponForm.type === 'percent' ? `خصم ${value}%` : `خصم ${value} ج`, labelEn: couponForm.type === 'ship' ? 'Free delivery' : couponForm.type === 'percent' ? `${value}% off` : `${value} EGP off` })
              setCouponForm({ code: '', type: 'percent', value: '', min: '' })
            }} className="btn btn-primary rounded-full">{S.addCoupon}</button>
          </div>
          <div className="mt-4 space-y-2">
            {couponsList.map((c) => (
              <div key={c.code} className="flex items-center justify-between gap-3 rounded-2xl bg-base-100 p-4 shadow-md">
                <span className="font-black" dir="ltr">{c.code}</span>
                <span className="text-muted">{lang === 'ar' ? c.label : c.labelEn || c.label}{c.min ? ` • ${S.min}: ${c.min}` : ''}</span>
                <button type="button" onClick={() => onDeleteCoupon(c.code)} className="rounded-full bg-beige px-4 py-1.5 font-bold text-rose-dark ring-1 ring-beige-dark hover:ring-rose">{L.deleteBtn}</button>
              </div>
            ))}
          </div>
        </>
      )
    </>
  )
}
