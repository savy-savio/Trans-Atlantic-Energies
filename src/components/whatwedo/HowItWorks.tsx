import { motion } from 'framer-motion'
import { ChevronRight, ClipboardCheck, Factory, Globe2, PackageCheck, Truck } from 'lucide-react'
import { cn } from '@/lib/cn'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { journey } from '@/data/content'
import { rangeImage } from '@/data/products'

const icons = [PackageCheck, Factory, ClipboardCheck, Truck, Globe2]

export function HowItWorks() {
  return (
    <Section labelledBy="how-title">
      <img src={rangeImage} alt="" aria-hidden="true" loading="lazy" className="pointer-events-none absolute left-1/2 top-1/2 w-[900px] max-w-none -translate-x-1/2 -translate-y-1/2 opacity-[0.07] grayscale" />
      <div className="relative">
        <SectionHeading
          id="how-title"
          center
          title="How it works"
          intro="From development to distribution, one company directs every step of the Shensol Oil business."
        />
        <ol className="mx-auto mt-14 grid max-w-5xl grid-cols-2 gap-x-4 gap-y-10 md:flex md:items-start md:justify-between md:gap-2">
          {journey.map((j, i) => {
            const Icon = icons[i]
            return (
              <li key={j.title} className={cn('flex flex-col items-center md:flex-row md:items-start', i === journey.length - 1 && 'col-span-2 md:col-span-1')}>
                <motion.div
                  className="flex w-full max-w-[10rem] flex-col items-center text-center md:w-40"
                  initial={{ opacity: 0, scale: 0.8, y: 20 }}
                  whileInView={{ opacity: 1, scale: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.6, delay: i * 0.18, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="group relative h-28 w-32">
                    <span className="hex absolute inset-0 bg-brand-red transition-transform duration-500 group-hover:scale-105" />
                    <span className="hex absolute inset-[4px] grid place-items-center bg-white text-brand-blue">
                      <Icon className="h-10 w-10" aria-hidden="true" />
                    </span>
                    <span className="absolute -left-1 top-2 grid h-7 w-7 place-items-center rounded-full bg-brand-navy font-display text-sm font-semibold text-white">{i + 1}</span>
                  </div>
                  <h3 className="mt-3 text-xl font-semibold text-brand-navy">{j.title}</h3>
                  <p className="mt-1 text-sm leading-snug text-brand-ink/70">{j.text}</p>
                </motion.div>
                {i < journey.length - 1 && (
                  <motion.span
                    aria-hidden="true"
                    className="mt-0 hidden shrink-0 self-start pt-10 text-brand-red md:block"
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.18 }}
                  >
                    <ChevronRight className="h-7 w-7" />
                  </motion.span>
                )}
              </li>
            )
          })}
        </ol>
      </div>
    </Section>
  )
}