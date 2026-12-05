import type { ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import { DiagonalDivider } from './DiagonalDivider'
import { HexPattern } from './HexPattern'
import { drawStart, drawEnd } from '@/lib/draw'

const ease = [0.22, 1, 0.36, 1] as const

export interface Crumb {
  label: string
  to?: string
}

export function PageHero({
  title,
  script = 'Shensol Oil',
  intro,
  crumbs,
  children,
}: {
  title: string
  script?: string
  intro?: string
  crumbs: Crumb[]
  children?: ReactNode
}) {
  // Changing key on every route change makes the logo animation play again on each visit.
  const { pathname } = useLocation()

  return (
    <header className="relative isolate overflow-hidden bg-brand-navy-deep pb-28 pt-24 text-white lg:pb-36 lg:pt-28">
      <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(60%_90%_at_85%_20%,rgba(10,95,216,.45),transparent_70%),radial-gradient(40%_60%_at_0%_100%,rgba(227,31,41,.18),transparent_70%)]" />
      <HexPattern />

      {/* Logo chevron animation: visible on mobile, tablet and desktop */}
      <svg
        key={pathname}
        viewBox="0 0 400 320"
        className="pointer-events-none absolute -right-8 top-6 h-44 w-[220px] opacity-40 sm:-right-6 sm:h-60 sm:w-[300px] sm:opacity-50 md:-right-12 md:top-4 md:h-[120%] md:max-h-[520px] md:w-auto md:opacity-60 lg:right-6"
        aria-hidden="true"
        fill="none"
      >
        <motion.path d="M30 230 200 50l170 180" stroke="#0A5FD8" strokeWidth="30" initial={drawStart} animate={drawEnd} transition={{ duration: 1.2, ease, delay: 0.2 }} />
<motion.path d="M30 285 200 105l170 180" stroke="#E31F29" strokeWidth="30" initial={drawStart} animate={drawEnd} transition={{ duration: 1.2, ease, delay: 0.45 }} />
      </svg>

      <div className="container-x relative">
        <nav aria-label="Breadcrumb" className="mb-8">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-white/70">
            <li><Link to="/" className="hover:text-white focus-ring">Home</Link></li>
            {crumbs.map((c, i) => (
              <li key={c.label} className="flex items-center gap-1.5">
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                {c.to && i < crumbs.length - 1 ? (
                  <Link to={c.to} className="hover:text-white focus-ring">{c.label}</Link>
                ) : (
                  <span aria-current="page" className="text-white">{c.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <div className="max-w-3xl">
          <motion.p
            aria-hidden="true"
            className="font-script text-3xl text-brand-red sm:text-4xl"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease }}
          >
            {script}
          </motion.p>
          <span className="block overflow-hidden pb-1">
            <motion.h1
              className="text-balance text-5xl font-bold leading-[0.98] sm:text-6xl lg:text-7xl"
              initial={{ y: '110%' }}
              animate={{ y: 0 }}
              transition={{ duration: 0.9, ease, delay: 0.1 }}
            >
              {title}
            </motion.h1>
          </span>
          {intro && (
            <motion.p
              className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease, delay: 0.3 }}
            >
              {intro}
            </motion.p>
          )}
        </div>
        {children}
      </div>
      <DiagonalDivider />
    </header>
  )
}