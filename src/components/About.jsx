import { motion } from 'framer-motion'
import { FiCheckCircle } from 'react-icons/fi'
import siteConfig from '../siteConfig'

const values = [
  'Resultados visibles desde las primeras sesiones',
  'Comunicación clara y acompañamiento continuo',
  'Tratamientos personalizados a tu condición',
  'Experiencia en rehabilitación post-lesión y post-cirugía',
  'Atención a pacientes individuales y corporativos',
]

export default function About() {
  return (
    <section id="nosotros" className="py-24 lg:py-32 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[radial-gradient(ellipse_at_top_right,rgba(124,58,255,0.08)_0%,transparent_60%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            {/* Main image */}
            <div className="relative rounded-2xl overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
              <img
                src={siteConfig.images.about}
                alt="Sesión de fisioterapia profesional"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0E1A]/60 via-transparent to-transparent" />

              {/* Floating card */}
              <div className="absolute bottom-6 left-6 right-6 p-5 rounded-xl bg-white/8 backdrop-blur-xl border border-white/10">
                <div className="flex items-center gap-3">
                  <div className="flex">
                    {[1,2,3,4,5].map((s) => (
                      <span key={s} className="text-yellow-400 text-lg">★</span>
                    ))}
                  </div>
                  <span className="text-white font-semibold">5.0 en Google</span>
                </div>
                <p className="text-[#8A9BC0] text-sm mt-1">
                  "Se nota la mejora desde las primeras sesiones."
                </p>
              </div>
            </div>

            {/* Clinic photo */}
            <div className="absolute -top-6 -right-6 w-36 h-36 rounded-xl overflow-hidden border-2 border-[#00E5FF]/30 shadow-[0_0_20px_rgba(0,229,255,0.2)] hidden lg:block">
              <img
                src={siteConfig.images.clinic}
                alt="Instalaciones de Fisiofix"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Text side */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#7C3AFF]/40 bg-[#7C3AFF]/10 mb-6"
            >
              <span className="text-[#9D6FFF] text-xs font-medium tracking-widest font-heading uppercase">
                Quiénes Somos
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-heading font-bold text-4xl sm:text-5xl text-white mb-6 leading-tight"
            >
              Dedicados a tu{' '}
              <span className="text-transparent bg-clip-text" style={{ backgroundImage: 'linear-gradient(135deg, #00E5FF 0%, #7C3AFF 100%)' }}>
                recuperación
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-[#8A9BC0] text-lg leading-relaxed mb-8"
            >
              En <strong className="text-white">Fisiofix Terapia Física</strong>, combinamos experiencia clínica y
              un enfoque humano para ayudarte a recuperar tu calidad de vida. Nuestro equipo se distingue
              por la claridad en la comunicación y el acompañamiento durante todo el proceso de rehabilitación.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="text-[#8A9BC0] leading-relaxed mb-10"
            >
              Estamos ubicados en <strong className="text-white">Plaza Paseo Drive, Corredor Norte, Panamá</strong> —
              una clínica diseñada para brindarte comodidad y los mejores resultados terapéuticos.
            </motion.p>

            {/* Values list */}
            <ul className="space-y-3">
              {values.map((v, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
                  className="flex items-start gap-3 text-[#8A9BC0]"
                >
                  <FiCheckCircle className="w-5 h-5 text-[#00E5FF] flex-shrink-0 mt-0.5" />
                  <span>{v}</span>
                </motion.li>
              ))}
            </ul>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.7 }}
              className="mt-10"
            >
              <a
                href={siteConfig.business.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#00E5FF] to-[#7C3AFF] text-white font-bold font-heading tracking-wide transition-all duration-300 hover:opacity-90 hover:scale-105 shadow-[0_0_25px_rgba(0,229,255,0.3)]"
              >
                Consultar por WhatsApp
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
