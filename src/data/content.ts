import { ClipboardCheck, Droplets, Factory, Fuel, Globe2, Leaf, PackageCheck, Truck, Wrench, Zap, type LucideIcon } from 'lucide-react'

export interface Operation {
  id: string
  title: string
  icon: LucideIcon
  summary: string
  detail: string
}

/**
 * Operations are taken from the company brief: lubricant and engine oil business, product
 * development and brand ownership, manufacturing partnerships, quality management,
 * distribution and market expansion. Wording is intentionally general until the company supplies detail.
 */
export const operations: Operation[] = [
  {
    id: 'lubricants',
    title: 'Lubricant and engine oil business',
    icon: Droplets,
    summary: 'Shensol Oil is a premium synthetic engine oil brand supplied in retail, commercial and bulk packs.',
    detail:
      'The business centres on lubricants and engine oil. The Shensol Oil range is presented as Premium Synthetic Engine Oil and is packed in sizes from 1 litre bottles to over 1000 litres drum, so it can serve individual drivers, workshops and bulk buyers.',
  },
  {
    id: 'brand',
    title: 'Product development and brand ownership',
    icon: PackageCheck,
    summary: 'Trans-Atlantic Energies owns the Shensol Oil brand and its product presentation.',
    detail:
      'As brand owner, Trans-Atlantic Energies is responsible for the Shensol Oil identity, its packaging and the way its products are described and presented to customers.',
  },
  {
    id: 'manufacturing',
    title: 'Manufacturing partnerships',
    icon: Factory,
    summary: 'Shensol Oil products are produced through manufacturing partnerships.',
    detail:
      'Working with manufacturing partners lets the brand focus on product, quality and market.',
  },
  {
    id: 'quality',
    title: 'Product quality management',
    icon: ClipboardCheck,
    summary: 'Quality management is part of how the Shensol Oil business operates.',
    detail:
      'Quality management covers the product from specification through to the finished pack.',
  },
  {
    id: 'distribution',
    title: 'Distribution operations',
    icon: Truck,
    summary: 'Shensol Oil is distributed in pack sizes that suit retail, workshop and bulk customers.',
    detail:
      'Pack sizes from 1 litre to over 1000 litres, allow Shensol Oil to be supplied to different kinds of customer.',
  },
  {
    id: 'expansion',
    title: 'Market expansion',
    icon: Globe2,
    summary: 'Trans-Atlantic Energies is working to bring Shensol Oil to more customers and markets.',
    detail:
      'Growing the reach of the Shensol Oil brand is part of the company’s plans.',
  },
]

export const journey = [
  { title: 'Develop', text: 'Brand and product development led by Trans-Atlantic Energies.' },
  { title: 'Manufacture', text: 'Production through manufacturing partnerships.' },
  { title: 'Check quality', text: 'Quality management applied to the finished product.' },
  { title: 'Distribute', text: 'Supply in packs from 1 litre to over 1000 litres drum, and bulk custom orders' },
  { title: 'Expand', text: 'Reaching more customers and markets over time.' },
]

export const values = [
  { title: 'Integrity', text: 'We do business honestly, transparently and ethically.' },
  { title: 'Quality', text: 'Every product and service we deliver meets rigorous standards.' },
  { title: 'Reliability', text: 'Downtime costs money, so we deliver on time and as promised.' },
  { title: 'Safety', text: 'The wellbeing of our people, clients and environment guides every operation.' },
  { title: 'Innovation', text: 'We embrace better technologies and smarter solutions to serve you more effectively.' },
  { title: 'Sustainability', text: 'We invest in cleaner energy and responsible practices that protect the environment for future generations.' },
  { title: 'Partnership', text: 'Your success is our success. We build relationships, not just transactions.' },
]

export const mantra = 'Cleaner energy today, safer environment tomorrow'

export const packBenefits = [
  { title: 'Superior engine protection', text: 'Reduces friction and wear, resists thermal breakdown, and keeps engines clean' },
  { title: 'Fuel efficiency', text: 'Reduces internal engine friction and help you stretch every litre further at the pump' },
  { title: 'Longer engine life', text: 'Built to keep your engine running cleaner and stronger for thousands of extra kilometres' },
]

export const documentSlots = [
  { title: 'Certificates of analysis', note: 'Batch test results' },
  { title: 'Technical data sheets', note: 'Per-product specifications' },
  { title: 'Safety data sheets', note: 'Handling and storage guidance' },
  { title: 'Quality certifications', note: 'Management system and standards' },
]

/* ------------------------------------------------------------------ */
/* Company content (from the About Transatlantic Energies document)    */
/* ------------------------------------------------------------------ */

export const headline = 'Powering Progress, Across Borders and Beyond'

export const companyIntro = [
  'Trans-Atlantic Energies is a dynamic, integrated energy company built to fuel homes, industries and ambitions. We operate across the energy value chain, from the marketing, distribution and supply of petroleum products to petroleum equipment, power generation, green energy solutions and the production of our signature Shensol Oil lubricants.',
  'The name reflects who we are: a company that bridges markets, connects resources to needs and delivers energy solutions across regions with consistency and integrity. Whether you are a fleet operator, an industrial plant, a retail outlet or a growing business, we are the dependable energy partner that keeps your operations moving.',
]

export const story = [
  'We began with a simple conviction: reliable energy is the foundation of every thriving economy. Too many businesses struggle with inconsistent supply, substandard products and partners who disappear when challenges arise. We set out to change that by building a company that combines technical expertise, strong supply networks and an uncompromising commitment to quality and trust.',
  'Today, Trans-Atlantic Energies is a multi-faceted energy company serving a diverse client base. We keep growing, but our promise stays the same: the right energy, delivered right, every time.',
]

export const mission =
  'To deliver safe, reliable and efficient energy solutions, both conventional and renewable, that power businesses, strengthen communities and drive sustainable economic growth.'

export const vision =
  'To be a leading, trusted name in the energy sector, recognised for quality products, operational excellence and leadership in the transition to cleaner energy.'

export interface Service {
  id: string
  title: string
  icon: LucideIcon
  /** One-line version used on the landing page. */
  short: string
  lead: string
  body: string
  listTitle?: string
  items?: { label: string; text?: string }[]
  closing?: string
}

export const services: Service[] = [
  {
    id: 'petroleum',
    title: 'Petroleum products marketing, distribution and supply',
    icon: Fuel,
    short: 'Petrol, diesel, kerosene, LPG and other refined products, delivered pure, on time and in full.',
    lead: 'Energy that moves only when you need it to.',
    body: 'We market, distribute and supply a full range of quality petroleum products.',
    listTitle: 'Products',
    items: [
      { label: 'Premium Motor Spirit (PMS / Petrol)' },
      { label: 'Automotive Gas Oil (AGO / Diesel)' },
      { label: 'Dual Purpose Kerosene (DPK)' },
      { label: 'Liquefied Petroleum Gas (LPG) and other refined products' },
    ],
    closing:
      'Our efficient logistics network and strict quality-control practices ensure every litre reaches you pure, on time and in full, whether you are fuelling a transport fleet, an industrial plant, a filling station or a power facility.',
  },
  {
    id: 'equipment',
    title: 'Supply of petroleum equipment',
    icon: Wrench,
    short: 'Dependable, high-performance equipment for the oil and gas industry and related sectors.',
    lead: 'Strong operations need the right tools.',
    body: 'We supply dependable, high-performance petroleum equipment for the oil and gas industry and its related sectors.',
    listTitle: 'Equipment',
    items: [
      { label: 'Fuel dispensing pumps and station equipment' },
      { label: 'Storage tanks and handling systems' },
      { label: 'Pipes, valves, fittings and accessories' },
      { label: 'Filtration, metering and safety equipment' },
    ],
    closing:
      'We source quality equipment that meets industry standards, helping you build, upgrade and maintain efficient, safe and compliant facilities.',
  },
  {
    id: 'generation',
    title: 'Energy generation',
    icon: Zap,
    short: 'Cleaner, dependable power that keeps homes, businesses and industries running without interruption.',
    lead: 'Reliable power is the lifeblood of productivity.',
    body: 'Trans-Atlantic Energies delivers cleaner energy generation solutions that keep homes, businesses and industries running without interruption.',
    closing:
      'We focus on dependable, efficient power that reduces downtime, controls operating costs and supports growth, tailored to the specific demands of each client.',
  },
  {
    id: 'green-energy',
    title: 'Green energy solutions',
    icon: Leaf,
    short: 'Solar, hybrid and off-grid power, and efficiency solutions for a cleaner, more sustainable future.',
    lead: 'The world is changing how it powers itself, and so are we.',
    body: 'We are committed to helping businesses, communities and institutions make the transition to cleaner, more sustainable energy without sacrificing reliability or affordability.',
    listTitle: 'Our green energy offering',
    items: [
      { label: 'Solar power systems', text: 'Installation of solar panels, inverters and battery storage for homes, businesses and industrial sites.' },
      { label: 'Hybrid power solutions', text: 'Integrated systems that combine solar with conventional generation to cut fuel costs and guarantee uninterrupted supply.' },
      { label: 'Energy efficiency solutions', text: 'Guidance and technologies that help you consume less, waste less and save more.' },
      { label: 'Clean energy for off-grid and remote locations', text: 'Dependable power where the grid cannot reach.' },
      { label: 'Cleaner fuel alternatives', text: 'Promoting products such as LPG and other lower-emission options.' },
    ],
    closing:
      'Green energy is not a side project for us. It is part of how we see the future of the industry: traditional and renewable energy working side by side to deliver power that is reliable, affordable and responsible.',
  },
  {
    id: 'shensol',
    title: 'Shensol Oil lubricants: our signature brand',
    icon: Droplets,
    short: 'Our own range of high-quality lubricants, made to protect engines and extend equipment life.',
    lead: 'At the heart of our offering is Shensol, our own range of high-quality lubricants.',
    body: 'Engineered to reduce friction, resist wear, manage heat and extend equipment life, Shensol lubricants are formulated for a wide range of machines.',
    listTitle: 'Formulated for',
    items: [
      { label: 'Automotive engines: cars, trucks, buses and motorcycles' },
      { label: 'Heavy-duty and industrial machinery' },
      { label: 'Generators and power equipment' },
      { label: 'Transmission, gear and hydraulic systems' },
    ],
    closing: 'Whether it is a family car, a commercial fleet or a heavy industrial plant, Shensol keeps engines running smoother, longer and stronger.',
  },
]

export const whyChooseCompany = [
  { title: 'An integrated energy partner', text: 'From fuel and equipment to power and lubricants, one trusted source for your energy needs, saving you time, cost and complexity.' },
  { title: 'Uncompromising quality', text: 'We do not cut corners. Our products are sourced, produced and handled to the highest standards.' },
  { title: 'Dependable supply chain', text: 'Robust logistics keep your supply consistent, so you can plan with confidence.' },
  { title: 'Technical expertise', text: 'A knowledgeable team that understands the industry and offers practical guidance, not just products.' },
  { title: 'Customer-centred approach', text: 'We listen, we respond and we tailor solutions to your needs.' },
  { title: 'Safety, responsibility and a greener future', text: 'A strong commitment to safety, regulatory compliance and environmental stewardship, helping clients move toward cleaner energy.' },
]

export const whoWeServe = [
  'Transport and logistics companies',
  'Manufacturing and industrial firms',
  'Construction and mining operations',
  'Homes, estates and communities seeking cleaner, more cost-effective power',
  'Filling stations and retail outlets',
  'Power and utility providers',
  'Commercial businesses and institutions',
  'Individual and fleet vehicle owners',
]
