import { ContactDetails } from '@/components/ui/ContactDetails'
import { ContactForm } from '@/components/ui/ContactForm'
import { Reveal } from '@/components/ui/Reveal'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'

export function ContactSection() {
  return (
    <Section tone="mist" labelledBy="contact-home-title">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading id="contact-home-title" script="Contact us" title="Get in touch" intro="Tell us what you need and the right person will get back to you." />
          <Reveal delay={0.1} className="mt-10"><ContactDetails /></Reveal>
        </div>
        <Reveal kind="right" className="lg:col-span-7"><ContactForm /></Reveal>
      </div>
    </Section>
  )
}
