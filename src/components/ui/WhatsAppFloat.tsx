import { AnimatePresence, motion } from 'framer-motion'
import { whatsappLink } from '@/data/company'
import { useScrolled } from '@/hooks/useScrolled'
import { WhatsAppIcon } from './WhatsAppIcon'

export function WhatsAppFloat() {
  const show = useScrolled(320)
  return (
    <AnimatePresence>
      {show && (
        <motion.a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Shensol Oil on WhatsApp"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.6, y: 20 }}
          transition={{ type: 'spring', stiffness: 320, damping: 22 }}
          className="group fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_-6px_rgba(37,211,102,.7)] transition-colors hover:bg-[#1EBE5A] focus-ring sm:bottom-7 sm:right-7 sm:h-16 sm:w-16"
        >
          <span aria-hidden="true" className="absolute inset-0 animate-ping2 rounded-full bg-[#25D366]" />
          <WhatsAppIcon className="relative h-8 w-8 transition-transform group-hover:scale-110 sm:h-9 sm:w-9" />
        </motion.a>
      )}
    </AnimatePresence>
  )
}