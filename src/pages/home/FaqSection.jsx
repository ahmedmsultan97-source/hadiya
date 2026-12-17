import { useUi } from '../../context/useUi'
import { useShop } from '../../context/useShop'
import Reveal from '../../components/Reveal'
import { faqFor, SECTION_TITLES } from './content'

export default function FaqSection() {
  const { lang } = useUi()
  const { settings } = useShop()
  return (
    <>
      <Reveal>
<section className="bg-beige-dark/50 px-4 py-14">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-center text-3xl font-extrabold">{SECTION_TITLES[lang].faq}</h2>
          <div className="mt-10 space-y-3">
            {faqFor(settings?.freeThreshold ?? 1000)[lang].map((item) => (
              <div key={item.q} className="collapse collapse-arrow bg-base-100 shadow-md">
                <input aria-label="checkbox" name="checkbox" type="checkbox" />
                <div className="collapse-title font-extrabold">{item.q}</div>
                <div className="collapse-content leading-relaxed text-muted">
                  <p>{item.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      </Reveal>
    </>
  )
}
