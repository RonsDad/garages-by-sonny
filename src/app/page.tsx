import Hero from '@/components/home/Hero'
import VideoCarousel from '@/components/home/VideoCarousel'
import GalleryShowcase from '@/components/home/GalleryShowcase'
import ServiceAreas from '@/components/home/ServiceAreas'
import WhyChooseUs from '@/components/home/WhyChooseUs'
import Testimonials from '@/components/home/Testimonials'
import CTASection from '@/components/home/CTASection'

export default function Home() {
  return (
    <>
      <Hero />
      <VideoCarousel />
      <GalleryShowcase />
      <ServiceAreas />
      <WhyChooseUs />
      <Testimonials />
      <CTASection />
    </>
  )
}