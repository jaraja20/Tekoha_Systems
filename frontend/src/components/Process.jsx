import { PROCESS } from "../data/brand";

export default function Process() {
  return (
    <section
      id="proceso"
      data-testid="process-section"
      className="tk-section-fade bg-[#F8F9FA] py-24 md:py-32"
    >
      <div className="tk-container">
        <div className="max-w-4xl mb-16 md:mb-20">
          <div className="tk-reveal">
            <span className="tk-eyebrow text-neutral-500">
              <span className="inline-block w-8 h-px bg-neutral-400 align-middle mr-3" />
              Proceso
            </span>
          </div>
          <div className="mt-6 tk-reveal" style={{ transitionDelay: "120ms" }}>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[4.5rem] leading-[1] tracking-tight text-neutral-900 font-light">
              Cinco pasos.{" "}
              <span className="italic font-extralight text-neutral-500">
                Sin sorpresas.
              </span>
            </h2>
            <p className="mt-8 max-w-2xl font-body text-neutral-600 text-base md:text-lg leading-relaxed">
              Trabajamos en sprints cortos con demos semanales. Vos siempre
              sabés en qué estamos y por qué.
            </p>
          </div>
        </div>

        <ol className="relative border-t border-neutral-300">
          {PROCESS.map((p, i) => (
            <li
              key={p.num}
              data-testid={`process-step-${i + 1}`}
              className="tk-reveal grid grid-cols-12 gap-6 py-8 md:py-10 border-b border-neutral-300 group hover:bg-white transition-colors"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="col-span-2 md:col-span-1 font-display text-neutral-400 text-lg md:text-xl tracking-wider">
                {p.num}
              </div>
              <div className="col-span-10 md:col-span-4">
                <h3 className="font-display text-2xl md:text-3xl text-neutral-900 font-medium tracking-tight">
                  {p.title}
                </h3>
              </div>
              <div className="col-span-12 md:col-span-7">
                <p className="font-body text-neutral-600 text-base md:text-lg leading-relaxed">
                  {p.desc}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
