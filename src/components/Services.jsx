import { motion } from 'framer-motion'
import {
  GiMuscleUp, GiBrokenBone, GiBodyBalance,
  GiMedicalPack, GiRunningShoe, GiOfficeChair
} from 'react-icons/gi'
import { FiArrowRight } from 'react-icons/fi'
import siteConfig from '../siteConfig'

const iconMap = {
  GiMuscleUp,
  GiBrokenBone,
  GiBodyBalance,
  GiMedicalPack,
  GiRunningShoe,
  GiOfficeChair,
}

const serviceImages = [
  'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=70',
  'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=600&q=70',
  'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=70',
  'https://images.unsplash.com/photo-1607962837359-5e7e89f86776?w=600&q=70',
  'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600&q=70',
  'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=70',
]

export default function Services() {
  return (
    <section id="servicios" className="py-24 lg:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,229,255,0.04)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#00E5FF]/30 bg-[#00E5FF]/8 mb-6"
          >
            <span className="text-[#00E5FF] text-xs font-medium tracking-widest font-heading uppercase">
              Nuestros Servicios
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading font-bold text-4xl sm:text-5xl text-white mb-4"
          >
            Soluciones para{' '}
            <span className="text-transparent bg-clip-text" style={{ backgroundImage: 'linear-gradient(135deg, #00E5FF 0%, #7C3AFF 100%)' }}>
              cada paciente
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-[#8A9BC0] text-lg max-w-2xl mx-auto"
          >
            Desde rehabilitación post-fractura hasta terapia deportiva, ofrecemos tratamientos
            personalizados adaptados a tus necesidades específicas.
          </motion.p>
        </div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {siteConfig.services.map((service, i) => {
            const Icon = iconMap[service.icon]
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group relative rounded-2xl overflow-hidden border border-white/8 bg-white/5 backdrop-blur-sm hover:border-[#00E5FF]/30 hover:bg-white/8 transition-all duration-300 cursor-default"
              >
                {/* Image thumbnail */}
                <div className="h-44 overflow-hidden relative isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
                  <img
                    src={serviceImages[i]}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#0A0E1A]/80" />

                  {/* Icon badge */}
                  <div className="absolute bottom-4 left-4 w-10 h-10 rounded-lg bg-[#00E5FF]/20 backdrop-blur-sm border border-[#00E5FF]/30 flex items-center justify-center group-hover:bg-[#00E5FF]/30 transition-colors">
                    {Icon && <Icon className="w-5 h-5 text-[#00E5FF]" />}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-heading font-bold text-lg text-white mb-3 group-hover:text-[#00E5FF] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-[#8A9BC0] text-sm leading-relaxed">
                    {service.description}
                  </p>

                  <div className="mt-5 flex items-center gap-2 text-[#00E5FF] text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <a
                      href={siteConfig.business.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2"
                    >
                      Consultar <FiArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                {/* Neon border glow on hover */}
                <div className="absolute inset-0 rounded-2xl border border-[#00E5FF]/0 group-hover:border-[#00E5FF]/20 transition-all duration-300 pointer-events-none shadow-[inset_0_0_0_1px_rgba(0,229,255,0)] group-hover:shadow-[inset_0_0_20px_rgba(0,229,255,0.05)]" />
              </motion.div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-14"
        >
          <p className="text-[#8A9BC0] mb-6">
            ¿No encontrás tu condición? Contáctanos y te orientamos.
          </p>
          <a
            href={siteConfig.business.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-[#00E5FF]/40 text-[#00E5FF] font-heading font-semibold tracking-wide hover:bg-[#00E5FF]/10 transition-all duration-300"
          >
            Consultar mi caso
            <FiArrowRight className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
