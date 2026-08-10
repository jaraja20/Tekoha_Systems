import { BRAND } from "../data/brand";

const logos = [
  "TEKOHA · ÑANDUTÍ DIGITAL",
  "DISEÑO PULIDO",
  "CÓDIGO LIMPIO",
  "ENTREGAS PREDECIBLES",
  "PARAGUAY · 2025",
  "REACT · FASTAPI · IA",
  "CIUDAD DEL ESTE",
];

export default function Marquee() {
  return (
    <section
      data-testid="marquee-section"
      className="bg-black border-y border-white/10 py-7 overflow-hidden relative"
    >
      <div className="tk-marquee whitespace-nowrap">
        {[...logos, ...logos].map((t, i) => (
          <div
            key={i}
            className="flex items-center gap-12 text-white/40 text-sm font-display tracking-[0.32em] uppercase"
          >
            <img
              src={BRAND.logoOnDark}
              alt=""
              className="w-6 h-6 opacity-60"
              aria-hidden="true"
            />
            <span>{t}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
