import { motion } from 'framer-motion'
import { FiMessageCircle, FiUsers, FiPackage, FiStar } from 'react-icons/fi'
import siteConfig from '../siteConfig'

const promos = [
  {
    icon: FiStar,
    title: 'Evaluación Inicial',
    description: 'Consulta de valoración para conocer tu condición y diseñar un plan de tratamiento personalizado.',
    badge: 'Consultar disponibilidad',
    color: '#00E5FF',
  },
  {
    icon: FiPackage,
    title: 'Paquetes de Sesiones',
    description: 'Ahorrá con paquetes de múltiples sesiones. Ideal para procesos de rehabilitación extendidos.',
    badge: 'Consultar precios',
    color: '#7C3AFF',
  },
  {
    icon: FiUsers,
    title: 'Descuento Corporativo',
    description: 'Servicios especiales para empresas y equipos de trabajo. Atención de grupos y programas de salud laboral.',
    badge: 'Para empresas',
    color: '#00E5FF',
  },
]

export default function Promo() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Gradient background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(0,229,255,0.06)_0%,transparent_60%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-14">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-heading font-bold text-4xl sm:text-5xl text-white mb-4"
          >
            Opciones{' '}
            <span className="text-transparent bg-clip-text" style={{ backgroundImage: 'linear-gradient(135deg, #00E5FF 0%, #7C3AFF 100%)' }}>
              para todos
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-[#8A9BC0] text-lg max-w-xl mx-auto"
          >
            Consultá sobre planes y servicios especiales. Adaptamos la solución a tus necesidades.
          </motion.p>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {promos.map((promo, i) => {
            const Icon = promo.icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative p-6 rounded-2xl border border-white/8 bg-white/5 backdrop-blur-sm hover:border-[#00E5FF]/20 transition-all duration-300 group"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 border"
                  style={{
                    backgroundColor: `${promo.color}15`,
                    borderColor: `${promo.color}30`,
                  }}
                >
                  <Icon className="w-6 h-6" style={{ color: promo.color }} />
                </div>
                <h3 className="font-heading font-bold text-xl text-white mb-3 group-hover:text-[#00E5FF] transition-colors">
                  {promo.title}
                </h3>
                <p className="text-[#8A9BC0] text-sm leading-relaxed mb-5">
                  {promo.description}
                </p>
                <span
                  className="inline-flex px-3 py-1 rounded-full text-xs font-medium font-heading border"
                  style={{
                    backgroundColor: `${promo.color}10`,
                    borderColor: `${promo.color}30`,
                    color: promo.color,
                  }}
                >
                  {promo.badge}
                </span>
              </motion.div>
            )
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <a
            href={siteConfig.business.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#00E5FF] text-[#0A0E1A] font-bold font-heading text-base tracking-wide transition-all duration-300 shadow-[0_0_30px_rgba(0,229,255,0.4)] hover:shadow-[0_0_50px_rgba(0,229,255,0.6)] hover:scale-105"
          >
            <FiMessageCircle className="w-5 h-5" />
            Consultar Opciones por WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  )
}
