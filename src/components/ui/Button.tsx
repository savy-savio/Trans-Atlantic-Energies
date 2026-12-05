import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/cn'

type Variant = 'primary' | 'blue' | 'white' | 'outlineLight' | 'outlineDark' | 'outlineAccent'

interface ButtonProps {
  variant?: Variant
  size?: 'md' | 'lg'
  arrow?: boolean
  className?: string
  children: ReactNode
  to?: string
  href?: string
  external?: boolean
  onClick?: () => void
  type?: 'button' | 'submit'
  disabled?: boolean
}

const variants: Record<Variant, string> = {
  primary: 'bg-brand-red text-white hover:bg-brand-red-dark shadow-[0_10px_24px_-10px_rgba(227,31,41,.7)]',
  blue: 'bg-brand-blue text-white hover:bg-brand-blue-dark shadow-[0_10px_24px_-10px_rgba(10,95,216,.7)]',
  white: 'bg-white text-brand-navy hover:bg-brand-sky',
  outlineLight: 'border border-white/40 text-white hover:bg-white hover:text-brand-navy',
  outlineAccent: 'border-2 border-brand-red text-brand-red hover:bg-brand-red hover:text-white',
  outlineDark: 'border border-brand-navy/25 text-brand-navy hover:bg-brand-navy hover:text-white',
}

export function Button({
  variant = 'primary',
  size = 'md',
  arrow = true,
  className,
  children,
  to,
  href,
  external,
  onClick,
  type = 'button',
  disabled,
}: ButtonProps) {
  const classes = cn(
    'group inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 focus-ring',
    'active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60',
    size === 'lg' ? 'px-8 py-3.5 text-sm' : 'px-5 py-2.5 text-[0.8rem]',
    'uppercase tracking-wide',
    variants[variant],
    className,
  )
  const content = (
    <>
      <span>{children}</span>
      {arrow && (
        <ArrowRight
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
    </>
  )
  if (to) return <Link to={to} className={classes}>{content}</Link>
  if (href)
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {content}
      </a>
    )
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {content}
    </button>
  )
}
