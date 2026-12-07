export interface Enquiry {
  name: string
  email: string
  phone: string
  subject: string
  message: string
}

export type EnquiryErrorKind = 'validation' | 'rate-limit' | 'timeout' | 'network' | 'server' | 'config'

/** Thrown by submitEnquiry. `message` is always safe and friendly to show to a visitor. */
export class EnquiryError extends Error {
  readonly kind: EnquiryErrorKind
  /** Per-field messages from the server (only for kind "validation"), keyed by the form's field names. */
  readonly fieldErrors: Partial<Record<keyof Enquiry, string>>

  constructor(kind: EnquiryErrorKind, message: string, fieldErrors: Partial<Record<keyof Enquiry, string>> = {}) {
    super(message)
    this.name = 'EnquiryError'
    this.kind = kind
    this.fieldErrors = fieldErrors
  }
}

interface ApiResponse {
  success?: boolean
  code?: string
  message?: string
  errors?: { field: string; message: string }[]
  data?: { reference?: string; receivedAt?: string }
}

export interface SubmitOptions {
  /** Overrides VITE_API_URL (used for testing). */
  apiUrl?: string
  /** How long to wait before giving up. A sleeping free-tier server can take ~1 minute to wake. */
  timeoutMs?: number
}

const DEFAULT_TIMEOUT_MS = 60_000

// The backend calls the name field "fullName"; the form calls it "name".
const FIELD_MAP: Record<string, keyof Enquiry> = {
  fullName: 'name',
  email: 'email',
  phone: 'phone',
  subject: 'subject',
  message: 'message',
}

function apiBase(override?: string): string {
  const configured = (override ?? (import.meta.env.VITE_API_URL as string | undefined) ?? '').trim()
  if (configured) return configured.replace(/\/+$/, '')
  if (import.meta.env.DEV) return 'https://trans-atlantic-energies-backend.onrender.com/api/v1'
  throw new EnquiryError('config', 'The contact form is not available right now. Please contact us on WhatsApp.')
}

/**
 * Sends the contact form to the backend (POST {VITE_API_URL}/enquiries).
 * Resolves on success; throws an EnquiryError otherwise.
 */
export async function submitEnquiry(data: Enquiry, options: SubmitOptions = {}): Promise<{ reference?: string }> {
  const url = `${apiBase(options.apiUrl)}/enquiries`

  const body: Record<string, string> = {
    fullName: data.name.trim(),
    email: data.email.trim(),
    subject: data.subject.trim(),
    message: data.message.trim(),
  }
  if (data.phone.trim()) body.phone = data.phone.trim()

  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), options.timeoutMs ?? DEFAULT_TIMEOUT_MS)

  let response: Response
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
      signal: controller.signal,
    })
    } catch (err) {
    console.error('[submitEnquiry] request failed:', url, err)
    if (controller.signal.aborted) {
      throw new EnquiryError('timeout', 'The server took too long to respond. Please try again in a moment.')
    }
    throw new EnquiryError('network', "We couldn't reach our server. Please check your connection and try again.")
  } finally {
    clearTimeout(timer)
  }

  const payload = (await response.json().catch(() => null)) as ApiResponse | null

  if (response.ok && payload?.success !== false) {
    return { reference: payload?.data?.reference }
  }

  if (response.status === 400 && payload?.code === 'VALIDATION_ERROR' && payload.errors?.length) {
    const fieldErrors: Partial<Record<keyof Enquiry, string>> = {}
    for (const item of payload.errors) {
      const key = FIELD_MAP[item.field]
      if (key && !fieldErrors[key]) fieldErrors[key] = item.message
    }
    throw new EnquiryError('validation', payload.message ?? 'Please check the highlighted fields and try again.', fieldErrors)
  }

  if (response.status === 429) {
    throw new EnquiryError(
      'rate-limit',
      'You have sent several messages in a short time. Please wait a few minutes and try again.',
    )
  }

  throw new EnquiryError('server', 'Something went wrong on our side. Please try again, or use WhatsApp.')
}