import { motion } from 'framer-motion'
import img4l from '@/assets/products/4l.webp'
import img20l from '@/assets/products/20l.webp'
import img25l from '@/assets/products/25l-black.webp'
import img1l from '@/assets/products/1l-blue.webp'
import { Button } from '@/components/ui/Button'
import { DiagonalDivider } from '@/components/ui/DiagonalDivider'
import { HexPattern } from '@/components/ui/HexPattern'
import { drawStart, drawEnd } from '@/lib/draw'

const ease = [0.22, 1, 0.36, 1] as const

const stack = [
  { src: img4l, alt: 'Shensol Oil 4 litre blue jerrycan', pos: 'left-0 bottom-[14%] w-[31%] z-10', delay: 0.7, float: 6.5 },
  { src: img25l, alt: 'Shensol Oil 25 litre black jerrycan', pos: 'right-0 bottom-[11%] w-[31%] z-10', delay: 0.85, float: 7.5 },
  { src: img20l, alt: 'Shensol Oil 20 litre pail', pos: 'left-[29%] bottom-[7%] w-[42%] z-20', delay: 0.55, float: 8 },
  { src: img1l, alt: 'Shensol Oil 1 litre bottle', pos: 'left-[19%] bottom-[2%] w-[16%] z-30', delay: 1, float: 5.5 },
]

const lines = ['Protection that', 'goes the distance.']

export function ShensolShowcase() {
  return (
    <section className="relative z-10 overflow-x-clip bg-brand-navy-deep pb-32 pt-20 text-white lg:pb-44 lg:pt-24" aria-labelledby="shensol-title">
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(55%_70%_at_78%_40%,rgba(10,95,216,.55),transparent_70%),radial-gradient(45%_55%_at_5%_100%,rgba(227,31,41,.2),transparent_70%)]" />
      <HexPattern />

      <div className="container-x relative grid items-center gap-10 lg:grid-cols-12 lg:gap-4">
        <div className="lg:col-span-6">
          <motion.p
            aria-hidden="true"
            className="font-script text-3xl text-brand-red sm:text-4xl"
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease }}
          >
            Shensol Oil
          </motion.p>

          <h2 id="shensol-title" className="mt-1 text-5xl font-bold leading-[0.95] sm:text-6xl xl:text-7xl">
            {lines.map((l, i) => (
              <span key={l} className="block overflow-hidden pb-1">
                <motion.span className="block" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.95, ease, delay: 0.15 + i * 0.14 }}>
                  {l}
                </motion.span>
              </span>
            ))}
          </h2>

          <motion.div
            className="ribbon mt-5 inline-block bg-brand-blue py-2 pl-5 pr-10 font-display text-2xl font-semibold uppercase tracking-wide sm:text-3xl"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.6 }}
          >
            Premium synthetic engine oil.
          </motion.div>

          <motion.p
            className="mt-6 max-w-lg text-base leading-relaxed text-white/80"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.75 }}
          >
            Our signature Lubricant brand, packed in sizes from 1 litre bottles to over 1000 litre drum. We also have the capacity to handle any bulk quantity you order
          </motion.p>

          <motion.div
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-5"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.9 }}
          >
            <Button to="/products" size="lg" arrow={false}>Explore products</Button>
          </motion.div>
        </div>

        {/* Product stage: overflows the slanted edge like the van in the reference */}
        <div className="relative mx-auto aspect-[5/4] w-full max-w-[660px] lg:col-span-6 lg:mb-[-2rem] lg:-translate-y-8 lg:max-w-none">
          <svg viewBox="0 0 400 320" className="absolute inset-0 h-full w-full" aria-hidden="true" fill="none">
            <motion.path d="M20 235 200 40l180 195" stroke="#0A5FD8" strokeWidth="34" initial={drawStart} animate={drawEnd}  transition={{ duration: 1.3, ease, delay: 0.1 }} />
            <motion.path d="M20 295 200 100l180 195" stroke="#E31F29" strokeWidth="34" initial={drawStart} animate={drawEnd} transition={{ duration: 1.3, ease, delay: 0.35 }} />
          </svg>
          <motion.div aria-hidden="true" className="absolute inset-x-[4%] bottom-[2%] h-[9%] rounded-[50%] bg-black/40 blur-xl" initial={{ opacity: 0, scaleX: 0.6 }} animate={{ opacity: 1, scaleX: 1 }} transition={{ duration: 1, delay: 0.5 }} />
          {stack.map((s) => (
            <motion.div key={s.alt} className={`absolute ${s.pos}`} initial={{ opacity: 0, y: 90 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease, delay: s.delay }}>
              <motion.img
                src={s.src}
                alt={s.alt}
                className="h-auto w-full drop-shadow-[0_26px_26px_rgba(0,0,0,.45)]"
                animate={{ y: [0, -9, 0] }}
                transition={{ duration: s.float, repeat: Infinity, ease: 'easeInOut', delay: s.delay + 1 }}
              />
            </motion.div>
          ))}
        </div>
      </div>
      <DiagonalDivider className="z-0" fill="#FFFFFF" />
    </section>
  )
}