import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { products } from '@/data/products'
import { cn } from '@/lib/cn'

const offsets = [-2, -1, 0, 1, 2]

export function ProductCarousel() {
  const n = products.length
  const [index, setIndex] = useState(3)
  const go = (d: number) => setIndex((v) => (v + d + n) % n)

  return (
    <Section labelledBy="products-title" className="pt-28 lg:pt-36">
      <SectionHeading
        id="products-title"
        center
        title="Our products"
        intro="Shensol Oil Premium Synthetic Engine Oil in retail, commercial and bulk packs."
      />

      <ul className="mt-14 flex items-center justify-center gap-4 lg:gap-6" aria-live="polite">
        {offsets.map((o) => {
          const p = products[(index + o + n) % n]
          const center = o === 0
          const edge = Math.abs(o) === 2
          return (
            <motion.li
              key={p.slug}
              layout
              transition={{ type: 'spring', stiffness: 260, damping: 30 }}
              animate={{ scale: center ? 1.06 : 0.94, opacity: edge ? 0.55 : 1 }}
              className={cn(
                'w-full max-w-[320px] shrink-0 md:w-[30%] lg:w-[21%]',
                !center && 'hidden md:block',
                edge && 'md:hidden lg:block',
              )}
            >
              <Link
                to={`/products/${p.slug}`}
                tabIndex={center ? 0 : -1}
                className={cn(
                  'group relative block rounded-3xl p-4 transition-shadow duration-500 focus-ring',
                  center ? 'bg-white shadow-lift ring-1 ring-brand-navy/10' : 'bg-brand-card',
                )}
              >
                <span className="absolute left-6 top-6 z-10 rounded-full bg-brand-red px-3 py-1 text-xs font-bold text-white">{p.size.split(' (')[0]}</span>
                <div className="grid aspect-square place-items-center rounded-2xl bg-white p-4">
                  <img src={p.image} alt={p.alt} loading="lazy" className="max-h-full max-w-full object-contain drop-shadow-[0_16px_14px_rgba(10,42,102,.25)] transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="px-1 pb-1 pt-4">
                  <p className="text-xs font-semibold text-brand-grey">{p.category}</p>
                  <h3 className="mt-1 line-clamp-2 min-h-[2.4em] text-xl font-semibold leading-tight text-brand-navy">{p.name}</h3>
                </div>
              </Link>
            </motion.li>
          )
        })}
      </ul>

      <div className="mt-10 flex items-center justify-center gap-5">
        <button type="button" onClick={() => go(-1)} aria-label="Previous product" className="grid h-10 w-10 place-items-center rounded-full border-2 border-brand-red text-brand-red transition-colors hover:bg-brand-red hover:text-white focus-ring">
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>
        <Button to="/products" arrow={false}>View all products</Button>
        <button type="button" onClick={() => go(1)} aria-label="Next product" className="grid h-10 w-10 place-items-center rounded-full border-2 border-brand-red text-brand-red transition-colors hover:bg-brand-red hover:text-white focus-ring">
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </Section>
  )
}
