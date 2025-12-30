import {
  Hero,
  PartnersMarquee,
  AboutSection,
  ServicesSection,
  StatsSection,
  TestimonialsSection,
  CTASection,
} from '@/components/sections'

export default function Home() {
  return (
    <main>
      <Hero />
      <PartnersMarquee />
      <AboutSection />
      <ServicesSection />
      <StatsSection />
      <TestimonialsSection />
      <CTASection />
    </main>
  )
}
