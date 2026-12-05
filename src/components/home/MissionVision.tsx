import { Compass, Target } from 'lucide-react'
import { HexPattern } from '@/components/ui/HexPattern'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Stagger, StaggerItem } from '@/components/ui/Reveal'
import { mission, vision } from '@/data/content'

export function MissionVision() {
  return (
    <Section tone="deep" labelledBy="mv-title">
      <HexPattern className="opacity-[0.05]" />
      <div className="relative">
        <SectionHeading id="mv-title" dark script="What drives us" title="Our mission and vision" />
        <Stagger className="mt-10 grid gap-6 md:grid-cols-2">
          {[
            { Icon: Target, h: 'Mission', t: mission },
            { Icon: Compass, h: 'Vision', t: vision },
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
      </div>
    </Section>
  )
}
