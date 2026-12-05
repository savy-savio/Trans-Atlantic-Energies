import { Info } from 'lucide-react'
import type { ReactNode } from 'react'
import type { Field } from '@/data/company'
import { cn } from '@/lib/cn'

/** Small marker shown next to any value that is not real company information yet. */
export function PlaceholderChip({ dark, label = 'placeholder' }: { dark?: boolean; label?: string }) {
  return (
    <span
      className={cn(
        'ml-2 inline-flex translate-y-[-1px] items-center rounded-full border border-dashed px-2 py-0.5 align-middle text-[0.68rem] font-semibold leading-none',
        dark ? 'border-white/40 text-white/70' : 'border-brand-grey/60 text-brand-grey',
      )}
    >
      {label}
    </span>
  )
}

export function FieldText({ field, dark }: { field: Field; dark?: boolean }) {
  return (
    <>
      {field.value}
      {field.placeholder && <PlaceholderChip dark={dark} />}
    </>
  )
}

/** Block-level notice for sections whose content still has to be supplied by the company. */
export function ContentNote({ children, dark, className }: { children: ReactNode; dark?: boolean; className?: string }) {
  return (
    <div
      role="note"
      className={cn(
        'flex items-start gap-3 rounded-2xl border border-dashed px-4 py-3 text-sm',
        dark ? 'border-white/30 bg-white/5 text-white/75' : 'border-brand-grey/50 bg-white text-brand-ink/70',
        className,
      )}
    >
      <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      <div>{children}</div>
    </div>
  )
}
