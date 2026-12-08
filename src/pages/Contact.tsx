import { useSearchParams } from 'react-router-dom'
import { MessageCircle } from 'lucide-react'
import { PageHero } from '@/components/ui/PageHero'
import { Section } from '@/components/ui/Section'
import { ContactDetails } from '@/components/ui/ContactDetails'
import { ContactForm } from '@/components/ui/ContactForm'
import { Reveal } from '@/components/ui/Reveal'
import { Button } from '@/components/ui/Button'
import { getProduct } from '@/data/products'
import { whatsappLink } from '@/data/company'
import { Seo } from '@/components/layout/Seo'

export default function Contact() {
  const [params] = useSearchParams()
  const product = getProduct(params.get('product') ?? '')

  return (
    <>
      <Seo title="Contact Us | Trans-Atlantic Energies" description="Contact Trans-Atlantic Energies in Maitama, Abuja about Shensol Oil products, pack sizes and supply. Call, email, WhatsApp or send an enquiry." />
      <PageHero
        title="Contact us"
        script="Get in touch"
        intro="Questions about Shensol Oil products, pack sizes or supply? We would like to hear from you."
        crumbs={[{ label: 'Contact us' }]}
      />
      <Section labelledBy="contact-title">
        <h2 id="contact-title" className="sr-only">Contact details and enquiry form</h2>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-5">
            <Reveal><ContactDetails /></Reveal>
            <Reveal delay={0.1}>
              <div className="rounded-3xl bg-brand-navy p-7 text-white">
                <h3 className="text-xl font-bold">Prefer a quick chat?</h3>
                <p className="mt-2 text-white/75">Message the Shensol Oil team directly on WhatsApp.</p>
                <div className="mt-5">
                  <Button href={whatsappLink()} external variant="white" arrow={false}>
                    <span className="inline-flex items-center gap-2"><MessageCircle className="h-4 w-4" aria-hidden="true" />Open WhatsApp</span>
                  </Button>
                </div>
              </div>
            </Reveal>
          </div>
          <Reveal kind="right" className="lg:col-span-7">
            <ContactForm
              key={product?.slug ?? 'general'}
              initial={product ? { subject: 'Product enquiry', message: `I would like to enquire about: ${product.name} (${product.size}).` } : undefined}
            />
          </Reveal>
        </div>
      </Section>
    </>
  )
}
