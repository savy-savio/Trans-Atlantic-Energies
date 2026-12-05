import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { navItems } from '@/data/company'
import { cn } from '@/lib/cn'
import { Button } from '@/components/ui/Button'
import { Logo } from './Logo'
// import { mantra } from '@/data/content'

function DesktopLink({ to, label }: { to: string; label: string }) {
  return (
    <NavLink
      to={to}
      end={to === '/'}
      className={({ isActive }) =>
        cn(
          'relative whitespace-nowrap py-2 text-[0.8rem] font-semibold uppercase tracking-wide transition-colors focus-ring',
          isActive ? 'text-white' : 'text-white/75 hover:text-white',
        )
      }
    >
      {({ isActive }) => (
        <>
          {label}
          {isActive && (
            <motion.span
              layoutId="nav-underline"
              className="absolute inset-x-0 -bottom-0.5 h-[3px] rounded-full bg-brand-red"
              transition={{ type: 'spring', stiffness: 420, damping: 34 }}
            />
          )}
        </>
      )}
    </NavLink>
  )
}

export function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <header className="sticky top-0 z-50 bg-brand-navy-deep shadow-[0_8px_24px_-10px_rgba(0,0,0,.55)]">
        <div className="container-x flex h-20 items-center justify-between gap-6">
          {/* Logo at the far left */}
          <Logo dark />

          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            {navItems.map((n) => <DesktopLink key={n.to} to={n.to} label={n.label} />)}
            <Button to="/contact" arrow={false}>Contact us</Button>
          </nav>

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="grid h-11 w-11 place-items-center rounded-full text-white transition-colors hover:bg-white/10 focus-ring lg:hidden"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            <Menu className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-[60] flex flex-col bg-brand-navy-deep text-white lg:hidden"
            initial={{ clipPath: 'circle(0% at calc(100% - 44px) 40px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 44px) 40px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 44px) 40px)' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="container-x flex h-20 items-center justify-between">
              <Logo dark />
              <button type="button" onClick={() => setOpen(false)} className="grid h-11 w-11 place-items-center rounded-full text-white hover:bg-white/10 focus-ring" aria-label="Close menu">
                <X className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
            <motion.nav
              aria-label="Mobile"
              className="container-x flex flex-1 flex-col justify-center gap-1 pb-16"
              initial="hidden"
              animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.2 } } }}
            >
              {[...navItems, { to: '/contact', label: 'Contact us' }].map((item) => (
                <motion.div key={item.to} variants={{ hidden: { opacity: 0, x: -24 }, show: { opacity: 1, x: 0 } }}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      cn('block border-b border-white/10 py-4 font-display text-4xl font-semibold uppercase transition-colors', isActive ? 'text-white' : 'text-white/60 hover:text-white')
                    }
                  >
                    {({ isActive }) => (
                      <span className="flex items-center gap-3">
                        {isActive && <span className="h-2.5 w-2.5 rounded-full bg-brand-red" aria-hidden="true" />}
                        {item.label}
                      </span>
                    )}
                  </NavLink>
                </motion.div>
              ))}
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}