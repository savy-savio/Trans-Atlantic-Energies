import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Stagger, StaggerItem } from '@/components/ui/Reveal'
import { whoWeServe } from '@/data/content'

export function WhoWeServe() {
  return (
    <Section labelledBy="serve-title">
      <SectionHeading id="serve-title" center script="Our clients" title="Who we serve" intro="From a single vehicle to an industrial plant, we serve clients at every scale." />
      <Stagger className="mx-auto mt-12 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {whoWeServe.map((w, i) => (
          <StaggerItem key={w}>
            <div className="group relative h-full overflow-hidden rounded-2xl border border-brand-navy/10 bg-white p-6 transition-all duration-500 hover:-translate-y-1 hover:border-brand-red hover:shadow-lift">
              <span className="font-display text-4xl font-semibold text-brand-red/25 transition-colors group-hover:text-brand-red">{String(i + 1).padStart(2, '0')}</span>
              <p className="mt-2 font-semibold leading-snug text-brand-navy">{w}</p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  )
}
