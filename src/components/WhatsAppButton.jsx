import { motion } from 'framer-motion'
import { FiMessageCircle } from 'react-icons/fi'
import siteConfig from '../siteConfig'

export default function WhatsAppButton() {
  return (
    <motion.a
      href={siteConfig.business.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2, type: 'spring', stiffness: 300, damping: 20 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-full bg-[#25D366] text-white font-bold font-heading text-sm shadow-[0_4px_20px_rgba(37,211,102,0.5)] hover:shadow-[0_4px_30px_rgba(37,211,102,0.7)] transition-shadow sm:hidden"
      aria-label="Contactar por WhatsApp"
    >
      <FiMessageCircle className="w-5 h-5 flex-shrink-0" />
      WhatsApp
    </motion.a>
  )
}
