import { cn } from '@/lib/cn'

/** Slanted bottom edge with a red stripe, as used under the hero in the reference design. */
export function DiagonalDivider({ fill = '#FFFFFF', className }: { fill?: string; className?: string }) {
  return (
    <svg
      viewBox="0 -3 100 13"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={cn('absolute inset-x-0 bottom-[-1px] z-10 h-[clamp(48px,7vw,110px)] w-full', className)}
    >
      <polygon points="0,-3 100,7 100,10 0,0" fill="#E31F29" />
      <polygon points="0,0 100,10 0,10" fill={fill} />
    </svg>
  )
}
