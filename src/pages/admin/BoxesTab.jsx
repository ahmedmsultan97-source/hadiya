import { useState } from 'react'
import { useShop } from '../../context/useShop'
import { useUi } from '../../context/useUi'
import { adminLabels } from './labels'

export default function BoxesTab() {
  const { t, lang } = useUi()
  const { S } = adminLabels(lang)
  const cur = t.shop.currency
  const { boxes, saveBox: onSaveBox } = useShop()
  const [boxEdits, setBoxEdits] = useState({})
  return (
    <>
<>
          <h2 className="mt-10 text-2xl font-extrabold">{S.boxesTitle}</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {boxes.map((box) => {
              const edit = boxEdits[box.id] || {}
              return (
                <div key={box.id} className="rounded-3xl bg-base-100 p-5 shadow-md">
                  <p className="text-3xl">{box.emoji}</p>
                  <label className="mt-3 block"><span className="mb-1 block text-sm font-bold">{S.boxName}</span>
                    <input aria-label="name" name="name" value={edit.name ?? box.name} onChange={(e) => setBoxEdits({ ...boxEdits, [box.id]: { ...edit, name: e.target.value } })} className="input input-bordered w-full rounded-2xl" /></label>
                  <label className="mt-3 block"><span className="mb-1 block text-sm font-bold">{S.boxPrice} ({cur})</span>
                    <input aria-label="total" name="total" type="number" min="0" value={edit.total ?? box.total} onChange={(e) => setBoxEdits({ ...boxEdits, [box.id]: { ...edit, total: Number(e.target.value) } })} className="input input-bordered w-full rounded-2xl" /></label>
                  <button type="button" onClick={() => onSaveBox({ id: box.id, name: edit.name ?? box.name, total: edit.total ?? box.total })} className="btn btn-primary mt-4 rounded-full">{S.saveBox}</button>
                </div>
              )
            })}
          </div>
        </>
      )
    </>
  )
}
