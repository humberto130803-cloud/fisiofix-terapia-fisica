import { motion } from 'framer-motion'
import siteConfig from '../siteConfig'

export default function TrustBar() {
  return (
    <section className="py-12 border-y border-white/5 bg-[#0D1220]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {siteConfig.stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="font-heading font-bold text-3xl sm:text-4xl text-transparent bg-clip-text"
                style={{ backgroundImage: 'linear-gradient(135deg, #00E5FF 0%, #7C3AFF 100%)' }}
              >
                {stat.value}
                {stat.suffix && stat.suffix !== '⭐' && stat.suffix !== 'sesión' && (
                  <span className="text-2xl">{stat.suffix}</span>
                )}
                {stat.suffix === '⭐' && <span className="ml-1">⭐</span>}
              </div>
              <div className="text-[#8A9BC0] text-sm mt-1 font-medium">
                {stat.label}
                {stat.suffix === 'sesión' && (
                  <span className="block text-[#00E5FF]/70 text-xs">primera sesión</span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
