import { useRouter } from '../../context/useRouter'
import { useOrders } from '../../context/useOrders'
import { useUi } from '../../context/useUi'
import Confetti from '../../components/Confetti'
import { DELIVERY_LABELS, SLOT_VALUES, PAY_LABELS } from './constants'

// شاشة تأكيد الطلب بعد إتمام الشراء
export default function OrderSuccess({ form, orderNumber, placedOrder }) {
  const { t, lang } = useUi()
  const K = t.checkout
  const L = DELIVERY_LABELS[lang] || DELIVERY_LABELS.ar
  const { navigate } = useRouter()
  const { setTrackPrefill } = useOrders()
  const onTrackOrder = (n) => { setTrackPrefill(n ?? null); navigate('track') }
  return (
<main className="mx-auto max-w-2xl px-4 py-20 text-center">
        <Confetti />
        <p className="text-6xl">🎉</p>
        <h1 className="mt-4 text-3xl font-black">{K.successTitle(form.name.split(' ')[0])}</h1>
        <p className="mt-3 text-lg text-muted">
          {K.orderNo}: <span className="font-black text-rose-dark">#{orderNumber}</span>
          <br />
          {K.successText(form.phone)}
          {form.payment === 'عند الاستلام' && K.codNote}
          <br />
          {placedOrder?.fawryCode && (
            <><br /><span className="font-black">{PAY_LABELS[lang].fawryCode}: <span dir="ltr">{placedOrder.fawryCode}</span></span><br /><span className="font-bold text-gold">{PAY_LABELS[lang].pendingFawry}</span></>
          )}
          {placedOrder && placedOrder.paymentStatus === 'مدفوع (تجريبي)' && (
            <><br /><span className="font-bold text-green-600">{PAY_LABELS[lang].paidDemo}</span></>
          )}
          <span className="font-bold text-rose-dark">{L.arrives(new Date(form.deliveryDate + 'T12:00:00').toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long' }))} — {L.slots[SLOT_VALUES.indexOf(form.deliverySlot)]}</span>
        </p>
        {onTrackOrder && (
          <button
            type="button"
            onClick={() => onTrackOrder(orderNumber)}
            className="btn btn-primary mt-8 rounded-full"
          >
            📦 {t.track.trackBtn}
          </button>
        )}
      </main>
  )
}
