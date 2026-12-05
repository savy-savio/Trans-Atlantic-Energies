import { Button } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { companyIntro } from '@/data/content'
import partnership from '@/assets/company/partnership.webp'

export function AboutIntro() {
  return (
    <Section labelledBy="intro-title" className="pt-24 lg:pt-36">
      <div className="grid items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <SectionHeading id="intro-title" script="Who we are" title="One energy partner, across the whole value chain" />
          <Reveal delay={0.05} className="mt-6 space-y-5 text-lg leading-relaxed text-brand-ink/75">
            {companyIntro.map((p) => <p key={p}>{p}</p>)}
          </Reveal>
          <Reveal delay={0.1} className="mt-8 flex flex-wrap gap-4">
            <Button to="/about">Our story</Button>
            <Button to="/what-we-do" variant="outlineAccent" arrow={false}>What we do</Button>
          </Reveal>
        </div>
        <Reveal kind="right" className="lg:col-span-5">
          <div className="relative">
            <span aria-hidden="true" className="absolute -bottom-4 -left-4 h-full w-full rounded-[2rem] bg-brand-red" />
            <img src={partnership} alt="Two business partners shaking hands over energy project plans" width={612} height={344} loading="lazy" className="relative h-auto w-full rounded-[2rem] object-cover shadow-lift" />
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
