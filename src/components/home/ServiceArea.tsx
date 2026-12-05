import { MapPin } from 'lucide-react'
import { ContentNote } from '@/components/ui/Placeholder'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function ServiceArea() {
  return (
    <Section labelledBy="area-title">
      <SectionHeading id="area-title" center title="Our service area" intro="Where Shensol Oil is supplied. Locations will be listed here once supplied by the company." />
      <div className="mx-auto mt-12 grid max-w-5xl items-center gap-8 md:grid-cols-12">
        <Reveal kind="left" className="md:col-span-5">
          <div className="relative mx-auto aspect-[1/0.95] w-full max-w-[340px]">
            <span className="hex absolute inset-0 bg-brand-red" />
            <span className="hex absolute inset-[5px] bg-brand-navy-deep" />
            <div className="absolute inset-0 flex flex-col items-center justify-center px-[18%] text-center text-white">
              <h3 className="text-2xl font-semibold">Locations</h3>
              <ul className="mt-3 w-full space-y-2">
                {[1, 2, 3, 4].map((n) => (
                  <li key={n} className={n === 1 ? 'rounded bg-brand-red px-3 py-1.5 text-sm font-semibold' : 'rounded bg-white/10 px-3 py-1.5 text-sm text-white/80'}>
                    Location {n}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
        <Reveal kind="right" className="md:col-span-7">
          <div className="relative grid aspect-[16/10] place-items-center overflow-hidden rounded-3xl bg-brand-card bg-[linear-gradient(rgba(10,42,102,.07)_1px,transparent_1px),linear-gradient(90deg,rgba(10,42,102,.07)_1px,transparent_1px)] bg-[length:36px_36px] shadow-card">
            <div className="text-center text-brand-navy">
              <MapPin className="mx-auto h-12 w-12 text-brand-red" aria-hidden="true" />
              <p className="mt-2 font-display text-2xl font-semibold uppercase">Map to be added</p>
              {/* <PlaceholderChip /> */}
            </div>
          </div>
        </Reveal>
      </div>
      <ContentNote className="mx-auto mt-8 max-w-5xl">Supply locations and coverage have not been supplied yet.</ContentNote>
    </Section>
  )
}
