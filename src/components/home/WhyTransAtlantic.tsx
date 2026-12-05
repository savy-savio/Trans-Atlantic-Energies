import { Check } from 'lucide-react'
import { HexPattern } from '@/components/ui/HexPattern'
import { Stagger, StaggerItem } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { whyChooseCompany } from '@/data/content'

export function WhyTransAtlantic() {
  return (
    <Section tone="navy" labelledBy="why-ta-title">
      <HexPattern className="opacity-[0.05]" />
      <div className="relative">
        <SectionHeading id="why-ta-title" dark script="Why choose" title="Trans-Atlantic Energies" />
        <Stagger className="mt-12 grid gap-x-10 gap-y-8 md:grid-cols-2 lg:grid-cols-3">
          {whyChooseCompany.map((w) => (
            <StaggerItem key={w.title}>
              <div className="flex gap-4">
                <span className="mt-1 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-brand-red text-white">
                  <Check className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-xl font-bold">{w.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-white/70">{w.text}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </Section>
  )
}
