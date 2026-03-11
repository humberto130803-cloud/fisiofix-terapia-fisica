import { motion } from 'framer-motion'
import { FiMessageCircle, FiPhone } from 'react-icons/fi'
import siteConfig from '../siteConfig'

export default function CTA() {
  return (
    <section className="py-24 relative overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src={siteConfig.images.medical}
          alt="Fisioterapia profesional"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-[#0A0E1A]/85" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,229,255,0.12)_0%,transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(124,58,255,0.15)_0%,transparent_60%)]" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#00E5FF]/30 bg-[#00E5FF]/10 backdrop-blur-sm mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-[#00E5FF] animate-pulse" />
          <span className="text-[#00E5FF] text-xs font-medium tracking-widest font-heading uppercase">
            ¡Empezá hoy!
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl text-white mb-6 leading-tight"
        >
          ¿Listo para{' '}
          <span className="text-transparent bg-clip-text" style={{ backgroundImage: 'linear-gradient(135deg, #00E5FF 0%, #7C3AFF 100%)' }}>
            recuperarte?
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-[#8A9BC0] text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Agendá tu consulta hoy y comenzá un tratamiento personalizado que te devuelva la
          movilidad y calidad de vida que merecés.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href={siteConfig.business.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 px-8 py-4 rounded-full bg-[#00E5FF] text-[#0A0E1A] font-bold font-heading text-base tracking-wide transition-all duration-300 shadow-[0_0_40px_rgba(0,229,255,0.5)] hover:shadow-[0_0_60px_rgba(0,229,255,0.7)] hover:scale-105"
          >
            <FiMessageCircle className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            Agendar por WhatsApp
          </a>
          <a
            href={`tel:${siteConfig.business.phone}`}
            className="flex items-center gap-3 px-8 py-4 rounded-full border border-white/20 text-white font-medium text-base hover:border-white/40 hover:bg-white/5 transition-all duration-300 backdrop-blur-sm"
          >
            <FiPhone className="w-5 h-5" />
            {siteConfig.business.phone}
          </a>
        </motion.div>

        {/* Trust chips */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-12 flex flex-wrap justify-center gap-4"
        >
          {['★ 5.0 Google Reviews', '✓ Atención Personalizada', '✓ Corredor Norte, Panamá'].map((item) => (
            <span
              key={item}
              className="px-4 py-2 rounded-full text-sm text-[#8A9BC0] border border-white/10 bg-white/5 backdrop-blur-sm"
            >
              {item}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
