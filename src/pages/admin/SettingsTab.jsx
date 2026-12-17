import { useState } from 'react'
import { useAuth } from '../../context/useAuth'
import { useShop } from '../../context/useShop'
import { useUi } from '../../context/useUi'
import { adminLabels } from './labels'

export default function SettingsTab() {
  const { lang } = useUi()
  const { S } = adminLabels(lang)
  const { settings, saveSettings: onSaveSettings } = useShop()
  const { changePassword: onChangePassword } = useAuth()
  const [settingsForm, setSettingsForm] = useState(settings || { deliveryFee: 60, freeThreshold: 1000, dealDiscount: 25, promoAr: '', promoEn: '' })
  const [settingsMsg, setSettingsMsg] = useState('')
  const [pw, setPw] = useState({ current: '', next: '', confirm: '' })
  const [pwMsg, setPwMsg] = useState('')
  return (
    <>
<>
          <h2 className="mt-10 text-2xl font-extrabold">{S.settingsTitle}</h2>
          <p className="mt-1 text-muted">{S.settingsHint}</p>
          <div className="mt-6 grid gap-4 rounded-3xl bg-base-100 p-6 shadow-md md:grid-cols-2">
            <label className="block"><span className="mb-1.5 block font-bold">{S.deliveryFee}</span>
              <input aria-label="deliveryFee" name="deliveryFee" type="number" min="0" value={settingsForm.deliveryFee} onChange={(e) => setSettingsForm({ ...settingsForm, deliveryFee: Number(e.target.value) })} className="input input-bordered w-full rounded-2xl" /></label>
            <label className="block"><span className="mb-1.5 block font-bold">{S.freeThreshold}</span>
              <input aria-label="freeThreshold" name="freeThreshold" type="number" min="0" value={settingsForm.freeThreshold} onChange={(e) => setSettingsForm({ ...settingsForm, freeThreshold: Number(e.target.value) })} className="input input-bordered w-full rounded-2xl" /></label>
            <label className="block"><span className="mb-1.5 block font-bold">{S.dealDiscount}</span>
              <input aria-label="dealDiscount" name="dealDiscount" type="number" min="0" max="90" value={settingsForm.dealDiscount} onChange={(e) => setSettingsForm({ ...settingsForm, dealDiscount: Number(e.target.value) })} className="input input-bordered w-full rounded-2xl" /></label>
            <label className="block"><span className="mb-1.5 block font-bold">{S.promoAr}</span>
              <input aria-label="promoAr" name="promoAr" value={settingsForm.promoAr} onChange={(e) => setSettingsForm({ ...settingsForm, promoAr: e.target.value })} className="input input-bordered w-full rounded-2xl" /></label>
            <label className="block md:col-span-2"><span className="mb-1.5 block font-bold">{S.promoEn}</span>
              <input aria-label="promoEn" name="promoEn" value={settingsForm.promoEn} onChange={(e) => setSettingsForm({ ...settingsForm, promoEn: e.target.value })} className="input input-bordered w-full rounded-2xl" dir="ltr" /></label>
            <div className="md:col-span-2">
              <button type="button" onClick={() => { onSaveSettings(settingsForm); setSettingsMsg(S.saved) }} className="btn btn-primary rounded-full">{S.save}</button>
              {settingsMsg && <span className="ms-3 font-bold text-green-600">{settingsMsg}</span>}
            </div>
          </div>
          <div className="mt-4 rounded-3xl bg-base-100 p-6 shadow-md">
            <h3 className="text-lg font-extrabold">{lang === 'ar' ? '🔐 تغيير كلمة مرور الأدمن' : '🔐 Change admin password'}</h3>
            <div className="mt-4 grid gap-3 md:grid-cols-3">
              <input aria-label="current" name="current" type="password" value={pw.current} onChange={(e) => setPw({ ...pw, current: e.target.value })} placeholder={lang === 'ar' ? 'كلمة المرور الحالية' : 'Current password'} className="input input-bordered rounded-2xl" />
              <input aria-label="next" name="next" type="password" value={pw.next} onChange={(e) => setPw({ ...pw, next: e.target.value })} placeholder={lang === 'ar' ? 'كلمة المرور الجديدة' : 'New password'} className="input input-bordered rounded-2xl" />
              <input aria-label="confirm" name="confirm" type="password" value={pw.confirm} onChange={(e) => setPw({ ...pw, confirm: e.target.value })} placeholder={lang === 'ar' ? 'تأكيد الجديدة' : 'Confirm new'} className="input input-bordered rounded-2xl" />
            </div>
            <button type="button" className="btn btn-primary mt-4 rounded-full" onClick={async () => {
              if (pw.next.length < 6) { setPwMsg(lang === 'ar' ? 'الجديدة لازم 6 حروف على الأقل ✍️' : 'New password needs at least 6 characters ✍️'); return }
              if (pw.next !== pw.confirm) { setPwMsg(lang === 'ar' ? 'التأكيد مش زي الجديدة ✍️' : 'Confirmation does not match ✍️'); return }
              const err = await onChangePassword(pw.current, pw.next)
              if (err) { setPwMsg(lang === 'ar' ? 'كلمة المرور الحالية غلط ❌' : 'Current password is wrong ❌'); return }
              setPw({ current: '', next: '', confirm: '' })
              setPwMsg(lang === 'ar' ? 'اتغيّرت كلمة المرور ✓' : 'Password changed ✓')
            }}>{lang === 'ar' ? 'غيّر كلمة المرور' : 'Change password'}</button>
            {pwMsg && <span className="ms-3 font-bold text-rose-dark">{pwMsg}</span>}
          </div>
        </>
      )
    </>
  )
}
