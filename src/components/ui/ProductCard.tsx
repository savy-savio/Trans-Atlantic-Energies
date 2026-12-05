import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import type { Product } from '@/data/products'

export function ProductCard({ product }: { product: Product }) {
  return (
    <Link
      to={`/products/${product.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-brand-card shadow-card transition-shadow duration-500 hover:shadow-lift focus-ring"
    >
      <div className="relative aspect-[4/5] overflow-hidden m-3 rounded-2xl bg-white">
        <span className="absolute left-6 top-6 z-10 rounded-full bg-brand-red px-3 py-1 text-xs font-bold text-white">
          {product.size}
        </span>
        <img
          src={product.image}
          alt={product.alt}
          loading="lazy"
          className="h-full w-full object-contain p-8 drop-shadow-[0_22px_18px_rgba(10,42,102,.28)] transition-transform duration-500 ease-out group-hover:-translate-y-2 group-hover:scale-[1.06]"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-sm font-semibold text-brand-grey">{product.category} · {product.container}</p>
        <h3 className="mt-1.5 text-2xl font-semibold leading-tight text-brand-navy">{product.name}</h3>
        <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-bold text-brand-blue">
          View details
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" aria-hidden="true" />
        </span>
      </div>
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-brand-red transition-transform duration-500 group-hover:scale-x-100"
      />
    </Link>
  )
}
