import { motion } from 'framer-motion'
import { FiMessageCircle, FiChevronDown } from 'react-icons/fi'
import siteConfig from '../siteConfig'

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <img
          src={siteConfig.images.hero}
          alt="Fisioterapia profesional"
          className="w-full h-full object-cover"
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-[#0A0E1A]/75" />
        {/* Gradient mesh */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_50%,rgba(124,58,255,0.25)_0%,transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(0,229,255,0.2)_0%,transparent_55%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_90%,rgba(0,229,255,0.1)_0%,transparent_50%)]" />
      </div>

      {/* Animated grid lines */}
      <div
        className="absolute inset-0 z-0 opacity-[0.04]"
        style={{
          backgroundImage: 'linear-gradient(rgba(0,229,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,255,1) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#00E5FF]/30 bg-[#00E5FF]/10 backdrop-blur-sm mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-[#00E5FF] animate-pulse" />
          <span className="text-[#00E5FF] text-sm font-medium tracking-widest font-heading uppercase">
            Fisioterapia · Panamá
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="font-heading font-bold text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white leading-[1.05] mb-6"
        >
          Recuperá tu{' '}
          <span
            className="text-transparent bg-clip-text"
            style={{
              backgroundImage: 'linear-gradient(135deg, #00E5FF 0%, #7C3AFF 100%)',
            }}
          >
            movilidad.
          </span>
          <br />
          <span className="text-[#F0F4FF]">Retomá tu vida.</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-[#8A9BC0] text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Tratamientos de fisioterapia personalizados con{' '}
          <strong className="text-white">resultados visibles desde las primeras sesiones</strong>. Calificación 5.0 ⭐ en Google.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href={siteConfig.business.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 px-8 py-4 rounded-full bg-[#00E5FF] text-[#0A0E1A] font-bold font-heading text-base tracking-wide transition-all duration-300 shadow-[0_0_30px_rgba(0,229,255,0.5)] hover:shadow-[0_0_50px_rgba(0,229,255,0.7)] hover:scale-105"
          >
            <FiMessageCircle className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            Agendar Cita por WhatsApp
          </a>
          <a
            href="#servicios"
            className="flex items-center gap-2 px-8 py-4 rounded-full border border-white/20 text-white font-medium text-base hover:border-[#00E5FF]/50 hover:bg-white/5 transition-all duration-300"
          >
            Ver Servicios
          </a>
        </motion.div>

        {/* Trust indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.65 }}
          className="mt-12 flex flex-wrap justify-center gap-6 text-sm text-[#8A9BC0]"
        >
          {['✓ Calificación 5.0 en Google', '✓ Resultados desde la 1ª sesión', '✓ Atención personalizada'].map((item) => (
            <span key={item} className="flex items-center gap-1">
              {item}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#nosotros"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[#00E5FF]/50 hover:text-[#00E5FF] transition-colors"
      >
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <FiChevronDown className="w-7 h-7" />
        </motion.div>
      </motion.a>
    </section>
  )
}
