import { useOrders } from '../../context/useOrders'
import { useUi } from '../../context/useUi'
import CardQr from '../../components/CardQr'
import WhatsAppIcon from '../../components/WhatsAppIcon'
import { customerWhatsappLink, orderStatusMessage } from '../../data/contact'
import { showDone } from '../../data/done'
import { PAYMENT_EN, PAYMENT_STATUS_EN, displayValue, formatStoredDate, CITY_EN, deliveryText } from '../../data/displayValues'
import { adminLabels } from './labels'

const STATUSES = ['جديد — بيتم تجهيزه', 'تم الشحن', 'تم التوصيل', 'ملغي']

export default function OrdersTab() {
  const { t, lang } = useUi()
  const { L } = adminLabels(lang)
  const D = t.admin
  const cur = t.shop.currency
  const { orders, updateOrderStatus: onUpdateOrderStatus } = useOrders()
  return (
    <>
<>
          <h2 className="mt-10 text-2xl font-extrabold">{D.ordersTitle}</h2>
          {orders.length === 0 ? (
            <p className="mt-6 rounded-3xl bg-base-100 p-8 text-center text-muted shadow-md">
              {D.empty}
            </p>
          ) : (
            <div className="mt-6 space-y-4">
              {orders.map((order) => (
                <article key={order.number} className="rounded-3xl bg-base-100 p-6 shadow-md">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="text-lg font-black">{D.orderNo(order.number)}</h3>
                    <select aria-label="status" name="status"
                      value={order.status}
                      onChange={(e) => onUpdateOrderStatus(order.number, e.target.value)}
                      className="select select-bordered rounded-full font-bold"
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>{t.statusMap[s] || s}</option>
                      ))}
                    </select>
                  </div>
                  <p className="mt-2 text-muted">
                    {order.name} • {order.phone} • {lang === 'ar' ? order.city : CITY_EN[order.city] || order.city} — {order.address}
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    {formatStoredDate(order.date, lang)} • {D.payment}: {displayValue(PAYMENT_EN, order.payment, lang)}
                    {deliveryText(order, lang) && <><br />{deliveryText(order, lang)}</>}
                    {order.anonymous && <><br />{L.anonymous(order.recipientName, order.recipientPhone)}</>}
                    {order.coupon && <> • {D.coupon(order.coupon, order.discount)}</>}
                    {order.paymentStatus && <><br />{L.payStatus}: {displayValue(PAYMENT_STATUS_EN, order.paymentStatus, lang)}{order.fawryCode ? ` — ${L.fawryCode}: ${order.fawryCode}` : ''}{order.walletNumber ? ` — ${L.wallet}: ${order.walletNumber}` : ''}</>}
                  </p>
                  <ul className="mt-3 space-y-1 text-muted">
                    {order.items.map((item) => (
                      <li key={item.key}>
                        {item.emoji} {item.name} × {item.qty} — {item.price * item.qty} {cur}
                        {item.cardText && (
                          <>
                            <span className="mt-1 block font-semibold text-rose-dark">{L.cardMsg}: «{item.cardText}»</span>
                            <CardQr text={item.cardText} lang={lang} />
                          </>
                        )}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-beige-dark pt-3">
                    <p className="text-lg font-black">
                      {D.total}: <span className="text-rose-dark">{order.total} {cur}</span>
                    </p>
                    <a
                      href={customerWhatsappLink(order.phone, orderStatusMessage(order))}
                      onClick={showDone}
                      target="_blank"
                      rel="noreferrer"
                      className="btn rounded-full bg-[#25D366] font-bold text-white hover:opacity-90"
                    >
                      <WhatsAppIcon className="h-5 w-5" />
                      {L.sendWa}
                    </a>
                  </div>
                  <p className="mt-2 text-sm text-muted">{L.waHint}</p>
                </article>
              ))}
            </div>
          )}
        </>
      )
    </>
  )
}
