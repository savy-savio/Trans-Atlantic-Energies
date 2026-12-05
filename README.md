# Shensol Oil | Trans-Atlantic Energies corporate website (Phase 1)

Design follows the supplied reference: navy top bar and centred hexagon logo badge, condensed uppercase headings (Oswald) with script
accents (Kaushan Script), slanted hero edge, slanted service cards with a raised centre card, navy "Why choose" panel, product carousel
with a raised centre card, hexagon "How it works" steps, CTA band, service-area block and navy footer. The reference's orange is the logo
red and its navy is a deep shade of the logo blue.

The reference's hero uses a photo, the mascot and a van. None of those were supplied, so the hero uses the Shensol product stack and
the standing 4L pack takes the mascot's place. Add real photography later by layering it into `components/home/Hero.tsx`.

React + Vite + TypeScript + Tailwind CSS + React Router + Lucide + Framer Motion.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview
```

## Brand colours (extracted from the official logo)

| Token | HEX | Source |
|---|---|---|
| `brand-blue` | `#0A5FD8` | Outer chevron |
| `brand-red` | `#E31F29` | Inner chevron |
| `brand-grey` | `#7B7F88` | Base arc |
| `brand-navy`, `brand-navy-deep` | `#0A2A66`, `#061A42` | Darker shades of the logo blue for depth and text contrast |
| `brand-mist`, `brand-sky` | `#F3F6FB`, `#E7F0FD` | Very light tints of the logo blue (neutral backgrounds) |

All tokens live in `tailwind.config.js`. The logo mark (`src/assets/brand/logo-mark.png`) is the supplied v14 file with only its white
background made transparent. Colours and proportions are untouched. The untouched v15 (with wordmark) is kept in `src/assets/brand/`.
The company name next to the mark is live text.

## Where to put real company information

* `src/data/company.ts` – email, phone, address, hours, WhatsApp number, social links. Every value flagged `placeholder: true`
  is shown with a "placeholder" marker; set it to `false` once real and the marker disappears everywhere.
  **The WhatsApp number must be set in international format (digits only) for the WhatsApp links to work.**
* `src/data/products.ts` – product list. Specs appear only where printed on the supplied packs; everything else shows "To be supplied".
* `src/data/content.ts` – What we do copy, values, document slots. Vision, mission and values are **draft wording** for approval.
* `src/lib/submitEnquiry.ts` – the contact form has full validation but **does not send anywhere yet**. Wire it to an email/backend service.
* Certificates and technical documents: drop files in `public/documents/` and link them on the Quality page.

## Structure

```
src/
  assets/        brand logo + optimised product images (WebP, background removed)
  components/
    layout/      Header, Footer, Logo, ScrollToTop
    ui/          Button, Reveal/Stagger, Section, PageHero, ProductCard, ContactForm, ...
    home/        Homepage sections
  data/          company, products, content
  pages/         Home, About, WhatWeDo, Products, ProductDetail, Quality, Contact, NotFound
```

## Animations (all respect `prefers-reduced-motion`)

Hero load sequence (chevrons draw, headline reveal, product stack rises then floats), animated nav indicator, circular-reveal
mobile menu, scroll progress bar, staggered reveals, filter tabs with animated layout, 3D-tilt product image, drawn process line,
marquee of pack sizes, animated form errors and success check.

## Out of scope for this phase

Scratch-code/QR/SMS verification, partner portals, distributor and mechanic systems, admin dashboard, complaints backend, payments.
