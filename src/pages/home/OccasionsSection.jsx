import { useUi } from '../../context/useUi'
import Reveal from '../../components/Reveal'
import { occasionKeys } from './content'

export default function OccasionsSection() {
  const { t } = useUi()
  const h = t.home
  return (
    <>
<section className="bg-beige-dark/50 px-4 py-14">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-extrabold">{h.occasionsTitle}</h2>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
            {h.occasions.map((label, i) => (
              <a
                key={occasionKeys[i]}
                href="#boxes"
                className="rounded-3xl bg-white/80 px-4 py-6 text-center text-lg font-bold shadow-sm ring-1 ring-beige-dark transition hover:-translate-y-1 hover:text-rose-dark"
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </section>

      <Reveal>
      </Reveal>
    </>
  )
}
