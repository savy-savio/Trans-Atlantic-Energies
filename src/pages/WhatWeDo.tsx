import { Check } from 'lucide-react'
import { PageHero } from '@/components/ui/PageHero'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal } from '@/components/ui/Reveal'
import { Button } from '@/components/ui/Button'
import { ShensolShowcase } from '@/components/whatwedo/ShensolShowcase'
import { ProductCarousel } from '@/components/whatwedo/ProductCarousel'
import { WhyChoose } from '@/components/whatwedo/WhyChoose'
import { HowItWorks } from '@/components/whatwedo/HowItWorks'
import { QualityHighlights } from '@/components/whatwedo/QualityHighlights'
import { operations, services } from '@/data/content'
import { cn } from '@/lib/cn'
import fuelTransport from '@/assets/company/tanker-truck.webp'
import storage from '@/assets/company/energy-storage.webp'
import solarHome from '@/assets/company/solar-home.webp'
import leaf from '@/assets/company/leaf-hand.webp'
import equipment from '@/assets/company/petroleum-equipment.jpg'
import { Seo } from '@/components/layout/Seo'

/** Imagery per service. Shensol has none here: Shensol has its own showcase below. */
const serviceImages: Record<
  string,
  { src: string; alt: string; w: number; h: number; tall?: boolean; wide?: boolean }[]
> = {
  /* tall: crops the wide tanker photo to a taller frame (16:9) so it is not a thin strip on desktop and mobile */
  /* wide: gives the image a wider column on desktop (7 of 12 columns instead of 5) */
    petroleum: [{ src: fuelTransport, alt: 'Trans-Atlantic Energies tanker truck carrying petroleum products', w: 2052, h: 766, wide: true }],
  equipment: [{ src: equipment, alt: 'Petroleum equipment: fuel dispensing pump, storage tanks, pipes and valves', w: 800, h: 560 }],
  generation: [{ src: storage, alt: 'Battery energy storage unit beside a solar panel', w: 612, h: 339 }],
  'green-energy': [
    { src: solarHome, alt: 'Home with rooftop solar panels, a heat pump and a wind turbine', w: 612, h: 408 },
    { src: leaf, alt: 'Hand holding a leaf with clean energy icons', w: 612, h: 408 },
  ],
}

const mainServices = services.filter((s) => s.id !== 'shensol')
const shensol = services.find((s) => s.id === 'shensol')!

export default function WhatWeDo() {
  return (
    <>
      <Seo title="What We Do | Trans-Atlantic Energies" description="Petroleum products, petroleum equipment, power generation, green energy solutions and Shensol Oil lubricants from Trans-Atlantic Energies in Nigeria." />
      <PageHero
        title="What we do"
        script="Our business"
        intro="A complete portfolio of energy products and services, designed to meet the needs of businesses at every scale."
        crumbs={[{ label: 'What we do' }]}
      />

      {mainServices.map((s, i) => {
        const images = serviceImages[s.id] ?? []
        const flip = i % 2 === 1
        const wide = images.some((img) => img.wide)
        return (
          <Section key={s.id} id={s.id} tone={flip ? 'mist' : 'white'} labelledBy={`${s.id}-title`} className="scroll-mt-24">
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div
                className={cn(
                  images.length ? (wide ? 'lg:col-span-5' : 'lg:col-span-7') : 'lg:col-span-8',
                  flip && images.length > 0 && 'lg:order-2',
                )}
              >
                <Reveal>
                  <span className="grid h-16 w-16 place-items-center rounded-2xl bg-brand-sky text-brand-blue">
                    <s.icon className="h-8 w-8" aria-hidden="true" />
                  </span>
                  <p className="mt-5 font-script text-2xl text-brand-red" aria-hidden="true">{String(i + 1).padStart(2, '0')}</p>
                  <h2 id={`${s.id}-title`} className="text-balance text-3xl font-bold leading-[1.05] text-brand-navy sm:text-4xl lg:text-5xl">{s.title}</h2>
                  <p className="mt-4 text-xl font-semibold leading-snug text-brand-navy/80">{s.lead}</p>
                  <p className="mt-3 text-lg leading-relaxed text-brand-ink/70">{s.body}</p>
                </Reveal>

                {s.items && (
                  <Reveal delay={0.05} className="mt-6">
                    {s.listTitle && <h3 className="text-sm font-bold uppercase tracking-widest text-brand-red">{s.listTitle}</h3>}
                    <ul className="mt-3 space-y-3">
                      {s.items.map((it) => (
                        <li key={it.label} className="flex gap-3">
                          <Check className="mt-1 h-5 w-5 shrink-0 text-brand-red" aria-hidden="true" />
                          <span className="leading-relaxed text-brand-ink/80">
                            <strong className="font-semibold text-brand-navy">{it.label}</strong>
                            {it.text && <>: {it.text}</>}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                )}
                {s.closing && <Reveal delay={0.1}><p className="mt-6 text-lg leading-relaxed text-brand-ink/70">{s.closing}</p></Reveal>}
              </div>

              {images.length > 0 && (
                <Reveal kind={flip ? 'left' : 'right'} className={cn(wide ? 'lg:col-span-7' : 'lg:col-span-5', flip && 'lg:order-1')}>
                  <div className="space-y-4">
                    {images.map((img) => (
                      <img key={img.src} src={img.src} alt={img.alt} width={img.w} height={img.h} loading="lazy" className={cn('w-full rounded-[2rem] object-cover shadow-lift', img.tall ? 'aspect-[2/1] lg:aspect-[16/9]' : 'h-auto')} />
                    ))}
                  </div>
                </Reveal>
              )}
            </div>
          </Section>
        )
      })}

      {/* Shensol Oil: everything about the oil lives here */}
      <div id="shensol" className="scroll-mt-20">
        <ShensolShowcase />
        <Section labelledBy="shensol-intro" className="pb-4 pt-0 lg:pb-4 lg:pt-4">
          <SectionHeading
            id="shensol-intro"
            center
            script="Our signature brand"
            title="Shensol Oil lubricants"
            intro={`${shensol.lead} ${shensol.body}`}
          />
          <div className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-2">
            {shensol.items?.map((it) => (
              <Reveal key={it.label}>
                <div className="flex h-full gap-3 rounded-2xl bg-brand-mist p-5">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-brand-red" aria-hidden="true" />
                  <span className="font-semibold text-brand-navy">{it.label}</span>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-2xl text-center text-lg leading-relaxed text-brand-ink/70">{shensol.closing}</p>
        </Section>
        <ProductCarousel />
        <WhyChoose />

        <Section labelledBy="ops-title">
          <SectionHeading id="ops-title" title="Behind the Shensol Oil brand" intro="Six core operations of Trans-Atlantic Energies that bring Shensol Oil to market." />
          <div className="mt-14 space-y-8">
            {operations.map((o, i) => (
              <Reveal key={o.id} kind={i % 2 ? 'right' : 'left'}>
                <article className={cn('grid items-center gap-8 rounded-[2rem] p-8 sm:p-10 lg:grid-cols-12', i % 2 ? 'bg-brand-navy text-white' : 'bg-brand-mist')}>
                  <div className="lg:col-span-4">
                    <span className={cn('grid h-16 w-16 place-items-center rounded-2xl', i % 2 ? 'bg-white/10 text-white' : 'bg-white text-brand-blue shadow-card')}>
                      <o.icon className="h-8 w-8" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 text-2xl font-bold sm:text-3xl">{o.title}</h3>
                  </div>
                  <div className="lg:col-span-8">
                    <p className={cn('text-xl font-semibold leading-snug', i % 2 ? 'text-white' : 'text-brand-navy')}>{o.summary}</p>
                    <p className={cn('mt-4 text-lg leading-relaxed', i % 2 ? 'text-white/75' : 'text-brand-ink/70')}>{o.detail}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Section>

        <HowItWorks />
        <QualityHighlights />
      </div>

      <Section tone="blue" labelledBy="wwd-cta">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <h2 id="wwd-cta" className="max-w-xl text-3xl font-extrabold sm:text-4xl">Tell us what your operation needs.</h2>
          <Button to="/contact" size="lg" variant="white">Contact us</Button>
        </div>
      </Section>
    </>
  )
}