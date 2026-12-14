import { whatsappLink } from '../data/contact'
import WhatsAppIcon from './WhatsAppIcon'

// زرار واتساب عائم أسفل الشاشة — العميل يكلم المتجر على طول
export default function WhatsAppButton({ lang }) {
  const text =
    lang === 'ar'
      ? 'أهلًا هديّة 🎁 عاوز أستفسر عن هدية'
      : 'Hello Hadiya 🎁 I have a question about a gift'

  return (
    <a
      href={whatsappLink(text)}
      target="_blank"
      rel="noreferrer"
      aria-label={lang === 'ar' ? 'كلمنا واتساب' : 'Chat on WhatsApp'}
      className="fixed bottom-4 right-4 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-110 sm:bottom-5 sm:right-5 sm:h-14 sm:w-14"
    >
      <WhatsAppIcon className="h-7 w-7 sm:h-8 sm:w-8" />
    </a>
  )
}
