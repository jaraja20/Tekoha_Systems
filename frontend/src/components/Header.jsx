import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { BRAND, waLink } from "../data/brand";
import { SERVICE_PAGES } from "../data/servicePages";
import useActiveSection from "../hooks/useActiveSection";

const links = [
  { to: "/#servicios", id: "servicios", label: "Servicios", mega: true },
  { to: "/#beneficios", id: "beneficios", label: "Beneficios" },
  { to: "/#proceso", id: "proceso", label: "Proceso" },
  { to: "/#contacto", id: "contacto", label: "Contacto" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const closeTimer = useRef(null);
  const { pathname } = useLocation();
  const isHome = pathname === "/";
  const activeSection = useActiveSection(links.map((l) => l.id));
  const active = isHome ? activeSection : null;

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMega(false);
    setOpen(false);
  }, [pathname]);

  const openMega = () => {
    clearTimeout(closeTimer.current);
    setMega(true);
  };
  const closeMega = () => {
    closeTimer.current = setTimeout(() => setMega(false), 150);
  };

  return (
    <header
      data-testid="site-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || !isHome || mega
          ? "bg-black/80 backdrop-blur-xl border-b border-white/10"
          : "bg-transparent"
      }`}
    >
      <div className="tk-container flex items-center justify-between py-5 md:py-6">
        <Link
          to="/"
          data-testid="header-logo-link"
          className="flex items-center gap-3 group"
          onClick={() => {
            window.scrollTo(0, 0);
            window.dispatchEvent(new Event("tk:replay-intro"));
          }}
        >
          <motion.img
            src={BRAND.logoOnDark}
            alt="Tekoha Systems"
            className="h-8 w-8 md:h-9 md:w-9 object-contain"
            initial={{ opacity: 0, rotate: -30, scale: 0.7 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ rotate: 25 }}
          />
          <span className="font-display text-white text-lg md:text-xl font-medium tracking-tight">
            TEKOHA <span className="text-white/50">SYSTEMS</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-9">
          {links.map((l) => (
            <div
              key={l.to}
              className="relative"
              onMouseEnter={l.mega ? openMega : undefined}
              onMouseLeave={l.mega ? closeMega : undefined}
            >
              <Link
                to={l.to}
                data-testid={`nav-link-${l.label.toLowerCase()}`}
                className={`relative inline-flex items-center gap-1 text-sm font-medium tracking-wide transition-colors ${
                  active === l.id || (l.mega && mega) ? "text-white" : "text-white/70 hover:text-white"
                }`}
              >
                {l.label}
                {l.mega && (
                  <ChevronDown size={14} className={`transition-transform ${mega ? "rotate-180" : ""}`} />
                )}
                {active === l.id && (
                  <motion.span
                    layoutId="nav-active-underline"
                    className="absolute left-0 right-0 -bottom-1.5 h-px bg-white"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
              </Link>
            </div>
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
            className="lg:hidden p-2 text-white relative"
          >
            <AnimatePresence initial={false} mode="wait">
              <motion.span
                key={open ? "close" : "open"}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="block"
              >
                {open ? <X size={22} /> : <Menu size={22} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Scroll progress bar */}
      <motion.div aria-hidden="true" className="h-px bg-white origin-left" style={{ scaleX: progress }} />

      {/* Mega menu (desktop) */}
      <AnimatePresence>
        {mega && (
          <motion.div
            data-testid="mega-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onMouseEnter={openMega}
            onMouseLeave={closeMega}
            className="hidden lg:block absolute left-0 right-0 top-full bg-[#0A0A0A] border-b border-white/10 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)]"
          >
            <div className="tk-container py-8 grid grid-cols-[1fr_2fr] gap-10">
              <div>
                <div className="tk-eyebrow text-white/40">Especialidades</div>
                <p className="mt-3 text-white/70 text-sm leading-relaxed max-w-xs">
                  Cada área tiene su propia página con esquemas, estructura y ejemplos reales.
                </p>
                <Link to="/#servicios" className="mt-5 inline-flex items-center gap-2 text-sm text-white tk-link">
                  Ver el explorador visual <ArrowUpRight size={14} />
                </Link>
              </div>
              <div className="grid grid-cols-3 gap-x-6 gap-y-2">
                {SERVICE_PAGES.map((s) => (
                  <Link
                    key={s.slug}
                    to={`/servicios/${s.slug}`}
                    data-testid={`mega-${s.slug}`}
                    className="group flex items-start gap-3 rounded-lg px-3 py-2.5 hover:bg-white/5 transition-colors"
                  >
                    <span className="mt-1 font-display text-[11px] text-white/40 tracking-wider">{s.num}</span>
                    <span>
                      <span className="block text-sm text-white font-medium group-hover:underline underline-offset-4">{s.title}</span>
                      <span className="block text-[11px] text-white/45 uppercase tracking-[0.15em] mt-0.5">{s.category}</span>
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            data-testid="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden bg-black/95 backdrop-blur-xl border-t border-white/10 overflow-hidden max-h-[80vh] overflow-y-auto"
          >
            <motion.div
              className="tk-container py-6 flex flex-col gap-5"
              initial="hidden"
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.05 } } }}
            >
              {links.map((l) => (
                <motion.div key={l.to} variants={{ hidden: { opacity: 0, x: -12 }, show: { opacity: 1, x: 0 } }}>
                  <Link
                    to={l.to}
                    onClick={() => setOpen(false)}
                    data-testid={`mobile-nav-${l.label.toLowerCase()}`}
                    className="text-white/80 hover:text-white text-base font-medium"
                  >
                    {l.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }} className="pt-2 border-t border-white/10">
                <div className="text-[11px] tracking-[0.25em] uppercase text-white/40 mb-3">Especialidades</div>
                <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                  {SERVICE_PAGES.map((s) => (
                    <Link
                      key={s.slug}
                      to={`/servicios/${s.slug}`}
                      onClick={() => setOpen(false)}
                      data-testid={`mobile-service-${s.slug}`}
                      className="text-sm text-white/75 hover:text-white"
                    >
                      {s.title}
                    </Link>
                  ))}
                </div>
              </motion.div>
              <motion.a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="mobile-cta-button"
                className="tk-btn-primary mt-2 self-start"
                onClick={() => setOpen(false)}
                variants={{ hidden: { opacity: 0, x: -12 }, show: { opacity: 1, x: 0 } }}
              >
                Solicitar Presupuesto
              </motion.a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
