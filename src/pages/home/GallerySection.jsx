import { useUi } from '../../context/useUi'
import ProductImage from '../../components/ProductImage'
import Reveal from '../../components/Reveal'
import { GALLERY, GALLERY_TITLE } from './content'

export default function GallerySection() {
  const { lang } = useUi()
  return (
    <>
<section className="bg-beige-dark/50 px-4 py-14">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-3xl font-extrabold">{GALLERY_TITLE[lang]}</h2>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
            {GALLERY[lang].map((item) => (
              <figure key={item.image} className="group relative overflow-hidden rounded-3xl shadow-md">
                <ProductImage src={item.image} emoji="🎁" alt={item.caption} className="h-56 w-full transition duration-300 group-hover:scale-105 md:h-64" />
                <figcaption className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/60 to-transparent px-4 pb-3 pt-10 font-bold text-white">
                  {item.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <Reveal>
      </Reveal>
    </>
  )
}
