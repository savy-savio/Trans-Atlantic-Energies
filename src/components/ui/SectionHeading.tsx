import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'
import { Reveal } from './Reveal'

export function SectionHeading({
  id,
  title,
  script,
  intro,
  dark,
  center,
  className,
}: {
  id?: string
  title: ReactNode
  /** Optional script-lettered line above the heading (as in the reference design). */
  script?: string
  intro?: ReactNode
  dark?: boolean
  center?: boolean
  className?: string
}) {
  return (
    <Reveal className={cn('max-w-3xl', center && 'mx-auto text-center', className)}>
      {script && <p className="mb-1 font-script text-2xl text-brand-red sm:text-3xl" aria-hidden="true">{script}</p>}
      <h2
        id={id}
        className={cn(
          'text-balance text-4xl font-bold leading-[1.02] sm:text-5xl lg:text-6xl',
          dark ? 'text-white' : 'text-brand-navy',
        )}
      >
        {title}
      </h2>
      {intro && (
        <p className={cn('mt-5 max-w-2xl text-base leading-relaxed sm:text-lg', center && 'mx-auto', dark ? 'text-white/75' : 'text-brand-ink/70')}>
          {intro}
        </p>
      )}
    </Reveal>
  )
}
