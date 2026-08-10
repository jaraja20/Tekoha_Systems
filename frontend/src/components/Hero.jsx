import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { BRAND, waLink } from "../data/brand";

export default function Hero() {
  return (
    <section
      id="top"
      data-testid="hero-section"
      className="relative min-h-screen bg-black overflow-hidden"
    >

      {/* Decorative ñandutí-inspired radial rings - subtle, behind */}
      <div className="absolute -left-60 top-1/2 -translate-y-1/2 z-[1] hidden md:block opacity-40">
        <div className="tk-radial w-[520px] h-[520px]" />
        <div className="tk-radial w-[420px] h-[420px]" style={{ left: 50, top: 50 }} />
        <div className="tk-radial w-[300px] h-[300px]" style={{ left: 110, top: 110 }} />
      </div>

      <div className="tk-container relative z-10 pt-40 pb-24 md:pt-48 md:pb-32 min-h-screen flex flex-col">
        {/* Top eyebrow row */}
        <div className="flex items-center justify-between tk-reveal">
          <span className="tk-eyebrow text-white/60">
            <span className="inline-block w-8 h-px bg-white/40 align-middle mr-3" />
            Software Studio · Paraguay
          </span>
          <span className="hidden md:inline-flex tk-eyebrow text-white/40">
            est. {new Date().getFullYear()}
          </span>
        </div>

        {/* Headline + Logo grid */}
        <div className="mt-14 md:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-8 tk-reveal" style={{ transitionDelay: "120ms" }}>
            <h1 className="font-display text-white text-[2.6rem] sm:text-6xl lg:text-[6.4rem] leading-[0.95] tracking-tight font-light">
              Construimos
              <br />
              <span className="font-normal">software</span>{" "}
              <span className="italic font-extralight text-white/60">paraguayo</span>
              <br />
              <span className="font-medium">sin atajos.</span>
            </h1>
          </div>
          <div
            className="lg:col-span-4 flex justify-center lg:justify-end tk-reveal"
            style={{ transitionDelay: "260ms" }}
          >
            <img
              src={BRAND.logoOnDark}
              alt="Tekoha Systems"
              className="w-48 sm:w-60 lg:w-full max-w-[360px] h-auto object-contain"
            />
          </div>
        </div>

        {/* Subhead */}
        <div className="mt-10 md:mt-14 max-w-2xl tk-reveal" style={{ transitionDelay: "260ms" }}>
          <p className="font-body text-white/70 text-base md:text-lg leading-relaxed">
            Diseñamos y desarrollamos páginas, sistemas y apps para negocios que
            quieren verse y operar como las marcas que admiran. Desde Ciudad del Este
            para todo el país.
          </p>
        </div>

        {/* CTAs */}
        <div className="mt-10 md:mt-12 flex flex-col sm:flex-row gap-4 tk-reveal" style={{ transitionDelay: "380ms" }}>
          <a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="hero-cta-presupuesto"
            className="tk-btn-primary"
          >
            Solicitar Presupuesto
            <ArrowUpRight size={18} strokeWidth={1.6} />
          </a>
          <a
            href="#servicios"
            data-testid="hero-cta-servicios"
            className="tk-btn-outline"
          >
            Ver Servicios
            <ArrowDownRight size={18} strokeWidth={1.6} />
          </a>
        </div>

        {/* Bottom meta strip */}
        <div className="mt-auto pt-20 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 tk-reveal" style={{ transitionDelay: "520ms" }}>
          {[
            { k: "Proyectos entregados", v: "30+" },
            { k: "Clientes activos", v: "12" },
            { k: "Stack moderno", v: "React · FastAPI · IA" },
            { k: "Base", v: "Ciudad del Este, Paraguay" },
          ].map((s) => (
            <div key={s.k} className="border-l border-white/15 pl-4">
              <div className="font-display text-white text-2xl md:text-3xl font-light">
                {s.v}
              </div>
              <div className="mt-1 text-white/50 text-xs tracking-wide uppercase">
                {s.k}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center text-white/40">
        <span className="text-[10px] tracking-[0.3em] uppercase mb-2">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-white/40 to-transparent" />
      </div>
    </section>
  );
}
