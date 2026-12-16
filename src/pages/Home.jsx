import HeroSection from './home/HeroSection'
import HowItWorksSection from './home/HowItWorksSection'
import OccasionsSection from './home/OccasionsSection'
import ReadyBoxesSection from './home/ReadyBoxesSection'
import WhySection from './home/WhySection'
import TestimonialsSection from './home/TestimonialsSection'
import GallerySection from './home/GallerySection'
import FaqSection from './home/FaqSection'
import FinalCtaSection from './home/FinalCtaSection'

// الصفحة الرئيسية: تجميع أقسام بس، وكل قسم component لوحده في فولدر home
export default function Home() {
  return (
    <main>
      <HeroSection />
      <HowItWorksSection />
      <OccasionsSection />
      <ReadyBoxesSection />
      <WhySection />
      <TestimonialsSection />
      <GallerySection />
      <FaqSection />
      <FinalCtaSection />
    </main>
  )
}
