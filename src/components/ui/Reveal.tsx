import type { ReactNode } from 'react'
import { motion, type Variants } from 'framer-motion'

type Kind = 'up' | 'left' | 'right' | 'scale' | 'fade'

const kinds: Record<Kind, Variants> = {
  up: { hidden: { opacity: 0, y: 32 }, show: { opacity: 1, y: 0 } },
  left: { hidden: { opacity: 0, x: -48 }, show: { opacity: 1, x: 0 } },
  right: { hidden: { opacity: 0, x: 48 }, show: { opacity: 1, x: 0 } },
  scale: { hidden: { opacity: 0, scale: 0.92 }, show: { opacity: 1, scale: 1 } },
  fade: { hidden: { opacity: 0 }, show: { opacity: 1 } },
}

const ease = [0.22, 1, 0.36, 1] as const

export function Reveal({
  children,
  kind = 'up',
  delay = 0,
  className,
}: {
  children: ReactNode
  kind?: Kind
  delay?: number
  className?: string
}) {
  return (
    <motion.div
      className={className}
      variants={kinds[kind]}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.75, delay, ease }}
    >
      {children}
    </motion.div>
  )
}

/** Parent that staggers its <StaggerItem/> children as it scrolls into view. */
export function Stagger({
  children,
  className,
  gap = 0.09,
}: {
  children: ReactNode
  className?: string
  gap?: number
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-60px' }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap } } }}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({
  children,
  className,
  as = 'div',
}: {
  children: ReactNode
  className?: string
  as?: 'div' | 'li'
}) {
  const Tag = as === 'li' ? motion.li : motion.div
  return (
    <Tag className={className} variants={kinds.up} transition={{ duration: 0.7, ease }}>
      {children}
    </Tag>
  )
}
