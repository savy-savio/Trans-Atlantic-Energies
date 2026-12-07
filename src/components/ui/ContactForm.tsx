
import { useState, type ChangeEvent, type FocusEvent, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AlertCircle, Loader2, MessageCircle, Send } from 'lucide-react'
import { whatsappLink } from '@/data/company'
import { EnquiryError, submitEnquiry, type Enquiry } from '@/lib/submitEnquiry'
import { cn } from '@/lib/cn'
import { Button } from './Button'
import { drawStart, drawEnd } from '@/lib/draw'

export const subjects = ['General enquiry', 'Product enquiry', 'Distribution and supply', 'Quality and technical'] as const

type Values = Enquiry
type Errors = Partial<Record<keyof Values, string>>

interface FieldProps {
  id: string
  name: string
  value: string
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void
  onBlur: (e: FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void
  'aria-invalid': boolean
  'aria-describedby'?: string
  className: string
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const phonePattern = /^[+()\d][\d\s()+-]{6,19}$/

export function validate(v: Values): Errors {
  const e: Errors = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your full name.'
  if (!v.email.trim()) e.email = 'Please enter your email address.'
  else if (!emailPattern.test(v.email.trim())) e.email = 'Please enter a valid email address.'
  if (!v.phone.trim()) e.phone = 'Please enter your phone number.'
  else if (!phonePattern.test(v.phone.trim())) e.phone = 'Please enter a valid phone number.'
  if (!v.subject) e.subject = 'Please choose a subject.'
  if (v.message.trim().length < 10) e.message = 'Please write at least 10 characters so we can help.'
  return e
}

const fieldBase =
  'mt-2 w-full rounded-xl border bg-white px-4 py-3 text-base text-brand-ink shadow-sm outline-none transition placeholder:text-brand-grey/70 focus:border-brand-blue focus:ring-4 focus:ring-brand-blue/15'

export function ContactForm({ initial, className }: { initial?: Partial<Values>; className?: string }) {
  const [values, setValues] = useState<Values>({
    name: '',
    email: '',
    phone: '',
    subject: 'General enquiry',
    message: '',
    ...initial,
  })
  const [touched, setTouched] = useState<Partial<Record<keyof Values, boolean>>>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [honeypot, setHoneypot] = useState('')
  const [serverErrors, setServerErrors] = useState<Errors>({})
  const [errorMessage, setErrorMessage] = useState('')

  const errors = validate(values)

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    // Once the visitor edits a field, drop the server's complaint about it.
    setServerErrors((s) => (s[name as keyof Values] ? { ...s, [name]: undefined } : s))
  }

  const onBlur = (e: FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setTouched((t) => ({ ...t, [e.target.name]: true }))

  const show = (k: keyof Values) => (touched[k] ? errors[k] ?? serverErrors[k] : undefined)

  async function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (status === 'sending') return // ignore double clicks while a request is in flight
    setTouched({ name: true, email: true, phone: true, subject: true, message: true })

    if (Object.keys(errors).length > 0) {
      const first = (['name', 'email', 'phone', 'subject', 'message'] as const).find((k) => errors[k])
      if (first) document.getElementById(`cf-${first}`)?.focus()
      return
    }

    if (honeypot) return setStatus('sent') // bots: pretend success, send nothing
    setStatus('sending')
    setErrorMessage('')

    try {
      await submitEnquiry(values)
      setStatus('sent')
    } catch (err) {
      if (err instanceof EnquiryError && err.kind === 'validation' && Object.keys(err.fieldErrors).length > 0) {
        // The server rejected specific fields: show them next to the fields instead of a generic error.
        setServerErrors(err.fieldErrors)
        setStatus('idle')
        const first = (['name', 'email', 'phone', 'subject', 'message'] as const).find((k) => err.fieldErrors[k])
        if (first) document.getElementById(`cf-${first}`)?.focus()
        return
      }
      setErrorMessage(err instanceof EnquiryError ? err.message : '')
      setStatus('error')
    }
  }

  function reset() {
    setValues({ name: '', email: '', phone: '', subject: 'General enquiry', message: '' })
    setTouched({})
    setServerErrors({})
    setErrorMessage('')
    setStatus('idle')
  }

  const field = (
    k: keyof Values,
    label: string,
    control: (props: FieldProps) => JSX.Element,
    required = true,
  ) => {
    const err = show(k)
    const props: FieldProps = {
      id: `cf-${k}`,
      name: k,
      value: values[k],
      onChange,
      onBlur,
      'aria-invalid': !!err,
      'aria-describedby': err ? `cf-${k}-err` : undefined,
      className: cn(fieldBase, err ? 'border-brand-red' : 'border-brand-navy/20'),
    }

    return (
      <div>
        <label htmlFor={`cf-${k}`} className="text-sm font-semibold text-brand-navy">
          {label}
          {required ? <span className="text-brand-red" aria-hidden="true"> *</span> : <span className="font-normal text-brand-grey"> (optional)</span>}
        </label>
        {control(props)}
        <AnimatePresence>
          {err && (
            <motion.p
              id={`cf-${k}-err`}
              role="alert"
              initial={{ opacity: 0, y: -6, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-1.5 flex items-center gap-1.5 text-sm font-medium text-brand-red"
            >
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              {err}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    )
  }

  return (
    <div className={cn('relative rounded-3xl bg-white p-6 shadow-card ring-1 ring-brand-navy/5 sm:p-9', className)}>
      <AnimatePresence mode="wait" initial={false}>
        {status === 'sent' ? (
          <motion.div
            key="sent"
            role="status"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="flex min-h-[420px] flex-col items-center justify-center text-center"
          >
            <svg viewBox="0 0 64 64" className="h-20 w-20" aria-hidden="true" fill="none">
              <motion.circle cx="32" cy="32" r="28" stroke="#0A5FD8" strokeWidth="4" initial={drawStart} animate={drawEnd} transition={{ duration: 0.6 }} />
              <motion.path d="m20 33 8 8 16-18" stroke="#E31F29" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" initial={drawStart} animate={drawEnd} transition={{ duration: 0.5, delay: 0.5 }} />
            </svg>
            <h3 className="mt-6 text-2xl font-bold text-brand-navy">Thank you, {values.name.split(' ')[0]}.</h3>
            <p className="mt-3 max-w-sm text-brand-ink/70">
              Your message has been received and our team will get back to you shortly. For the quickest response you can also message us on WhatsApp.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Button
                href={whatsappLink(`Trans-Atlantic Energies, my name is ${values.name}. ${values.message}`)}
                external
                variant="blue"
                arrow={false}
              >
                <span className="inline-flex items-center gap-2"><MessageCircle className="h-4 w-4" aria-hidden="true" />Continue on WhatsApp</span>
              </Button>
              <Button onClick={reset} variant="outlineDark" arrow={false}>Send another message</Button>
            </div>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={onSubmit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-5" aria-label="Contact form">
            <div className="grid gap-5 sm:grid-cols-2">
              {field('name', 'Full name', (p) => <input type="text" autoComplete="name" placeholder="Your name" {...p} />)}
              {field('email', 'Email address', (p) => <input type="email" autoComplete="email" placeholder="you@company.com" {...p} />)}
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              {field('phone', 'Phone number', (p) => <input type="tel" required autoComplete="tel" placeholder="+000 000 000 0000" {...p} />)}
              {field('subject', 'Subject', (p) => (
                <select {...p}>
                  {subjects.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              ))}
            </div>
            {field('message', 'Message', (p) => <textarea rows={5} placeholder="Tell us how we can help" {...p} />)}

            {/* Honeypot: hidden from people, tempting to bots */}
            <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
              <label>Website<input tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} /></label>
            </div>

            {status === 'error' && (
              <p role="alert" className="flex items-center gap-2 rounded-xl bg-brand-red/10 px-4 py-3 text-sm font-medium text-brand-red-dark">
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" /> {errorMessage || 'Something went wrong. Please try again or use WhatsApp.'}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Button type="submit" size="lg" disabled={status === 'sending'} arrow={false}>
                {status === 'sending' ? (
                  <span className="inline-flex items-center gap-2"><Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />Sending…</span>
                ) : (
                  <span className="inline-flex items-center gap-2"><Send className="h-4 w-4" aria-hidden="true" />Send message</span>
                )}
              </Button>
              <p className="text-sm text-brand-grey"><span className="text-brand-red">*</span> Required fields</p>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}
