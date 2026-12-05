import { Link } from 'react-router-dom'
import logoMark from '@/assets/brand/logo-mark.png'
import { cn } from '@/lib/cn'

/** Compact logo lockup (mobile header, footer). The mark is the official logo, unaltered. */
export function Logo({ dark, className }: { dark?: boolean; className?: string }) {
  return (
    <Link
      to="/"
      aria-label="Trans-Atlantic Energies. Home"
      className={cn('flex items-center gap-3 focus-ring', className)}
    >
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white p-1.5 shadow-sm ring-1 ring-black/5">
        <img src={logoMark} alt="" width={720} height={570} className="h-full w-full object-contain" />
      </span>
      <span className="leading-tight">
        <span className={cn('block font-display text-lg font-semibold uppercase tracking-wide', dark ? 'text-white' : 'text-brand-navy')}>
          Trans-Atlantic Energies
        </span>
        <span className={cn('block text-xs font-semibold', dark ? 'text-white/70' : 'text-brand-red')}>Fuelling Progress, Powering Tomorrow</span>
      </span>
    </Link>
  )
}

/** Hexagon badge used centred in the desktop nav bar, like the mascot badge in the reference. */
export function HexBadge() {
  return (
    <Link
      to="/"
      aria-label="Trans-Atlantic Energies. Home"
      className="group relative block h-[100px] w-[112px] transition-transform duration-300 hover:scale-105 focus-ring"
    >
      <span className="hex absolute inset-0 bg-brand-red" />
      <span className="hex absolute inset-[5px] grid place-items-center bg-white">
        <img src={logoMark} alt="" width={720} height={570} className="w-[68%] object-contain" />
      </span>
    </Link>
  )
}
