import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Youtube, MessageCircle } from 'lucide-react'
import type { ReactNode } from 'react'
import { company, whatsappLink } from '@/data/company'
import { cn } from '@/lib/cn'
import { FieldText } from './Placeholder'

const socialIcons = { facebook: Facebook, instagram: Instagram, linkedin: Linkedin, youtube: Youtube } as const

function Row({ icon, label, children, dark }: { icon: ReactNode; label: string; children: ReactNode; dark?: boolean }) {
  return (
    <li className="flex gap-4">
      <span
        className={cn(
          'grid h-11 w-11 shrink-0 place-items-center rounded-full',
          dark ? 'bg-white/10 text-white' : 'bg-brand-sky text-brand-blue',
        )}
      >
        {icon}
      </span>
      <div>
        <p className={cn('text-sm font-semibold', dark ? 'text-white/60' : 'text-brand-grey')}>{label}</p>
        <div className={cn('mt-0.5 font-medium', dark ? 'text-white' : 'text-brand-ink')}>{children}</div>
      </div>
    </li>
  )
}

export function ContactDetails({ dark, showWhatsApp = true }: { dark?: boolean; showWhatsApp?: boolean }) {
  const link = cn('underline-offset-4 hover:underline focus-ring', dark ? 'hover:text-white' : 'hover:text-brand-blue')
  return (
    <div>
      <ul className="space-y-6">
        <Row dark={dark} label="Email" icon={<Mail className="h-5 w-5" aria-hidden="true" />}>
          <a href={`mailto:${company.email.value}`} className={link}>{company.email.value}</a>
          {company.email.placeholder && <FieldText field={{ value: '', placeholder: true }} dark={dark} />}
        </Row>
        <Row dark={dark} label="Telephone" icon={<Phone className="h-5 w-5" aria-hidden="true" />}>
          <a href={`tel:${company.phone.value.replace(/\s/g, '')}`} className={link}>{company.phone.value}</a>
          <span aria-hidden="true" className="mx-2 opacity-40">/</span>
          <a href={`tel:${company.phoneAlt.value.replace(/\s/g, '')}`} className={link}>{company.phoneAlt.value}</a>
        </Row>
        <Row dark={dark} label="Office address" icon={<MapPin className="h-5 w-5" aria-hidden="true" />}>
          <FieldText field={company.address} dark={dark} />
        </Row>
        {/* <Row dark={dark} label="Business hours" icon={<Clock className="h-5 w-5" aria-hidden="true" />}>
          <FieldText field={company.hours} dark={dark} />
        </Row> */}
        {showWhatsApp && (
          <Row dark={dark} label="WhatsApp" icon={<MessageCircle className="h-5 w-5" aria-hidden="true" />}>
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className={link}>
              Chat with us on WhatsApp
            </a>
            {company.whatsappNumber.placeholder && <FieldText field={{ value: '', placeholder: true }} dark={dark} />}
          </Row>
        )}
      </ul>

      <div className="mt-8 flex items-center gap-3" aria-label="Social media">
        {company.socials.map((s) => {
          const Icon = socialIcons[s.id as keyof typeof socialIcons]
          const base = cn(
            'grid h-10 w-10 place-items-center rounded-full border transition-all',
            dark ? 'border-white/25 text-white' : 'border-brand-navy/20 text-brand-navy',
          )
          return s.href ? (
            <a
              key={s.id}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className={cn(base, 'focus-ring hover:-translate-y-0.5 hover:border-brand-red hover:bg-brand-red hover:text-white')}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : (
            <span key={s.id} title={`${s.label} link to be added`} aria-label={`${s.label} link to be added`} className={cn(base, 'opacity-40')}>
              <Icon className="h-4 w-4" aria-hidden="true" />
            </span>
          )
        })}
      </div>
    </div>
  )
}