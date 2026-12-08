import { Check, ClipboardCheck, FileText, Fuel, Gauge, HardHat, Leaf, PackageCheck, ShieldCheck, Truck, Wrench } from 'lucide-react'
import { PageHero } from '@/components/ui/PageHero'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal, Stagger, StaggerItem } from '@/components/ui/Reveal'
import { Button } from '@/components/ui/Button'
import { journey, mantra, packBenefits } from '@/data/content'
import { rangeImage } from '@/data/products'
import { Seo } from '@/components/layout/Seo'

const icons = [ShieldCheck, Fuel, Gauge]
const journeyIcons = [PackageCheck, Wrench, ClipboardCheck, Truck, Leaf]

const pillars = [
  { Icon: ClipboardCheck, t: 'Quality management', n: 'Quality is managed as part of the Shensol Oil business, from specification through manufacturing partnerships to the finished pack.' },
  { Icon: Fuel, t: 'Pure, on time, in full', n: 'Strict quality-control practices and an efficient logistics network ensure every litre of fuel reaches you pure, on time and in full.' },
  { Icon: Wrench, t: 'Equipment to standard', n: 'We source petroleum equipment that meets industry standards, helping you build, upgrade and maintain safe and compliant facilities.' },
]

const safety = [
  { Icon: HardHat, t: 'People first', n: 'The wellbeing of our people, clients and environment guides every operation we run.' },
  { Icon: ShieldCheck, t: 'Regulatory compliance', n: 'A strong commitment to safety and regulatory compliance in the way we supply, store and handle energy products.' },
  { Icon: Leaf, t: 'Environmental stewardship', n: 'Responsible practices and investment in cleaner energy, protecting the environment for future generations.' },
]

const promises = [
  'Products sourced, produced and handled to the highest standards',
  'Quality checks applied to the finished product before it reaches you',
  'Consistent supply you can plan around',
  'Technical guidance from a team that knows the industry',
]

export default function Quality() {
  return (
    <>
      <Seo title="Quality and Safety | Trans-Atlantic Energies" description="How Trans-Atlantic Energies protects quality and safety when sourcing, supplying and delivering energy products, including Shensol Oil engine oil." />
      <PageHero
        title="Quality and safety"
        script="Built on trust"
        intro="We do not cut corners. Quality and safety shape how Trans-Atlantic Energies sources, supplies and delivers energy."
        crumbs={[{ label: 'Quality & safety' }]}
      />

      <Section labelledBy="commit-title">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading id="commit-title" script="Our commitment" title="Uncompromising quality" />
            <Reveal className="mt-6 space-y-5 text-lg leading-relaxed text-brand-ink/75">
              <p>
                Too many businesses struggle with inconsistent supply and substandard products. Trans-Atlantic Energies was built to change
                that, combining technical expertise, strong supply networks and an uncompromising commitment to quality and trust.
              </p>
              <p>
                We own the Shensol Oil brand and manage the quality of its products, from specification through manufacturing partnerships
                to the finished pack that reaches the customer. Across fuel, equipment and power, the promise is the same: the right energy,
                delivered right, every time.
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <ul className="mt-6 space-y-3">
                {promises.map((p) => (
                  <li key={p} className="flex gap-3">
                    <Check className="mt-1 h-5 w-5 shrink-0 text-brand-red" aria-hidden="true" />
                    <span className="font-medium text-brand-navy">{p}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <Reveal kind="right" className="lg:col-span-5">
            <div className="grid place-items-center rounded-[2rem] bg-[radial-gradient(70%_70%_at_40%_45%,#ffffff,#DDE9FB)] p-8 shadow-lift">
              <img
                src={rangeImage}
                alt="Shensol Oil Premium Synthetic Engine Oil 1 litre bottle and 20 litre pail"
                width={655}
                height={553}
                loading="lazy"
                className="h-auto w-full max-w-md object-contain drop-shadow-[0_22px_20px_rgba(10,42,102,.3)]"
              />
            </div>
          </Reveal>
        </div>
      </Section>

      <Section tone="mist" labelledBy="pillars-title">
        <SectionHeading id="pillars-title" center title="How we protect quality" intro="Practical standards that apply across everything we supply." />
        <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
          {pillars.map(({ Icon, t, n }) => (
            <StaggerItem key={t}>
              <div className="h-full rounded-3xl border border-brand-navy/10 bg-white p-8 shadow-card">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-sky text-brand-blue">
                  <Icon className="h-7 w-7" aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-xl font-bold text-brand-navy">{t}</h3>
                <p className="mt-2 leading-relaxed text-brand-ink/70">{n}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <Section tone="navy" labelledBy="safety-title">
        <SectionHeading id="safety-title" dark script="Safety first" title="Safety, responsibility and a greener future" intro="Safety is one of our core values, not an afterthought." />
        <Stagger className="mt-10 grid gap-6 md:grid-cols-3">
          {safety.map(({ Icon, t, n }) => (
            <StaggerItem key={t}>
              <div className="h-full rounded-3xl border border-white/15 bg-white/5 p-8">
                <Icon className="h-9 w-9 text-white" aria-hidden="true" />
                <h3 className="mt-5 text-xl font-bold">{t}</h3>
                <p className="mt-2 leading-relaxed text-white/75">{n}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
        <p className="mt-10 text-center font-script text-2xl text-white/90">{mantra}</p>
      </Section>

      <Section labelledBy="journey-title">
        <SectionHeading id="journey-title" center title="Quality at every step" intro="From development to distribution, quality is checked along the whole Shensol Oil journey." />
        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {journey.map((j, i) => {
            const Icon = journeyIcons[i]
            return (
              <li key={j.title} className="rounded-3xl bg-brand-mist p-6">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-brand-navy text-white">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-bold text-brand-navy">{i + 1}. {j.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-brand-ink/70">{j.text}</p>
              </li>
            )
          })}
        </ol>
      </Section>

      <Section tone="mist" labelledBy="benefits-title">
        <SectionHeading id="benefits-title" center title="What Shensol Oil packs promise" />
        <Stagger className="mt-10 grid gap-6 md:grid-cols-3">
          {packBenefits.map((b, i) => {
            const Icon = icons[i]
            return (
              <StaggerItem key={b.title}>
                <div className="h-full rounded-3xl bg-white p-8 shadow-card">
                  <Icon className="h-10 w-10 text-brand-blue" aria-hidden="true" />
                  <h3 className="mt-5 text-2xl font-bold text-brand-navy">{b.title}</h3>
                  <p className="mt-2 text-brand-ink/70">{b.text}</p>
                </div>
              </StaggerItem>
            )
          })}
        </Stagger>
      </Section>

      <Section labelledBy="docs-title">
        <div className="flex flex-wrap items-center justify-between gap-8 rounded-[2rem] bg-brand-sky p-8 sm:p-12">
          <div className="flex max-w-2xl items-start gap-5">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white text-brand-blue">
              <FileText className="h-7 w-7" aria-hidden="true" />
            </span>
            <div>
              <h2 id="docs-title" className="text-2xl font-bold text-brand-navy sm:text-3xl">Need technical information?</h2>
              <p className="mt-2 text-lg leading-relaxed text-brand-ink/70">
                Ask us for product specifications, technical data sheets, safety data sheets or certificates and we will send what applies to your product.
              </p>
            </div>
          </div>
          <Button to="/contact">Request technical information</Button>
        </div>
      </Section>
    </>
  )
}