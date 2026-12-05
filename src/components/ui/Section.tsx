import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

type Tone = 'white' | 'mist' | 'navy' | 'deep' | 'blue'

const tones: Record<Tone, string> = {
  white: 'bg-white text-brand-ink',
  mist: 'bg-brand-mist text-brand-ink',
  navy: 'bg-brand-navy text-white',
  deep: 'bg-brand-navy-deep text-white',
  blue: 'bg-brand-blue text-white',
}

interface SectionProps {
  tone?: Tone
  id?: string
  className?: string
  children: ReactNode
  labelledBy?: string
}

export function Section({ tone = 'white', id, className, children, labelledBy }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn('relative overflow-hidden py-20 lg:py-28', tones[tone], className)}
    >
      <div className="container-x">{children}</div>
    </section>
  )
}
