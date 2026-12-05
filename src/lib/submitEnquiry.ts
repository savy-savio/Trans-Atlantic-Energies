export interface Enquiry {
  name: string
  email: string
  phone: string
  subject: string
  message: string
}

/**
 * Phase 1 is a frontend-only informational site, so there is no backend yet.
 * TODO (next phase): replace the body of this function with a real request, for example
 *   await fetch('/api/enquiries', { method: 'POST', headers: {...}, body: JSON.stringify(data) })
 * or a hosted form/email service. Until then NOTHING is transmitted from the browser.
 */
export async function submitEnquiry(data: Enquiry): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, 900))
  if (import.meta.env.DEV) console.info('[enquiry captured locally, not transmitted]', data)
}
