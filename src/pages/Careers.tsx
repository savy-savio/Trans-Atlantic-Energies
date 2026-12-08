import { Users } from 'lucide-react'
import { PageHero } from '@/components/ui/PageHero'
import { Section } from '@/components/ui/Section'
import { Reveal } from '@/components/ui/Reveal'
import { Button } from '@/components/ui/Button'
import { Seo } from '@/components/layout/Seo'

export default function Careers() {
  return (
    <>
      <Seo title="Careers | Trans-Atlantic Energies" description="Explore career opportunities with Trans-Atlantic Energies and take your career to the next level with an integrated energy company in Nigeria." />
      <PageHero
        title="Careers"
        script="Join our team"
        intro="Explore opportunities to take your career to the next level."
        crumbs={[{ label: 'Careers' }]}
      />

      <Section labelledBy="careers-title">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 id="careers-title" className="sr-only">Careers at Trans-Atlantic Energies</h2>
          <p className="text-xl leading-relaxed text-brand-ink/70 sm:text-2xl">
            Explore opportunities to take your career to the next level. Whether you are a student, a graduate or an experienced
            professional, discover the impact you could make with a career at TransAtlantic Energies.
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mx-auto mt-12 max-w-3xl">
          <div className="flex flex-col items-center gap-5 rounded-[2rem] bg-brand-mist p-8 text-center sm:p-12">
            <span className="grid h-16 w-16 place-items-center rounded-2xl bg-white text-brand-blue shadow-card">
              <Users className="h-8 w-8" aria-hidden="true" />
            </span>
            <h3 className="text-2xl font-bold text-brand-navy sm:text-3xl">We are not hiring at the moment</h3>
            <p className="max-w-xl text-lg leading-relaxed text-brand-ink/70">
              There are no open positions right now. Please check back soon, as new opportunities will be announced on this page when they become available.
            </p>
            <Button to="/contact" variant="blue" arrow={false}>Get in touch</Button>
          </div>
        </Reveal>
      </Section>
    </>
  )
}