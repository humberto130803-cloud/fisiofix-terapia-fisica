import { motion } from 'framer-motion'
import siteConfig from '../siteConfig'

export default function Reviews() {
  return (
    <section id="resenas" className="py-24 lg:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-[#0D1220]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(124,58,255,0.1)_0%,transparent_60%)] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
              Reseñas de Pacientes
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-heading font-bold text-4xl sm:text-5xl text-white mb-4"
          >
            Lo que dicen{' '}
            <span className="text-transparent bg-clip-text" style={{ backgroundImage: 'linear-gradient(135deg, #7C3AFF 0%, #00E5FF 100%)' }}>
              nuestros pacientes
            </span>
          </motion.h2>

          {/* Rating summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-center justify-center gap-3 mt-4"
          >
            <div className="flex">
              {[1,2,3,4,5].map((s) => (
                <span key={s} className="text-yellow-400 text-2xl">★</span>
              ))}
            </div>
            <span className="font-heading font-bold text-3xl text-white">5.0</span>
            <span className="text-[#8A9BC0]">en Google Reviews</span>
          </motion.div>
        </div>

        {/* Reviews grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {siteConfig.reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative p-6 rounded-2xl border border-white/8 bg-white/5 backdrop-blur-sm hover:border-[#7C3AFF]/30 transition-all duration-300"
            >
              {/* Quote mark */}
              <div className="text-5xl font-serif text-[#7C3AFF]/30 leading-none mb-3 font-heading">"</div>

              {/* Stars */}
              <div className="flex gap-0.5 mb-4">
                {[1,2,3,4,5].map((s) => (
                  <span key={s} className="text-yellow-400 text-sm">★</span>
                ))}
              </div>

              {/* Review text */}
              <p className="text-[#8A9BC0] leading-relaxed text-sm mb-6 flex-grow">
                "{review.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-white/8">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#00E5FF] to-[#7C3AFF] flex items-center justify-center font-bold text-[#0A0E1A] text-sm font-heading">
                  {review.avatar}
                </div>
                <div>
                  <div className="text-white font-medium text-sm">{review.name}</div>
                  <div className="text-[#8A9BC0] text-xs flex items-center gap-1 mt-0.5">
                    <span className="w-3 h-3 rounded-full bg-[#4285F4] inline-block" />
                    Google Reviews
                  </div>
                </div>
              </div>

              {/* Glow on hover */}
              <div className="absolute inset-0 rounded-2xl pointer-events-none opacity-0 hover:opacity-100 transition-opacity duration-300 shadow-[inset_0_0_30px_rgba(124,58,255,0.07)]" />
            </motion.div>
          ))}
        </div>

        {/* Google CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12"
        >
          <p className="text-[#8A9BC0] text-sm">
            ¿Ya fuiste atendido? ¡Dejanos tu reseña en Google!
          </p>
        </motion.div>
      </div>
    </section>
  )
}
