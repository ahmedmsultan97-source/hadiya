import { useUi } from '../../context/useUi'
import Reveal from '../../components/Reveal'
import { TESTIMONIALS, SECTION_TITLES } from './content'

export default function TestimonialsSection() {
  const { lang } = useUi()
  return (
    <>
      <Reveal>
<section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-center text-3xl font-extrabold">{SECTION_TITLES[lang].testimonials}</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS[lang].map((item) => (
            <figure key={item.name} className="card bg-base-100 p-6 shadow-md">
              <p className="text-lg">{'⭐'.repeat(item.stars)}{'☆'.repeat(5 - item.stars)}</p>
              <blockquote className="mt-3 flex-1 leading-relaxed text-muted">“{item.text}”</blockquote>
              <figcaption className="mt-4 border-t border-beige-dark pt-3">
                <span className="font-extrabold">{item.name}</span>
                <span className="ms-2 text-sm font-semibold text-rose-dark">{item.occasion}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      </Reveal>
    </>
  )
}
