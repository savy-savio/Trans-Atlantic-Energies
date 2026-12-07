/**
 * Single source of truth for company details.
 * Any value with `placeholder: true` is NOT real company information yet.
 * It is shown on the site with a "placeholder" marker. Replace the value and set
 * `placeholder: false` (or delete the flag) and the marker disappears everywhere.
 */
export interface Field {
  value: string
  placeholder?: boolean
}

export const company = {
  legalName: 'TransAtlanticEnergies',
  brand: 'Shensol Oil',
  tagline: 'Premium Synthetic Engine Oil',
  email: { value: 'info@transatlanticenergiesltd-ng.com' } as Field,
  phone: { value: '09013308030' } as Field,
  address: { value: 'Gana Street, Maitama, Abuja FCT' } as Field,
  // hours: { value: 'Business hours to be supplied', placeholder: true } as Field,
  whatsappNumber: { value: '2349013308030' } as Field,
  /** Set `href` to a real URL to activate each social link. */
  socials: [
    { id: 'facebook', label: 'Facebook', href: null as string | null },
    { id: 'instagram', label: 'Instagram', href: null as string | null },
    { id: 'linkedin', label: 'LinkedIn', href: null as string | null },
    { id: 'youtube', label: 'YouTube', href: null as string | null },
  ],
}

export function whatsappLink(message = 'Hello Trans-Atlantic Energies, I would like to make an enquiry.') {
  return `https://wa.me/${company.whatsappNumber.value}?text=${encodeURIComponent(message)}`
}

export const navItems = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About us' },
  { to: '/what-we-do', label: 'What we do' },
  { to: '/products', label: 'Products' },
  { to: '/quality-safety', label: 'Quality & safety' },
  { to: '/careers', label: 'Careers' },
] as const