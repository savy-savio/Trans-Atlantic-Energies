import img1lBlack from '@/assets/products/1l-black.webp'
import img1lBlue from '@/assets/products/1l-blue.webp'
import img4l from '@/assets/products/4l.webp'
import img4l2050 from '@/assets/products/4l-20w50.webp'
import img20l from '@/assets/products/20l.webp'
import img25lBlack from '@/assets/products/25l-black.webp'
import img25lWhite from '@/assets/products/25l-white.webp'
// import imgHalfDrum from '@/assets/products/half-drum.webp'
import imgDrum100 from '@/assets/products/drum-100.webp'
import imgDrum208 from '@/assets/products/drum-208.webp'
import imgRange from '@/assets/products/range.webp'

export type ProductCategory = 'Retail packs' | 'Commercial packs' | 'Bulk drums'
export const categories: ProductCategory[] = ['Retail packs', 'Commercial packs', 'Bulk drums']

export interface Spec {
  label: string
  /** `null` = not supplied yet; rendered as a clearly marked placeholder. */
  value: string | null
}

export interface Product {
  slug: string
  name: string
  category: ProductCategory
  size: string
  container: string
  image: string
  alt: string
  description: string
  /** Viscosity grade, only where printed on the supplied pack artwork. */
  grade?: string
  /** Fuel type, only where printed on the supplied pack artwork. */
  fuel?: string
  /** Benefit call-outs printed on the pack artwork. */
  packBenefits?: string[]
  featured?: boolean
}

const printedBenefits = ['Superior Engine Protection', 'Fuel Efficiency', 'Longer Engine Life']

export const products: Product[] = [
  {
    slug: 'shensol-oil-1-litre-black',
    name: 'Shensol Oil Premium Synthetic 1L',
    category: 'Retail packs',
    size: '1 Litre',
    container: 'Black bottle',
    image: img1lBlack,
    alt: 'Shensol Oil Premium Synthetic Engine Oil 1 litre black bottle',
    description:
      'Shensol Oil Premium Synthetic Engine Oil in the 1 litre black bottle: the everyday retail pack of the range.',
    packBenefits: printedBenefits,
  },
  {
    slug: 'shensol-oil-1-litre-20w-50',
    name: 'Shensol Oil 20W-50 Gasoline 1L',
    category: 'Retail packs',
    size: '1 Litre',
    container: 'Blue bottle',
    image: img1lBlue,
    alt: 'Shensol Oil Premium Synthetic Engine Oil 20W-50 Gasoline 1 litre blue bottle',
    description:
      'Shensol Oil Premium Synthetic Engine Oil, grade 20W-50 for gasoline engines, in the 1 litre blue bottle.',
    grade: '20W-50',
    fuel: 'Gasoline',
    featured: true,
  },
  {
    slug: 'shensol-oil-4-litre',
    name: 'Shensol Oil Premium Synthetic 4L',
    category: 'Retail packs',
    size: '4 Litres',
    container: 'Blue jerrycan',
    image: img4l,
    alt: 'Shensol Oil Premium Synthetic Engine Oil 4 litre blue jerrycan',
    description:
      'Shensol Oil Premium Synthetic Engine Oil in the 4 litre blue jerrycan with an integrated carry handle.',
    packBenefits: printedBenefits,
    featured: true,
  },
  {
    slug: 'shensol-oil-4-litre-20w-50',
    name: 'Shensol Oil 20W-50 Gasoline 4L',
    category: 'Retail packs',
    size: '4 Litres',
    container: 'Blue jerrycan',
    image: img4l2050,
    alt: 'Shensol Oil Premium Synthetic Engine Oil 20W-50 Gasoline 4 litre blue jerrycan',
    description:
      'Shensol Oil Premium Synthetic Engine Oil, grade 20W-50 for gasoline engines, in the 4 litre blue jerrycan.',
    grade: '20W-50',
    fuel: 'Gasoline',
  },
  {
    slug: 'shensol-oil-20-litre',
    name: 'Shensol Oil Premium Synthetic 20L',
    category: 'Commercial packs',
    size: '20 Litres',
    container: 'Pail with metal handle',
    image: img20l,
    alt: 'Shensol Oil Premium Synthetic Engine Oil 20W-50 Gasoline 20 litre pail',
    description:
      'Shensol Oil Premium Synthetic Engine Oil, grade 20W-50 for gasoline engines, in the 20 litre pail, a larger pack for workshops and fleets.',
    grade: '20W-50',
    fuel: 'Gasoline',
    featured: true,
  },
  {
    slug: 'shensol-oil-25-litre-black',
    name: 'Shensol Oil Premium Synthetic 25L',
    category: 'Commercial packs',
    size: '25 Litres',
    container: 'Black jerrycan',
    image: img25lBlack,
    alt: 'Shensol Oil Premium Synthetic Engine Oil 25 litre black jerrycan',
    description:
      'Shensol Oil Premium Synthetic Engine Oil in the 25 litre black jerrycan with a red cap.',
    packBenefits: printedBenefits,
    featured: true,
  },
  {
    slug: 'shensol-oil-25-litre-20w-50',
    name: 'Shensol Oil 20W-50 Gasoline 25L',
    category: 'Commercial packs',
    size: '25 Litres',
    container: 'White jerrycan',
    image: img25lWhite,
    alt: 'Shensol Oil Premium Synthetic Engine Oil 20W-50 Gasoline 25 litre white jerrycan',
    description:
      'Shensol Oil Premium Synthetic Engine Oil, grade 20W-50 for gasoline engines, in the 25 litre white jerrycan.',
    grade: '20W-50',
    fuel: 'Gasoline',
  },
  // {
  //   slug: 'shensol-oil-half-drum',
  //   name: 'Shensol Oil Premium Synthetic Half Drum',
  //   category: 'Bulk drums',
  //   size: 'Half drum (≈ 100 Litres)',
  //   container: 'Steel drum',
  //   image: imgHalfDrum,
  //   alt: 'Shensol Oil Premium Synthetic Engine Oil half drum, approximately 100 litres',
  //   description:
  //     'Shensol Oil Premium Synthetic Engine Oil in the half drum, approximately 100 litres, for bulk supply.',
  // },
  {
    slug: 'shensol-oil-100-litre-20w-50',
    name: 'Shensol Oil 20W-50 100L Drum',
    category: 'Bulk drums',
    size: '100 Litres',
    container: 'Steel drum',
    image: imgDrum100,
    alt: 'Shensol Oil Premium Synthetic Engine Oil 20W-50 100 litre drum',
    description:
      'Shensol Oil Premium Synthetic Engine Oil, grade 20W-50, in the 100 litre steel drum.',
    grade: '20W-50',
  },
  {
    slug: 'shensol-oil-200-litre-20w-50',
    name: 'Shensol Oil 20W-50 200L Drum',
    category: 'Bulk drums',
    size: '200 Litres',
    container: 'Steel drum',
    image: imgDrum208,
    alt: 'Shensol Oil Premium Synthetic Engine Oil 20W-50 200 litre drum',
    description:
      'Shensol Oil Premium Synthetic Engine Oil, grade 20W-50, in the 200 litre steel drum, the largest pack in the range.',
    grade: '20W-50',
  },
]

export const rangeImage = imgRange

export const getProduct = (slug: string) => products.find((p) => p.slug === slug)
export const featuredProducts = products.filter((p) => p.featured)

export function specsFor(p: Product): Spec[] {
  return [
    { label: 'Product line', value: 'Premium Synthetic Engine Oil' },
    { label: 'Pack size', value: p.size },
    { label: 'Container', value: p.container },
    { label: 'Viscosity grade', value: p.grade ?? null },
    { label: 'Fuel type', value: p.fuel ?? null },
    { label: 'API service rating', value: null },
    { label: 'Base oil / formulation', value: null },
  ]
}

export function relatedProducts(p: Product, count = 4) {
  const same = products.filter((x) => x.slug !== p.slug && x.category === p.category)
  const rest = products.filter((x) => x.slug !== p.slug && x.category !== p.category)
  return [...same, ...rest].slice(0, count)
}
