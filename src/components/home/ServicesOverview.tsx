import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Stagger, StaggerItem } from '@/components/ui/Reveal'
import { services } from '@/data/content'
import { cn } from '@/lib/cn'

export function ServicesOverview() {
  return (
    <Section tone="mist" labelledBy="services-title">
      <SectionHeading
        id="services-title"
        center
        script="Our portfolio"
        title="Energy products and services"
        intro="A complete portfolio designed to meet the needs of businesses at every scale."
      />
      <Stagger className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-6">
        {services.map((s, i) => (
          <StaggerItem key={s.id} className={cn(i < 3 ? 'lg:col-span-2' : 'lg:col-span-3')}>
            <Link
              to={`/what-we-do#${s.id}`}
              className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-brand-blue/10 bg-white p-8 shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift focus-ring"
            >
              <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-brand-blue to-brand-red transition-transform duration-500 group-hover:scale-x-100" />
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-sky text-brand-blue transition-colors duration-500 group-hover:bg-brand-blue group-hover:text-white">
                <s.icon className="h-7 w-7" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <h3 className="mt-6 text-2xl font-bold text-brand-navy">{s.title}</h3>
              <p className="mt-3 flex-1 leading-relaxed text-brand-ink/70">{s.short}</p>
              <span className="mt-6 inline-flex items-center gap-2 font-semibold text-brand-red">
                Learn more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </Link>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  )
}
