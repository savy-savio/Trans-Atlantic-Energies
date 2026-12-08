import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { useSearchParams } from 'react-router-dom'
import { PageHero } from '@/components/ui/PageHero'
import { Section } from '@/components/ui/Section'
// import { SectionHeading } from '@/components/ui/SectionHeading'
import { ProductCard } from '@/components/ui/ProductCard'
// import { Reveal } from '@/components/ui/Reveal'
// import { ContentNote } from '@/components/ui/Placeholder'
import { categories, products, type ProductCategory } from '@/data/products'
import { cn } from '@/lib/cn'
import { Seo } from '@/components/layout/Seo'
// import { Link } from 'react-router-dom'

const tabs: Array<'All' | ProductCategory> = ['All', ...categories]

export default function Products() {
  const [params, setParams] = useSearchParams()
  const raw = params.get('category')
  const active = (tabs.find((t) => t === raw) ?? 'All') as 'All' | ProductCategory
  const visible = active === 'All' ? products : products.filter((p) => p.category === active)

  const choose = (t: 'All' | ProductCategory) => setParams(t === 'All' ? {} : { category: t }, { replace: true })

  return (
    <>
      <Seo title="Shensol Oil Products | Trans-Atlantic Energies" description="Shensol Oil Premium Synthetic Engine Oil in retail packs, commercial packs and bulk drums, from 1 litre to 200 litres. Browse the range and enquire." />
      <PageHero
        title="Our products"
        script="The range"
        intro="Shensol Oil Premium Synthetic Engine Oil in retail, commercial and bulk packs."
        crumbs={[{ label: 'Products' }]}
      />

      <Section labelledBy="catalogue-title">
        <h2 id="catalogue-title" className="sr-only">Product catalogue</h2>
        <LayoutGroup id="product-tabs">
          <div role="tablist" aria-label="Filter products by category" className="flex flex-wrap gap-2">
            {tabs.map((t) => {
              const on = t === active
              return (
                <button
                  key={t}
                  role="tab"
                  aria-selected={on}
                  onClick={() => choose(t)}
                  className={cn('relative rounded-full px-5 py-2.5 text-sm font-bold transition-colors focus-ring', on ? 'text-white' : 'text-brand-navy hover:bg-brand-mist')}
                >
                  {on && (
                    <motion.span layoutId="tab-pill" className="absolute inset-0 rounded-full bg-brand-blue" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />
                  )}
                  <span className="relative">{t}</span>
                  <span className={cn('relative ml-2 text-xs', on ? 'text-white/75' : 'text-brand-grey')}>
                    {t === 'All' ? products.length : products.filter((p) => p.category === t).length}
                  </span>
                </button>
              )
            })}
          </div>
        </LayoutGroup>

        <motion.ul layout className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((p) => (
              <motion.li
                key={p.slug}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <ProductCard product={p} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </Section>

      {/* <Section tone="mist" labelledBy="sizes-title">
        <SectionHeading id="sizes-title" title="Packaging at a glance" intro="Every pack in the range, side by side." />
        <Reveal className="mt-10">
          <div className="overflow-x-auto rounded-3xl bg-white shadow-card">
            <table className="w-full min-w-[620px] text-left">
              <caption className="sr-only">Shensol Oil pack sizes, containers and printed grades</caption>
              <thead className="bg-brand-navy text-white">
                <tr>
                  <th scope="col" className="px-6 py-4 font-semibold">Pack size</th>
                  <th scope="col" className="px-6 py-4 font-semibold">Container</th>
                  <th scope="col" className="px-6 py-4 font-semibold">Category</th>
                  <th scope="col" className="px-6 py-4 font-semibold">Grade on pack</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-navy/10">
                {products.map((p) => (
                  <tr key={p.slug} className="transition-colors hover:bg-brand-sky/60">
                    <th scope="row" className="px-6 py-4 font-bold text-brand-navy">
                      <Link to={`/products/${p.slug}`} className="hover:text-brand-blue focus-ring">{p.size}</Link>
                    </th>
                    <td className="px-6 py-4">{p.container}</td>
                    <td className="px-6 py-4">{p.category}</td>
                    <td className="px-6 py-4">{p.grade ? `${p.grade}${p.fuel ? ` ${p.fuel}` : ''}` : <span className="text-brand-grey">Not printed on pack</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Reveal>
        <ContentNote className="mt-6">
          Specifications are shown only where they appear on the supplied pack artwork. Viscosity grades, service ratings and formulation details for the other packs will be added when the company supplies them.
        </ContentNote>
      </Section> */}
    </>
  )
}
