import { useUi } from '../../context/useUi'
import { useRouter } from '../../context/useRouter'

export default function FinalCtaSection() {
  const { t } = useUi()
  const { navigate } = useRouter()
  const onStartBuilder = () => navigate('builder')
  const h = t.home
  return (
    <>
<section className="px-4 py-16 text-center">
        <h2 className="mx-auto max-w-xl text-3xl font-black leading-snug md:text-4xl">{h.ctaTitle}</h2>
        <p className="mx-auto mt-3 max-w-lg text-muted">{h.ctaSub}</p>
        <button
          type="button"
          data-no-done
          onClick={onStartBuilder}
          className="btn btn-primary btn-lg mt-7 rounded-full"
        >
          {h.ctaBtn}
        </button>
      </section>
    </>
  )
}
