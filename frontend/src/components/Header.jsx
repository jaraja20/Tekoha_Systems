import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { waLink } from "../data/brand";

const links = [
  { href: "#servicios", label: "Servicios" },
  { href: "#beneficios", label: "Beneficios" },
  { href: "#proceso", label: "Proceso" },
  { href: "#presupuesto", label: "Presupuesto" },
  { href: "#contacto", label: "Contacto" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-testid="site-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-black/70 backdrop-blur-xl border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="tk-container flex items-center justify-between py-5 md:py-6">
        <a
          href="#top"
          data-testid="header-logo-link"
          className="flex items-center gap-3 group"
        >
          <span className="font-display text-white text-lg md:text-xl font-medium tracking-tight">
            TEKOHA <span className="text-white/50">SYSTEMS</span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-9">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              data-testid={`nav-link-${l.label.toLowerCase()}`}
              className="tk-link text-white/70 hover:text-white text-sm font-medium tracking-wide transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="header-cta-button"
            className="hidden md:inline-flex tk-btn-primary"
          >
            Solicitar Presupuesto
          </a>
          <button
            type="button"
            data-testid="mobile-menu-toggle"
            aria-label="Abrir menú"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden p-2 text-white"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          data-testid="mobile-menu"
          className="lg:hidden bg-black/95 backdrop-blur-xl border-t border-white/10"
        >
          <div className="tk-container py-6 flex flex-col gap-5">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                data-testid={`mobile-nav-${l.label.toLowerCase()}`}
                className="text-white/80 hover:text-white text-base font-medium"
              >
                {l.label}
              </a>
            ))}
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="mobile-cta-button"
              className="tk-btn-primary mt-2 self-start"
              onClick={() => setOpen(false)}
            >
              Solicitar Presupuesto
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
