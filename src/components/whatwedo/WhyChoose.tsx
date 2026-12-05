// import { motion } from 'framer-motion'
import { Fuel, Gauge, PackageCheck, ShieldCheck } from 'lucide-react'
// import img4l from '@/assets/products/4l.webp'
import { HexPattern } from '@/components/ui/HexPattern'
import { Reveal, Stagger, StaggerItem } from '@/components/ui/Reveal'
import { rangeImage } from '@/data/products'

const reasons = [
  { Icon: ShieldCheck, t: 'Superior engine protection', d: 'Reduces friction and wear, resists thermal breakdown, and keeps engines clean' },
  { Icon: Fuel, t: 'Fuel efficiency', d: 'Reduces internal engine friction and help you stretch every litre further at the pump' },
  { Icon: Gauge, t: 'Longer engine life', d: 'Built to keep your engine running cleaner and stronger for thousands of extra kilometres' },
  { Icon: PackageCheck, t: 'A pack for every need', d: 'Available from 1 litre top-up bottles to 200 litre drums for workshops and fleets, and custom orders' },
]

export function WhyChoose() {
  return (
    <section className="relative z-10 bg-brand-navy-deep py-20 text-white lg:py-24" aria-labelledby="why-title">
      <HexPattern className="opacity-[0.05]" />
      <div className="container-x relative grid items-center gap-12 lg:grid-cols-12">
        <Reveal kind="left" className="lg:col-span-6">
          <div className="frame-angle relative bg-brand-red p-[6px]">
            <div className="frame-angle grid aspect-[4/3] place-items-center bg-[radial-gradient(70%_70%_at_40%_45%,#ffffff,#DDE9FB)] p-6 pr-[16%]">
              <img
                src={rangeImage}
                alt="The Shensol Oil range of packs and drums"
                width={655}
                height={553}
                loading="lazy"
                className="max-h-full w-auto object-contain drop-shadow-[0_22px_20px_rgba(10,42,102,.3)]"
              />
            </div>
          </div>
        </Reveal>

        <div className="relative lg:col-span-6 lg:pr-36">
          <Reveal>
            <p className="font-script text-3xl text-brand-red" aria-hidden="true">Why choose</p>
            <h2 id="why-title" className="text-5xl font-bold leading-none sm:text-6xl">Shensol Oil</h2>
            <p className="mt-4 max-w-lg text-white/75">
              A premium synthetic engine oil brand from Trans-Atlantic Energies, designed around protection, efficiency and engine life.
            </p>
          </Reveal>
          <Stagger className="mt-8" gap={0.1}>
            <ul className="divide-y divide-white/15">
              {reasons.map(({ Icon, t, d }) => (
                <StaggerItem key={t} as="li" className="flex items-center gap-4 py-4">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-red text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold tracking-wide">{t}</h3>
                    <p className="text-sm text-white/65">{d}</p>
                  </div>
                </StaggerItem>
              ))}
            </ul>
          </Stagger>

          {/* Standing pack that breaks the frame, in the place of the mascot */}
          {/* <motion.img
            src={img4l}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="pointer-events-none absolute -bottom-24 right-0 hidden w-48 drop-shadow-[0_24px_24px_rgba(0,0,0,.5)] lg:block xl:w-56"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.3 }}
          /> */}
        </div>
      </div>
    </section>
  )
}