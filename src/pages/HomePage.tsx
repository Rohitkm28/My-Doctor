import { FloatingContact } from '../components/home/FloatingContact'
import { LandingFaqAccordion } from '../components/home/LandingFaqAccordion'
import { LandingHero } from '../components/home/LandingHero'
import { LandingSpecialitiesGrid } from '../components/home/LandingSpecialitiesGrid'
import { LandingStatsInNumbers } from '../components/home/LandingStatsInNumbers'
import { LandingTestimonials } from '../components/home/LandingTestimonials'
import { LandingWhySection } from '../components/home/LandingWhySection'
import { MarketingSiteFooter } from '../components/home/MarketingSiteFooter'

export function HomePage() {
  return (
    <>
      <LandingHero />
      <LandingSpecialitiesGrid />
      <LandingWhySection />
      <LandingStatsInNumbers />
      <LandingTestimonials />
      <LandingFaqAccordion />
      <MarketingSiteFooter />
      <FloatingContact />
    </>
  )
}
