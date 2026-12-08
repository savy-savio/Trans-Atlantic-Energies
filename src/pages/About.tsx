import { BadgeCheck, Clock, Compass, Handshake, HardHat, Leaf, Lightbulb, ShieldCheck, Target, type LucideIcon } from 'lucide-react'
import { PageHero } from '@/components/ui/PageHero'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Reveal, Stagger, StaggerItem } from '@/components/ui/Reveal'
// import { PlaceholderChip } from '@/components/ui/Placeholder'
// import { Button } from '@/components/ui/Button'
import { mission, story, values, vision } from '@/data/content'
import logoMark from '@/assets/brand/logo-mark.png'
import { Seo } from '@/components/layout/Seo'

const valueIcons: Record<string, LucideIcon> = {
  Integrity: ShieldCheck,
  Quality: BadgeCheck,
  Reliability: Clock,
  Safety: HardHat,
  Innovation: Lightbulb,
  Sustainability: Leaf,
  Partnership: Handshake,
}

const approach = [
  { title: 'Own the brand', text: 'Shensol Oil is owned and directed by Trans-Atlantic Energies.' },
  { title: 'Partner to produce', text: 'Products are made through manufacturing partnerships.' },
  { title: 'Manage quality', text: 'Quality management is built into the way the business runs.' },
  { title: 'Serve every buyer', text: 'We serve quality oil products ranging from 1 litre to any quantity you order' },
]

export default function About() {
  return (
    <>
      <Seo title="About Us | Trans-Atlantic Energies" description="Learn about Trans-Atlantic Energies, our mission, vision and values, and how we own and manage the Shensol Oil brand through manufacturing partnerships." />
      <PageHero
        title="About Trans-Atlantic Energies"
        script="Who we are"
        intro="An integrated energy company built to fuel homes, industries and ambitions."
        crumbs={[{ label: 'About us' }]}
      />

      <Section labelledBy="bg-title">
        <div className="grid items-start gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading id="bg-title" title="Our story" />
            <Reveal delay={0.05} className="mt-6 space-y-5 text-lg leading-relaxed text-brand-ink/75">
              {story.map((p) => <p key={p}>{p}</p>)}
              {/* <ContentNote>
                Company history, founding story and milestones have not been supplied yet. This space is reserved for them.
                <PlaceholderChip />
              </ContentNote> */}
            </Reveal>
          </div>
          <Reveal kind="right" className="lg:col-span-5">
            <div className="rounded-[2rem] bg-brand-mist p-10">
              <img src={logoMark} alt="Trans-Atlantic Energies logo" width={720} height={570} className="mx-auto h-auto w-4/5" loading="lazy" />
            </div>
          </Reveal>
        </div>
      </Section>

      <Section tone="deep" labelledBy="vm-title">
        <SectionHeading id="vm-title" dark title="Vision and mission" />
        <Stagger className="mt-10 grid gap-6 md:grid-cols-2">
          {[
            { Icon: Compass, h: 'Vision', t: vision },
            { Icon: Target, h: 'Mission', t: mission },
          ].map(({ Icon, h, t }) => (
            <StaggerItem key={h}>
              <div className="h-full rounded-3xl border border-white/15 bg-white/[0.04] p-8 sm:p-10">
                <Icon className="h-9 w-9 text-brand-red" aria-hidden="true" />
                <h3 className="mt-5 text-2xl font-bold">{h}</h3>
                <p className="mt-3 text-lg leading-relaxed text-white/75">{t}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <Section labelledBy="values-title">
        <SectionHeading
          id="values-title"
          script="What guides us"
          title="Core values"
          intro="The principles behind every product we supply and every relationship we build."
        />
        <Stagger className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-12">
          {values.map((v, i) => {
            const Icon = valueIcons[v.title] ?? ShieldCheck
            return (
              <StaggerItem key={v.title} className={i < 4 ? 'lg:col-span-3' : 'lg:col-span-4'}>
                <article className="group relative h-full overflow-hidden rounded-3xl border border-brand-blue/10 bg-white p-8 shadow-card transition-all duration-500 hover:-translate-y-1.5 hover:border-brand-blue/20 hover:shadow-lift sm:p-10">
                  {/* accent bar that sweeps across on hover */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-brand-blue to-brand-red transition-transform duration-500 group-hover:scale-x-100"
                  />
                  {/* large faded number */}
                  <span
                    aria-hidden="true"
                    className="absolute right-7 top-5 font-display text-7xl font-semibold leading-none text-brand-navy/[0.06] transition-colors duration-500 group-hover:text-brand-red/15"
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  <span className="relative grid h-14 w-14 place-items-center rounded-2xl bg-brand-sky text-brand-blue transition-colors duration-500 group-hover:bg-brand-blue group-hover:text-white">
                    <Icon className="h-7 w-7" strokeWidth={1.75} aria-hidden="true" />
                  </span>

                  <h3 className="relative mt-7 text-2xl font-bold text-brand-navy">{v.title}</h3>
                  <span aria-hidden="true" className="mt-4 block h-0.5 w-10 bg-brand-red transition-all duration-500 group-hover:w-16" />
                  <p className="relative mt-4 leading-relaxed text-brand-ink/70">{v.text}</p>
                </article>
              </StaggerItem>
            )
          })}
        </Stagger>
      </Section>

      <Section tone="mist" labelledBy="approach-title">
        <SectionHeading id="approach-title" title="How we run Shensol Oil" intro="A simple model for our signature lubricant brand: own the brand, partner to produce, manage quality, supply every kind of buyer." />
        <Stagger className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2">
          {approach.map((a) => (
            <StaggerItem key={a.title}>
              <div className="border-l-4 border-brand-red pl-5">
                <h3 className="text-xl font-bold text-brand-navy">{a.title}</h3>
                <p className="mt-1.5 text-brand-ink/70">{a.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* <Section labelledBy="lead-title">
        <SectionHeading id="lead-title" title="Leadership" intro="Profiles will appear here once leadership information is supplied." />
        <Stagger className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <StaggerItem key={n}>
              <div className="rounded-3xl border border-dashed border-brand-grey/50 p-8 text-center">
                <span className="mx-auto grid h-24 w-24 place-items-center rounded-full bg-brand-mist text-brand-grey">
                  <UserRound className="h-10 w-10" aria-hidden="true" />
                </span>
                <p className="mt-5 text-lg font-bold text-brand-navy">Name to be supplied</p>
                <p className="text-brand-grey">Job title to be supplied <PlaceholderChip /></p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
        <Reveal className="mt-12"><Button to="/contact">Contact the team</Button></Reveal>
      </Section> */}
    </>
  )
}