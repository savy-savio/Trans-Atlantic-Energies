import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export const SITE_URL = 'https://transatlanticenergiesltd-ng.com'
const SITE_NAME = 'Trans-Atlantic Energies'

interface SeoProps {
  /** Unique page title (keep under ~60 characters). */
  title: string
  /** Unique meta description (keep under ~160 characters). */
  description: string
  /** Set true on pages that must not appear in search results (e.g. the 404 page). */
  noindex?: boolean
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertCanonical(href: string | null) {
  if (href === null) {
    document.head.querySelector('link[rel="canonical"]')?.remove()
    return
  }
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', 'canonical')
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

/**
 * Sets the page title, meta description, canonical URL and social tags.
 * Renders nothing. The canonical URL is built from the pathname only, so
 * query strings (?category=, ?product=) never create duplicate canonicals.
 */
export function Seo({ title, description, noindex = false }: SeoProps) {
  const { pathname } = useLocation()

  useEffect(() => {
    const clean = pathname === '/' ? '/' : pathname.replace(/\/+$/, '')
    const canonical = `${SITE_URL}${clean}`

    document.title = title
    upsertMeta('name', 'description', description)
    // A noindex page (404) must not declare a canonical URL.
    upsertCanonical(noindex ? null : canonical)

    upsertMeta('property', 'og:type', 'website')
    upsertMeta('property', 'og:site_name', SITE_NAME)
    upsertMeta('property', 'og:title', title)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:url', noindex ? SITE_URL + '/' : canonical)
    upsertMeta('name', 'twitter:card', 'summary')
    upsertMeta('name', 'twitter:title', title)
    upsertMeta('name', 'twitter:description', description)

    const robots = document.head.querySelector<HTMLMetaElement>('meta[name="robots"]')
    if (noindex) upsertMeta('name', 'robots', 'noindex, follow')
    else robots?.remove()
  }, [title, description, noindex, pathname])

  return null
}