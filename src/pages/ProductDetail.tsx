import { useRef, type PointerEvent } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowLeft, Check, Fuel, Gauge, MessageCircle, ShieldCheck } from 'lucide-react'
import { PageHero } from '@/components/ui/PageHero'
import { Section } from '@/components/ui/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Button } from '@/components/ui/Button'
import { ProductCard } from '@/components/ui/ProductCard'
import { Reveal, Stagger, StaggerItem } from '@/components/ui/Reveal'
import { PlaceholderChip } from '@/components/ui/Placeholder'
import { getProduct, products, relatedProducts, specsFor } from '@/data/products'
import { whatsappLink } from '@/data/company'
import NotFound from './NotFound'
import { Seo } from '@/components/layout/Seo'

const benefitIcons = [ShieldCheck, Fuel, Gauge]

function TiltImage({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), { stiffness: 150, damping: 18 })
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-9, 9]), { stiffness: 150, damping: 18 })

  const onMove = (e: PointerEvent) => {
    const r = ref.current?.getBoundingClientRect()
    if (!r) return
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }
  const onLeave = () => { mx.set(0); my.set(0) }

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="relative grid aspect-square place-items-center overflow-hidden rounded-[2rem] bg-[radial-gradient(70%_60%_at_50%_45%,#ffffff,#E7F0FD)] p-8 shadow-card [perspective:1000px] sm:p-12"
    >
      <motion.img
        src={src}
        alt={alt}
        style={{ rotateX: rx, rotateY: ry }}
        initial={{ opacity: 0, y: 40, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="max-h-full max-w-full object-contain drop-shadow-[0_30px_26px_rgba(10,42,102,.32)]"
      />
    </div>
  )
}

export default function ProductDetail() {
  const { slug = '' } = useParams()
  const product = getProduct(slug)
  if (!product) return <NotFound />

  const specs = specsFor(product)
  const related = relatedProducts(product)
  const sameSizeRange = products.filter((p) => p.slug !== product.slug && p.size === product.size)

  return (
    <>
      <Seo title={`${product.name} | Trans-Atlantic Energies`} description={product.description.length + 38 <= 160 ? `${product.description} Enquire with Trans-Atlantic Energies.` : product.description} />
      <PageHero
        title={product.name}
        crumbs={[{ label: 'Products', to: '/products' }, { label: product.size }]}
      />

      <Section labelledBy="detail-title">
        <h2 id="detail-title" className="sr-only">{product.name} details</h2>
        <div className="grid items-start gap-12 lg:grid-cols-2">
          <div className="lg:sticky lg:top-28">
            <TiltImage src={product.image} alt={product.alt} />
            <Link to="/products" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-brand-blue hover:underline focus-ring">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to all products
            </Link>
          </div>

          <div>
            <Reveal kind="fade">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-brand-blue px-4 py-1.5 text-sm font-bold text-white">{product.size}</span>
                <span className="rounded-full bg-brand-mist px-4 py-1.5 text-sm font-semibold text-brand-navy">{product.category}</span>
                {product.grade && <span className="rounded-full bg-brand-red px-4 py-1.5 text-sm font-bold text-white">{product.grade}</span>}
              </div>
              <p className="mt-6 text-xl leading-relaxed text-brand-ink/75">{product.description}</p>
            </Reveal>

            {product.packBenefits && (
              <Reveal delay={0.05} className="mt-8">
                <h3 className="text-lg font-bold text-brand-navy">Benefits printed on this pack</h3>
                <ul className="mt-4 grid gap-3 sm:grid-cols-3">
                  {product.packBenefits.map((b, i) => {
                    const Icon = benefitIcons[i]
                    return (
                      <li key={b} className="flex items-center gap-3 rounded-2xl bg-brand-mist p-4 text-sm font-semibold text-brand-navy">
                        <Icon className="h-6 w-6 shrink-0 text-brand-blue" aria-hidden="true" />
                        {b}
                      </li>
                    )
                  })}
                </ul>
              </Reveal>
            )}

            <Reveal delay={0.05} className="mt-8">
              <h3 className="text-lg font-bold text-brand-navy">Packaging</h3>
              <p className="mt-3 flex items-center gap-2 font-medium">
                <Check className="h-5 w-5 text-brand-red" aria-hidden="true" />
                {product.size}, {product.container.toLowerCase()}
              </p>
              {sameSizeRange.length > 0 && (
                <p className="mt-2 text-sm text-brand-ink/70">
                  Also available in this size:{' '}
                  {sameSizeRange.map((p, i) => (
                    <span key={p.slug}>
                      {i > 0 && ', '}
                      <Link to={`/products/${p.slug}`} className="font-semibold text-brand-blue hover:underline focus-ring">{p.container.toLowerCase()}{p.grade ? ` (${p.grade})` : ''}</Link>
                    </span>
                  ))}
                </p>
              )}
            </Reveal>

            <Reveal delay={0.05} className="mt-8">
              <h3 className="text-lg font-bold text-brand-navy">Technical specifications</h3>
              <dl className="mt-4 divide-y divide-brand-navy/10 overflow-hidden rounded-2xl border border-brand-navy/10">
                {specs.map((s) => (
                  <div key={s.label} className="grid grid-cols-5 gap-4 px-5 py-3.5 odd:bg-brand-mist/60">
                    <dt className="col-span-2 text-sm font-semibold text-brand-grey">{s.label}</dt>
                    <dd className="col-span-3 font-medium text-brand-ink">
                      {s.value ?? <span className="text-brand-grey">To be supplied<PlaceholderChip /></span>}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal delay={0.05} className="mt-10 flex flex-wrap gap-3">
              <Button to={`/contact?product=${product.slug}`} size="lg">Enquire about this product</Button>
              <Button
                href={whatsappLink(`Trans-Atlantic Energies, I would like to enquire about: ${product.name} (${product.size}).`)}
                external
                size="lg"
                variant="outlineDark"
                arrow={false}
              >
                <span className="inline-flex items-center gap-2"><MessageCircle className="h-5 w-5" aria-hidden="true" />WhatsApp</span>
              </Button>
            </Reveal>
          </div>
        </div>
      </Section>

      <Section tone="mist" labelledBy="related-title">
        <SectionHeading id="related-title" title="More from the range" />
        <Stagger className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((p) => (
            <StaggerItem key={p.slug}><ProductCard product={p} /></StaggerItem>
          ))}
        </Stagger>
      </Section>
    </>
  )
}
