import HeroSection from '@/components/home/HeroSection'
import AboutPreview from '@/components/home/AboutPreview'
import AcademicsPreview from '@/components/home/AcademicsPreview'
import WhyChooseUs from '@/components/home/WhyChooseUs'
import NewsSection from '@/components/home/NewsSection'
import TestimonialsSection from '@/components/home/TestimonialsSection'
import CTASection from '@/components/home/CTASection'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      {/* Spacer for overlapping quick links */}
      <div className="h-16 lg:h-20 bg-white" />
      <AboutPreview />
      <AcademicsPreview />
      <WhyChooseUs />
      <NewsSection />
      <TestimonialsSection />
      <CTASection />
    </>
  )
}
