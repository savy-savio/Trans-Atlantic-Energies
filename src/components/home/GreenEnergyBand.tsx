import { Leaf } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import solarHome from '@/assets/company/solar-farm.jpg'
import storage from '@/assets/company/energy-storage.webp'
import leaf from '@/assets/company/leaf-hand.webp'

export function GreenEnergyBand() {
  return (
    <Section labelledBy="green-title">
      <div className="grid items-center gap-12 lg:grid-cols-12">
        <Reveal kind="left" className="lg:col-span-6">
          <div className="grid grid-cols-6 gap-4">
            <img src={solarHome} alt="Home with rooftop solar panels, a heat pump and a wind turbine" width={612} height={408} loading="lazy" className="col-span-6 h-64 w-full rounded-3xl object-cover shadow-card sm:h-72" />
            <img src={storage} alt="Battery energy storage unit beside a solar panel" width={612} height={339} loading="lazy" className="col-span-3 h-40 w-full rounded-3xl object-cover shadow-card sm:h-48" />
            <img src={leaf} alt="Hand holding a leaf with clean energy icons" width={612} height={408} loading="lazy" className="col-span-3 h-40 w-full rounded-3xl object-cover shadow-card sm:h-48" />
          </div>
        </Reveal>
        <div className="lg:col-span-6">
          <SectionHeading
            id="green-title"
            script="Looking ahead"
            title="Cleaner energy today, safer environment tomorrow"
            intro="Green energy is part of how we see the future of the industry: traditional and renewable energy working side by side to deliver power that is reliable, affordable and responsible."
          />
          <Reveal delay={0.1} className="mt-6 flex items-start gap-3 rounded-2xl bg-brand-sky p-5 text-brand-navy">
            <Leaf className="mt-0.5 h-6 w-6 shrink-0 text-brand-blue" aria-hidden="true" />
            <p className="font-semibold">Solar systems, hybrid power, energy efficiency and clean energy for off-grid sites.</p>
          </Reveal>
          <Reveal delay={0.15} className="mt-8"><Button to="/what-we-do#green-energy">Green energy solutions</Button></Reveal>
        </div>
      </div>
    </Section>
  )
}
