import { ClipboardCheck, FileCheck2, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/Button'
// import { PlaceholderChip } from '@/components/ui/Placeholder'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Stagger, StaggerItem } from '@/components/ui/Reveal'

const items = [
  { Icon: ClipboardCheck, t: 'Quality management', d: 'Quality is managed as part of the Shensol Oil business, from specification to the finished pack.' },
  { Icon: ShieldCheck, t: 'Testing and safety standards', d: 'Safety, regulatory compliance and responsible handling guide every operation.' },
  { Icon: FileCheck2, t: 'Certificates and documents', d: 'Request technical data sheets, safety data sheets and certificates from our team.' },
]

export function QualityHighlights() {
  return (
    <Section tone="mist" labelledBy="quality-title">
      <SectionHeading id="quality-title" center script="Built on trust" title="Quality and safety" intro="How Trans-Atlantic Energies stands behind every pack of Shensol Oil." />
      <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
        {items.map(({ Icon, t, d }) => (
          <StaggerItem key={t}>
            <div className="group h-full rounded-3xl border border-brand-navy/10 bg-white p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-brand-red hover:shadow-lift">
              <span className="hex grid h-20 w-[88px] place-items-center bg-brand-navy-deep text-white transition-colors duration-500 group-hover:bg-brand-red">
                <Icon className="h-8 w-8" aria-hidden="true" />
              </span>
              <h3 className="mt-5 text-2xl font-semibold text-brand-navy">{t}</h3>
              <p className="mt-2 leading-relaxed text-brand-ink/70">{d}</p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
      {/* <p className="mt-6 text-center text-sm text-brand-grey">Documentation to be supplied by the company<PlaceholderChip /></p> */}
      <div className="mt-8 flex justify-center"><Button to="/quality-safety" arrow={false}>Quality and safety</Button></div>
    </Section>
  )
}