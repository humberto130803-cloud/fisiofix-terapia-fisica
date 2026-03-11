import { motion } from 'framer-motion'
import { FiMapPin, FiPhone, FiClock, FiMessageCircle } from 'react-icons/fi'
import siteConfig from '../siteConfig'

const openDays = siteConfig.hours.filter((h) => h.hours !== 'Por confirmar')

export default function Location() {
  return (
    <section id="contacto" className="py-24 lg:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(124,58,255,0.06)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#7C3AFF]/40 bg-[#7C3AFF]/10 mb-6"
          >
            <span className="text-[#9D6FFF] text-xs font-medium tracking-widest font-heading uppercase">
              Ubicación y Contacto
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading font-bold text-4xl sm:text-5xl text-white"
          >
            Estamos{' '}
            <span className="text-transparent bg-clip-text" style={{ backgroundImage: 'linear-gradient(135deg, #7C3AFF 0%, #00E5FF 100%)' }}>
              cerca de vos
            </span>
          </motion.h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          {/* Info card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* Address */}
            <div className="p-6 rounded-2xl border border-white/8 bg-white/5 backdrop-blur-sm">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#00E5FF]/15 border border-[#00E5FF]/30 flex items-center justify-center flex-shrink-0">
                  <FiMapPin className="w-5 h-5 text-[#00E5FF]" />
                </div>
                <div>
                  <h3 className="text-white font-heading font-semibold mb-1">Dirección</h3>
                  <p className="text-[#8A9BC0]">{siteConfig.business.address}</p>
                  <a
                    href="https://maps.google.com/?q=Fisiofix+Terapia+Física+Panama"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#00E5FF] text-sm mt-2 hover:underline"
                  >
                    Ver en Google Maps →
                  </a>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className="p-6 rounded-2xl border border-white/8 bg-white/5 backdrop-blur-sm">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#7C3AFF]/15 border border-[#7C3AFF]/30 flex items-center justify-center flex-shrink-0">
                  <FiPhone className="w-5 h-5 text-[#9D6FFF]" />
                </div>
                <div>
                  <h3 className="text-white font-heading font-semibold mb-1">Teléfono</h3>
                  <p className="text-[#8A9BC0]">{siteConfig.business.phone}</p>
                  <a
                    href={siteConfig.business.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#9D6FFF] text-sm mt-2 hover:underline"
                  >
                    Escribir por WhatsApp →
                  </a>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div className="p-6 rounded-2xl border border-white/8 bg-white/5 backdrop-blur-sm">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#00E5FF]/15 border border-[#00E5FF]/30 flex items-center justify-center flex-shrink-0">
                  <FiClock className="w-5 h-5 text-[#00E5FF]" />
                </div>
                <div className="flex-1">
                  <h3 className="text-white font-heading font-semibold mb-3">Horario</h3>
                  <div className="space-y-2">
                    {siteConfig.hours.map((h) => (
                      <div key={h.day} className="flex justify-between items-center">
                        <span className="text-[#8A9BC0] text-sm">{h.day}</span>
                        <span className={`text-sm font-medium ${h.hours === 'Por confirmar' ? 'text-[#8A9BC0]/50 italic' : 'text-[#00E5FF]'}`}>
                          {h.hours}
                        </span>
                      </div>
                    ))}
                  </div>
                  <p className="text-[#8A9BC0]/60 text-xs mt-3 italic">
                    * Confirmá el horario completo por WhatsApp
                  </p>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href={siteConfig.business.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 w-full py-4 rounded-2xl bg-[#00E5FF] text-[#0A0E1A] font-bold font-heading text-base tracking-wide shadow-[0_0_30px_rgba(0,229,255,0.4)] hover:shadow-[0_0_50px_rgba(0,229,255,0.6)] hover:scale-[1.02] transition-all duration-300"
            >
              <FiMessageCircle className="w-5 h-5" />
              Agendar Cita por WhatsApp
            </a>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative rounded-2xl overflow-hidden border border-white/8 isolate"
            style={{ WebkitTransform: 'translateZ(0)' }}
          >
            {/* Clinic photo as map placeholder */}
            <div className="relative h-[400px] lg:h-[550px]">
              <img
                src={siteConfig.images.clinic}
                alt="Fisiofix Terapia Física — Instalaciones"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0E1A]/80 via-[#0A0E1A]/20 to-transparent" />

              {/* Overlay info */}
              <div className="absolute bottom-6 left-6 right-6">
                <div className="p-5 rounded-xl bg-[#0A0E1A]/80 backdrop-blur-xl border border-white/10">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-2 h-2 rounded-full bg-[#00E5FF] animate-pulse" />
                    <span className="text-[#00E5FF] text-sm font-heading font-semibold">Fisiofix Terapia Física</span>
                  </div>
                  <p className="text-[#8A9BC0] text-xs">Plaza Paseo Drive, Corredor Norte, Panamá</p>
                  <a
                    href="https://maps.google.com/?q=Fisiofix+Terapia+Física+Panama"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-white text-xs mt-3 bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-full transition-colors"
                  >
                    <FiMapPin className="w-3 h-3" />
                    Abrir en Google Maps
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
