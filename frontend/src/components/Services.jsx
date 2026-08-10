import { ArrowUpRight, Check } from "lucide-react";
import { SERVICES, waLink } from "../data/brand";

export default function Services() {
  return (
    <section
      id="servicios"
      data-testid="services-section"
      className="tk-section-fade bg-[#F8F9FA] py-24 md:py-32"
    >
      <div className="tk-container">
        {/* Header */}
        <div className="max-w-4xl mb-16 md:mb-24">
          <div className="tk-reveal">
            <span className="tk-eyebrow text-neutral-500">
              <span className="inline-block w-8 h-px bg-neutral-400 align-middle mr-3" />
              Servicios
            </span>
          </div>
          <div className="mt-6 tk-reveal" style={{ transitionDelay: "120ms" }}>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[4.5rem] leading-[1] tracking-tight text-neutral-900 font-light">
              Todo lo que tu negocio necesita,{" "}
              <span className="italic font-extralight text-neutral-500">
                bajo un mismo techo.
              </span>
            </h2>
            <p className="mt-8 max-w-2xl font-body text-neutral-600 text-base md:text-lg leading-relaxed">
              Siete frentes de trabajo, un solo equipo. Diseñamos, construimos,
              integramos y sostenemos cada producto como si fuera nuestro.
            </p>
          </div>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-neutral-200">
          {SERVICES.map((s, idx) => (
            <article
              key={s.id}
              data-testid={`service-card-${s.id}`}
              className={`tk-card tk-reveal group relative bg-white p-6 md:p-8 flex flex-col ${
                idx === 0 ? "lg:col-span-2" : ""
              }`}
              style={{ transitionDelay: `${Math.min(idx * 60, 360)}ms` }}
            >
              {/* image */}
              <div className="tk-card-img aspect-[16/10] w-full bg-neutral-100 mb-6">
                <img
                  src={s.image}
                  alt={s.title}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>

              <div className="flex items-start justify-between gap-4">
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-neutral-400 text-sm tracking-wider">
                    {s.num}
                  </span>
                  <h3 className="font-display text-2xl md:text-3xl text-neutral-900 font-medium tracking-tight">
                    {s.title}
                  </h3>
                </div>
                <ArrowUpRight
                  size={20}
                  strokeWidth={1.4}
                  className="text-neutral-400 group-hover:text-neutral-900 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all"
                />
              </div>

              <p className="mt-4 font-body text-neutral-600 text-sm md:text-base leading-relaxed">
                {s.desc}
              </p>

              <ul className="mt-6 space-y-2 pt-5 border-t border-neutral-200">
                {s.bullets.map((b) => (
                  <li
                    key={b}
                    className="flex items-center gap-3 text-sm text-neutral-700"
                  >
                    <Check size={14} strokeWidth={2} className="text-neutral-900" />
                    {b}
                  </li>
                ))}
              </ul>
            </article>
          ))}

          {/* CTA card */}
          <article
            data-testid="service-card-cta"
            className="tk-reveal bg-black text-white p-8 md:p-10 flex flex-col justify-between min-h-[280px]"
          >
            <div>
              <span className="tk-eyebrow text-white/50">¿No estás seguro?</span>
              <p className="mt-5 font-display text-2xl md:text-3xl leading-tight">
                Contanos tu idea y te decimos qué necesita realmente.
              </p>
            </div>
            <a
              href={waLink("Hola Tekoha Systems, quiero contarles un proyecto.")}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="services-cta-button"
              className="tk-btn-primary mt-8 self-start"
            >
              Conversemos
              <ArrowUpRight size={16} />
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
