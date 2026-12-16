import { useUi } from '../../context/useUi'
import { useRouter } from '../../context/useRouter'

export default function HeroSection() {
  const { t } = useUi()
  const { navigate } = useRouter()
  const onStartBuilder = () => navigate('builder')
  const h = t.home
  return (
    <>
<section className="bg-linear-to-b from-beige-dark/60 to-beige px-4 py-16 text-center md:py-24">
        <p className="mb-4 text-5xl">🎁</p>
        <h1 className="mx-auto max-w-2xl text-4xl font-black leading-snug md:text-6xl md:leading-snug">
          {h.heroTitleA} <span className="text-rose-dark">{h.heroTitleB}</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted">{h.heroSub}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            data-no-done
            onClick={onStartBuilder}
            className="btn btn-primary btn-lg rounded-full"
          >
            {h.buildBtn}
          </button>
          <a
            href="#boxes"
            data-no-done
            className="btn btn-outline btn-lg rounded-full"
          >
            {h.readyBtn}
          </a>
        </div>
      </section>
    </>
  )
}
