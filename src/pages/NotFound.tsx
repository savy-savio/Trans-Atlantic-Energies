import { PageHero } from '@/components/ui/PageHero'
import { Section } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'

export default function NotFound() {
  return (
    <>
      <PageHero title="Page not found" intro="The page you are looking for does not exist or has moved." crumbs={[{ label: 'Not found' }]} />
      <Section>
        <div className="flex flex-wrap gap-3">
          <Button to="/" size="lg">Back to home</Button>
          <Button to="/products" size="lg" variant="outlineDark">Browse products</Button>
        </div>
      </Section>
    </>
  )
}
