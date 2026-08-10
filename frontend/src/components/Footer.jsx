import { Instagram, Mail, MessageCircle } from "lucide-react";
import { BRAND, waLink } from "../data/brand";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer
      data-testid="site-footer"
      className="bg-[#0A0A0A] text-white pt-20 pb-10"
    >
      <div className="tk-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3 mb-6">
              <img
                src={BRAND.logoOnDark}
                alt="Tekoha Systems"
                className="h-12 w-12 object-contain"
              />
              <div className="font-display text-2xl font-medium tracking-tight">
                TEKOHA <span className="text-white/40">SYSTEMS</span>
              </div>
            </div>
            <p className="font-body text-white/60 max-w-md leading-relaxed">
              Estudio de desarrollo de software paraguayo. Diseñamos productos
              digitales que se ven y operan como las marcas que admirás.
            </p>
            <p className="mt-4 text-white/40 text-sm">
              <span className="italic">Tekoha</span> · palabra guaraní que
              significa "el lugar donde uno vive en comunidad con su entorno".
            </p>
          </div>

          <div className="lg:col-span-3">
            <div className="font-display text-xs tracking-[0.3em] uppercase text-white/40 mb-5">
              Navegación
            </div>
            <ul className="space-y-3 text-white/70">
              {[
                ["#servicios", "Servicios"],
                ["#beneficios", "Beneficios"],
                ["#proceso", "Proceso"],
                ["#presupuesto", "Presupuesto"],
                ["#contacto", "Contacto"],
              ].map(([h, l]) => (
                <li key={h}>
                  <a
                    href={h}
                    data-testid={`footer-nav-${l.toLowerCase()}`}
                    className="tk-link hover:text-white transition-colors"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <div className="font-display text-xs tracking-[0.3em] uppercase text-white/40 mb-5">
              Conectá
            </div>
            <div className="space-y-3">
              <a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="footer-whatsapp"
                className="flex items-center gap-3 text-white/70 hover:text-white transition-colors"
              >
                <MessageCircle size={16} strokeWidth={1.5} />
                {BRAND.whatsappDisplay}
              </a>
              <a
                href={BRAND.instagram}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="footer-instagram"
                className="flex items-center gap-3 text-white/70 hover:text-white transition-colors"
              >
                <Instagram size={16} strokeWidth={1.5} />
                {BRAND.instagramHandle}
              </a>
              <a
                href={`mailto:${BRAND.email}`}
                data-testid="footer-email"
                className="flex items-center gap-3 text-white/70 hover:text-white transition-colors"
              >
                <Mail size={16} strokeWidth={1.5} />
                {BRAND.email}
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-white/40 text-xs">
          <div>
            © {year} Tekoha Systems. Hecho con paciencia desde Ciudad del Este, Paraguay.
          </div>
          <div className="font-display tracking-[0.3em] uppercase">
            Ñandutí Digital
          </div>
        </div>
      </div>
    </footer>
  );
}
