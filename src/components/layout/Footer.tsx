import { Link } from 'react-router-dom'
import { ArrowUp } from 'lucide-react'
import { company, navItems } from '@/data/company'
import { categories } from '@/data/products'
import { ContactDetails } from '@/components/ui/ContactDetails'
import { HexPattern } from '@/components/ui/HexPattern'
import { Logo } from './Logo'

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-brand-navy-deep pt-16 text-white">
      <HexPattern className="opacity-[0.04]" />
      <div className="container-x relative grid gap-12 pb-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo dark />
          <p className="mt-6 max-w-sm leading-relaxed text-white/70">
            transatlantic energies is an integrated energy company: we are experienced in petroleum product distribution & marketing, sales of petroleum equipment, power generation, green energy solutions and we have our signature Lubricant brand, Shensol Oil.
          </p>
        </div>

        <nav aria-label="Footer" className="grid grid-cols-2 gap-8 lg:col-span-4">
          <div>
            <h2 className="text-xl font-semibold">Quick links</h2>
            <span className="mt-2 block h-[3px] w-10 bg-brand-red" aria-hidden="true" />
            <ul className="mt-5 space-y-3 text-white/70">
              {[...navItems, { to: '/contact', label: 'Contact us' }].map((n) => (
                <li key={n.to}><Link to={n.to} className="transition-colors hover:text-white focus-ring">{n.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-xl font-semibold">Shensol Oil</h2>
            <span className="mt-2 block h-[3px] w-10 bg-brand-red" aria-hidden="true" />
            <ul className="mt-5 space-y-3 text-white/70">
              {categories.map((c) => (
                <li key={c}><Link to={`/products?category=${encodeURIComponent(c)}`} className="transition-colors hover:text-white focus-ring">{c}</Link></li>
              ))}
              <li><Link to="/products" className="transition-colors hover:text-white focus-ring">All products</Link></li>
            </ul>
          </div>
        </nav>

        <div className="lg:col-span-4">
          <h2 className="text-xl font-semibold">Get in touch</h2>
          <span className="mt-2 mb-6 block h-[3px] w-10 bg-brand-red" aria-hidden="true" />
          <ContactDetails dark />
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="container-x flex flex-col items-start justify-between gap-4 py-6 text-sm text-white/60 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {company.legalName}. Shensol Oil is a brand of {company.legalName}.</p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 font-semibold text-white transition-colors hover:bg-brand-red hover:border-brand-red focus-ring"
          >
            Back to top
            <ArrowUp className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  )
}
