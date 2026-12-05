import { motion } from 'framer-motion'
import { MessageCircle, Phone } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { HexPattern } from '@/components/ui/HexPattern'
import { Reveal } from '@/components/ui/Reveal'
import { company, whatsappLink } from '@/data/company'
import fleet from '@/assets/company/fuel-transport.webp'

export function CtaBand() {
  return (
    <section className="relative overflow-hidden bg-brand-navy-deep pb-14 pt-16 text-white lg:pb-20 lg:pt-20" aria-labelledby="cta-title">
      <HexPattern className="opacity-[0.05]" />
      <span aria-hidden="true" className="corner-tl absolute left-0 top-0 h-40 w-40 bg-brand-red lg:h-56 lg:w-56" />
      <span aria-hidden="true" className="corner-tl absolute left-0 top-0 h-24 w-24 bg-brand-blue lg:h-36 lg:w-36" />

      <div className="container-x relative">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-7 lg:pl-8">
            <p className="font-script text-3xl text-brand-red" aria-hidden="true">Let’s power what’s next</p>
            <h2 id="cta-title" className="text-5xl font-bold leading-[0.98] sm:text-6xl lg:text-7xl">Partner with us</h2>
            <p className="mt-4 max-w-xl text-white/80">We don’t just supply energy. We power possibilities, today and for the future. Tell us what you need and we will get back to you.</p>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <Button to="/contact" size="lg" arrow={false}>Contact us</Button>
              <Button href={whatsappLink('Hello Trans-Atlantic Energies, I would like to make an enquiry.')} external size="lg" variant="outlineLight" arrow={false}>
                <span className="inline-flex items-center gap-2"><MessageCircle className="h-4 w-4" aria-hidden="true" />WhatsApp</span>
              </Button>
            </div>
            <div className="mt-6 flex items-center gap-3">
              <Phone className="h-5 w-5 shrink-0 text-brand-red" aria-hidden="true" />
              <div className="flex flex-wrap gap-x-4 font-display text-xl font-semibold tracking-wide sm:text-2xl">
                <a href={`tel:${company.phone.value}`} className="focus-ring hover:text-brand-red">{company.phone.value}</a>
                <a href={`tel:${company.phoneAlt.value}`} className="focus-ring hover:text-brand-red">{company.phoneAlt.value}</a>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Full-width image: much taller than the old side-by-side layout */}
        <motion.img
          src={fleet}
          alt="Trans-Atlantic Energies tanker carrying petroleum products and premium engine oil"
          width={2052}
          height={766}
          loading="lazy"
          className="mt-12 h-auto min-h-[220px] w-full rounded-3xl object-cover object-left shadow-[0_30px_60px_-20px_rgba(0,0,0,.6)] lg:mt-14"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </section>
  )
}