/** Small two-tone chevron motif taken from the proportions of the brand mark. */
export function Chevrons({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none">
      <path d="M3 11 12 3l9 8v4l-9-8-9 8v-4Z" fill="#0A5FD8" />
      <path d="M3 19 12 11l9 8v2l-9-8-9 8v-2Z" fill="#E31F29" />
    </svg>
  )
}
