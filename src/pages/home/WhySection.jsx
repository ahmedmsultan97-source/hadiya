import { useUi } from '../../context/useUi'
import BoxPreview3D from '../../components/BoxPreview3D'
import Reveal from '../../components/Reveal'

export default function WhySection() {
  const { t, lang } = useUi()
  const h = t.home
  return (
    <>
<section className="bg-beige-dark/50 px-4 py-14">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-extrabold">{h.why}</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {h.perks.map((perk) => (
              <div key={perk.title} className="card bg-base-100 p-6 text-center shadow-md">
                <p className="text-4xl">{perk.icon}</p>
                <h3 className="mt-3 text-xl font-bold">{perk.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{perk.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Reveal><BoxPreview3D lang={lang} /></Reveal>

      <Reveal>
      </Reveal>
    </>
  )
}
