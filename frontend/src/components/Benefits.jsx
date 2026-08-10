import { BENEFITS } from "../data/brand";

export default function Benefits() {
  return (
    <section
      id="beneficios"
      data-testid="benefits-section"
      className="tk-section-fade bg-[#0A0A0A] text-white py-24 md:py-32 relative overflow-hidden"
    >
      {/* decorative radial */}
      <div
        aria-hidden="true"
        className="absolute -left-40 -bottom-40 w-[600px] h-[600px] rounded-full border border-white/5"
      />
      <div
        aria-hidden="true"
        className="absolute -left-20 -bottom-20 w-[400px] h-[400px] rounded-full border border-white/5"
      />

      <div className="tk-container relative">
        <div className="max-w-4xl mb-16 md:mb-24">
          <div className="tk-reveal">
            <span className="tk-eyebrow text-white/50">
              <span className="inline-block w-8 h-px bg-white/30 align-middle mr-3" />
              Por qué Tekoha
            </span>
          </div>
          <div className="mt-6 tk-reveal" style={{ transitionDelay: "120ms" }}>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[4.5rem] leading-[1] tracking-tight font-light">
              Trabajar con nosotros{" "}
              <span className="italic font-extralight text-white/50">
                se nota
              </span>{" "}
              en el resultado.
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10">
          {BENEFITS.map((b, i) => (
            <div
              key={b.num}
              data-testid={`benefit-card-${i}`}
              className="tk-reveal bg-[#0A0A0A] p-8 md:p-10 hover:bg-white/[0.03] transition-colors"
              style={{ transitionDelay: `${Math.min(i * 70, 360)}ms` }}
            >
              <div className="flex items-baseline gap-3 mb-5">
                <span className="font-display text-white/40 text-sm tracking-wider">
                  {b.num}
                </span>
                <div className="h-px flex-1 bg-white/10" />
              </div>
              <h3 className="font-display text-2xl md:text-3xl font-medium tracking-tight">
                {b.title}
              </h3>
              <p className="mt-4 font-body text-white/60 text-sm md:text-base leading-relaxed">
                {b.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
