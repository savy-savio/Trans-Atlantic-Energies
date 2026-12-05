import { Hero } from '@/components/home/Hero'
import { AboutIntro } from '@/components/home/AboutIntro'
import { ServicesOverview } from '@/components/home/ServicesOverview'
import { MissionVision } from '@/components/home/MissionVision'
import { WhyTransAtlantic } from '@/components/home/WhyTransAtlantic'
import { GreenEnergyBand } from '@/components/home/GreenEnergyBand'
import { WhoWeServe } from '@/components/home/WhoWeServe'
import { CtaBand } from '@/components/home/CtaBand'
import { ContactSection } from '@/components/home/ContactSection'

export default function Home() {
  return (
    <>
      <Hero />
      <AboutIntro />
      <ServicesOverview />
      <MissionVision />
      <WhyTransAtlantic />
      <GreenEnergyBand />
      <WhoWeServe />
      <CtaBand />
      <ContactSection />
    </>
  )
}
