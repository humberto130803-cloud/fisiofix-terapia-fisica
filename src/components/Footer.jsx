import { FiMessageCircle, FiPhone, FiMapPin } from 'react-icons/fi'
import siteConfig from '../siteConfig'

const navLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Servicios', href: '#servicios' },
  { label: 'Nosotros', href: '#nosotros' },
  { label: 'Reseñas', href: '#resenas' },
  { label: 'Preguntas Frecuentes', href: '#faq' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Footer() {
  return (
    <footer className="relative bg-[#07090F] border-t border-white/5 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 rounded-lg overflow-hidden border border-[#00E5FF]/30">
                <img src="/logo.jpg" alt="Fisiofix" className="w-full h-full object-cover" />
              </div>
              <span className="font-heading font-bold text-lg tracking-wider text-white">
                FISIOFIX
              </span>
            </div>
            <p className="text-[#8A9BC0] text-sm leading-relaxed max-w-xs">
              Clínica especializada en fisioterapia y rehabilitación física en Panamá.
              Tratamientos personalizados con resultados visibles desde las primeras sesiones.
            </p>

            <div className="mt-6 flex items-center gap-2 text-sm text-[#8A9BC0]">
              <div className="flex">
                {[1,2,3,4,5].map((s) => (
                  <span key={s} className="text-yellow-400 text-sm">★</span>
                ))}
              </div>
              <span>5.0 en Google</span>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-heading font-semibold text-white mb-5 tracking-wide text-sm uppercase">
              Navegación
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#8A9BC0] hover:text-[#00E5FF] text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold text-white mb-5 tracking-wide text-sm uppercase">
              Contacto
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <FiMapPin className="w-4 h-4 text-[#00E5FF] flex-shrink-0 mt-0.5" />
                <span className="text-[#8A9BC0] text-sm">{siteConfig.business.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <FiPhone className="w-4 h-4 text-[#7C3AFF] flex-shrink-0" />
                <a href={`tel:${siteConfig.business.phone}`} className="text-[#8A9BC0] hover:text-white text-sm transition-colors">
                  {siteConfig.business.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FiMessageCircle className="w-4 h-4 text-[#00E5FF] flex-shrink-0" />
                <a
                  href={siteConfig.business.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#8A9BC0] hover:text-[#00E5FF] text-sm transition-colors"
                >
                  WhatsApp: {siteConfig.business.phone}
                </a>
              </li>
            </ul>

            <a
              href={siteConfig.business.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#00E5FF]/15 border border-[#00E5FF]/30 text-[#00E5FF] text-sm font-heading font-semibold hover:bg-[#00E5FF]/25 transition-colors"
            >
              <FiMessageCircle className="w-4 h-4" />
              Agendar Cita
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#8A9BC0]/60 text-xs">
            © {new Date().getFullYear()} Fisiofix Terapia Física. Todos los derechos reservados.
          </p>
          <p className="text-[#8A9BC0]/50 text-xs">
            Desarrollado por{' '}
            <a
              href="https://axiomsais.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#00E5FF]/60 hover:text-[#00E5FF] transition-colors"
            >
              Axiom Software & AI Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
