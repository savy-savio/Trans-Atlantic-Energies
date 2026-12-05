import { motion } from 'framer-motion'
import truck from '@/assets/company/tanker-truck.webp'
import { Button } from '@/components/ui/Button'
import { DiagonalDivider } from '@/components/ui/DiagonalDivider'
import { HexPattern } from '@/components/ui/HexPattern'
import { drawStart, drawEnd } from '@/lib/draw'

const ease = [0.22, 1, 0.36, 1] as const
const lines = ['Powering progress,', 'across borders', 'and beyond.']

export function Hero() {
  return (
    <section className="relative z-10 overflow-x-clip bg-brand-navy-deep pb-32 pt-24 text-white lg:pb-44 lg:pt-28" aria-labelledby="hero-title">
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
            Trans-Atlantic Energies
          </motion.p>

          <h1 id="hero-title" className="mt-1 text-5xl font-bold leading-[0.97] sm:text-6xl xl:text-[4.6rem]">
            {lines.map((l, i) => (
              <span key={l} className="block overflow-hidden pb-1">
                <motion.span className="block" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 0.95, ease, delay: 0.15 + i * 0.14 }}>
                  {l}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.div
            className="ribbon mt-5 inline-block bg-brand-blue py-2 pl-5 pr-10 font-display text-xl font-semibold uppercase tracking-wide sm:text-2xl"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.6 }}
          >
            An integrated energy company
          </motion.div>

          <motion.p
            className="mt-6 max-w-lg text-base leading-relaxed text-white/80"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.75 }}
          >
            Built to fuel homes, industries and ambitions. We supply petroleum products and equipment, power generation and green energy solutions, with the quality and consistency our clients can plan around.
          </motion.p>

          <motion.div
            className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-5"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.9 }}
          >
            <Button to="/what-we-do" size="lg" arrow={false}>What we do</Button>
            <Button to="/contact" size="lg" variant="outlineLight" arrow={false}>Contact us</Button>
          </motion.div>
        </div>

        <div className="relative mx-auto aspect-[16/10] w-full max-w-[660px] lg:col-span-6 lg:mb-[-2rem] lg:max-w-none">
          <svg viewBox="0 0 400 320" className="absolute inset-0 h-full w-full" aria-hidden="true" fill="none" preserveAspectRatio="xMidYMid meet">
            <motion.path d="M20 235 200 40l180 195" stroke="#0A5FD8" strokeWidth="34" initial={drawStart} animate={drawEnd} transition={{ duration: 1.3, ease, delay: 0.1 }} />
            <motion.path d="M20 295 200 100l180 195" stroke="#E31F29" strokeWidth="34" initial={drawStart} animate={drawEnd} transition={{ duration: 1.3, ease, delay: 0.35 }} />
          </svg>
          <motion.div aria-hidden="true" className="absolute inset-x-[4%] bottom-[6%] h-[7%] rounded-[50%] bg-black/40 blur-xl" initial={{ opacity: 0, scaleX: 0.6 }} animate={{ opacity: 1, scaleX: 1 }} transition={{ duration: 1, delay: 0.5 }} />
          <motion.img
            src={truck}
            alt="Trans-Atlantic Energies fuel tanker truck"
            width={1774}
            height={887}
            className="absolute inset-x-0 bottom-[4%] h-auto w-full rounded-2xl drop-shadow-[0_26px_26px_rgba(0,0,0,.45)] lg:w-[108%] lg:max-w-none"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.1, ease, delay: 0.5 }}
          />
        </div>
      </div>
      <DiagonalDivider className="z-0" />
    </section>
  )
}
