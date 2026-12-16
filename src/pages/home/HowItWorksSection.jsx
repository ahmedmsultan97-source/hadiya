import { useUi } from '../../context/useUi'
import { useShop } from '../../context/useShop'
import { useCart } from '../../context/useCart'
import DealOfDay from '../../components/DealOfDay'
import Reveal from '../../components/Reveal'
import { stepNums } from './content'

export default function HowItWorksSection() {
  const { t, lang } = useUi()
  const { catalog: products, settings } = useShop()
  const { addToCart: onAddToCart } = useCart()
  const h = t.home
  return (
    <>
<Reveal><DealOfDay products={products} onAddToCart={onAddToCart} t={t} lang={lang} discountPct={settings?.dealDiscount ?? 25} /></Reveal>
      <Reveal><section id="builder" className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-center text-3xl font-extrabold">{h.how}</h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {h.steps.map((step, i) => (
            <div key={step.title} className="card bg-base-100 p-6 text-center shadow-md">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-rose text-xl font-black text-white">
                {lang === 'ar' ? stepNums[i] : i + 1}
              </div>
              <h3 className="mt-4 text-xl font-bold">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      </Reveal>
    </>
  )
}
