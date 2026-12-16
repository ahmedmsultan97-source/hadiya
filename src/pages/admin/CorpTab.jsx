import { useOrders } from '../../context/useOrders'
import { useUi } from '../../context/useUi'
import { CORP_OCCASION_EN, displayValue, formatStoredDate } from '../../data/displayValues'
import { adminLabels } from './labels'

export default function CorpTab() {
  const { t, lang } = useUi()
  const { L } = adminLabels(lang)
  const cur = t.shop.currency
  const { corpRequests } = useOrders()
  return (
    <>
<>
          <h2 className="mt-10 text-2xl font-extrabold">{L.corpTitle}</h2>
          {corpRequests.length === 0 ? (
            <p className="mt-6 rounded-3xl bg-base-100 p-8 text-center text-muted shadow-md">{L.noCorp}</p>
          ) : (
            <div className="mt-6 space-y-4">
              {corpRequests.map((req, i) => (
                <article key={i} className="rounded-3xl bg-base-100 p-6 shadow-md">
                  <h3 className="text-lg font-black">{req.company}</h3>
                  <p className="mt-1 text-muted">
                    {req.person && <>{req.person} • </>}{req.phone} • {formatStoredDate(req.date, lang)}
                    <br />
                    {L.qty}: {req.qty} {L.boxes} • {L.budget}: {req.budget} {cur} • {L.occasion}: {displayValue(CORP_OCCASION_EN, req.occasion, lang)}
                    {req.notes && <><br />{L.details}: {req.notes}</>}
                  </p>
                </article>
              ))}
            </div>
          )}
        </>
      )
    </>
  )
}
