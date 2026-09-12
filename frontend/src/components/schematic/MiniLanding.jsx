import { Icon } from "./icons";

const initials = (name) =>
  name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

import Section from "./SectionShell";

// A real (miniature) landing page rendered from topic data — header, hero
// with photo, benefits, steps, testimonials, CTA band and footer.
export default function MiniLanding({ topic, activeSection, onHover, showBadges = true }) {
  const dim = (id) => activeSection && activeSection !== id;
  const act = (id) => activeSection === id;
  const accent = topic.accent;

  return (
    <div className="bg-[#f7f5f0] text-[#1a1a1a] font-body select-none">
      {/* Header */}
      <Section id="header" active={act("header")} dimmed={dim("header")} onHover={onHover} badge={showBadges ? "H" : null}
        className="flex items-center justify-between px-4 max-lg:pl-9 py-2.5 bg-[#101418] text-white">
        <div className="flex items-center gap-2">
          <span className="w-4 h-4 rounded-sm" style={{ background: accent }} />
          <span className="text-[11px] font-display font-semibold tracking-wide uppercase">{topic.brand}</span>
        </div>
        <div className="hidden sm:flex items-center gap-3 text-[9px] text-white/70">
          {topic.nav.map((n) => (
            <span key={n}>{n}</span>
          ))}
          <span className="px-2 py-0.5 rounded text-[9px] font-semibold text-white" style={{ background: accent }}>
            CTA
          </span>
        </div>
      </Section>

      {/* Hero */}
      <Section id="hero" active={act("hero")} dimmed={dim("hero")} onHover={onHover} badge={showBadges ? "1" : null}
        className="relative h-[190px] sm:h-[210px] overflow-hidden text-white">
        <img src={topic.image} alt="" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b0f14]/95 via-[#0b0f14]/70 to-transparent" />
        <div className="relative h-full flex flex-col justify-center px-5 max-w-[62%]">
          <h3 className="font-display text-[15px] sm:text-[18px] leading-tight font-semibold">{topic.headline}</h3>
          <p className="mt-1.5 text-[9.5px] text-white/75 leading-snug">{topic.sub}</p>
          <span className="mt-3 inline-block self-start px-2.5 py-1 rounded text-[9px] font-semibold uppercase tracking-wide" style={{ background: accent }}>
            {topic.cta}
          </span>
        </div>
        <div className="absolute right-3 top-3 flex flex-col gap-1.5 items-end">
          {topic.badges.map((b) => (
            <span key={b} className="text-[8px] px-2 py-1 rounded bg-white/15 backdrop-blur border border-white/25">
              {b}
            </span>
          ))}
        </div>
      </Section>

      {/* Benefits */}
      <Section id="benefits" active={act("benefits")} dimmed={dim("benefits")} onHover={onHover} badge={showBadges ? "2" : null}
        className="px-5 py-4 grid grid-cols-3 gap-3 bg-[#f7f5f0]">
        {topic.features.map((f) => (
          <div key={f.t} className="text-center">
            <div className="mx-auto w-7 h-7 rounded-full flex items-center justify-center" style={{ background: `${accent}22`, color: accent }}>
              <Icon name={f.icon} size={14} strokeWidth={1.8} />
            </div>
            <div className="mt-1.5 text-[9.5px] font-semibold leading-tight">{f.t}</div>
            <div className="text-[8px] text-neutral-500 leading-tight mt-0.5">{f.d}</div>
          </div>
        ))}
      </Section>

      {/* How it works */}
      <Section id="how" active={act("how")} dimmed={dim("how")} onHover={onHover} badge={showBadges ? "3" : null}
        className="px-5 py-4 bg-white border-y border-neutral-200">
        <div className="text-center text-[10px] font-display font-semibold uppercase tracking-wide">Cómo funciona</div>
        <div className="mt-3 grid grid-cols-3 gap-3">
          {topic.steps.map((s, i) => (
            <div key={s.t} className="flex gap-2">
              <div className="shrink-0 w-6 h-6 rounded border border-neutral-300 flex items-center justify-center text-neutral-700">
                <Icon name={s.icon} size={12} strokeWidth={1.8} />
              </div>
              <div>
                <div className="text-[9px] font-semibold leading-tight">{i + 1}. {s.t}</div>
                <div className="text-[8px] text-neutral-500 leading-tight">{s.d}</div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Testimonials */}
      <Section id="testimonials" active={act("testimonials")} dimmed={dim("testimonials")} onHover={onHover} badge={showBadges ? "4" : null}
        className="px-5 py-4 bg-[#f7f5f0]">
        <div className="text-center text-[10px] font-display font-semibold uppercase tracking-wide">Testimonios</div>
        <div className="mt-3 grid grid-cols-3 gap-3">
          {topic.testimonials.map((t) => (
            <div key={t.name} className="bg-white border border-neutral-200 rounded p-2">
              <p className="text-[8px] text-neutral-700 leading-snug">“{t.q}”</p>
              <div className="mt-2 flex items-center gap-1.5">
                <span className="w-5 h-5 rounded-full text-[7px] font-bold flex items-center justify-center text-white" style={{ background: accent }}>
                  {initials(t.name)}
                </span>
                <span className="text-[8px] font-semibold">{t.name}</span>
                <span className="ml-auto text-[7px]" style={{ color: accent }}>★★★★★</span>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA band */}
      <Section id="cta" active={act("cta")} dimmed={dim("cta")} onHover={onHover} badge={showBadges ? "5" : null}
        className="relative h-[92px] overflow-hidden text-white">
        <img src={topic.image} alt="" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-[#0b0f14]/85" />
        <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
          <div className="font-display text-[13px] font-semibold">{topic.ctaTitle}</div>
          <div className="text-[8.5px] text-white/70 mt-0.5">{topic.ctaSub}</div>
          <span className="mt-2 px-2.5 py-1 rounded text-[8.5px] font-semibold uppercase tracking-wide" style={{ background: accent }}>
            {topic.ctaBtn}
          </span>
        </div>
      </Section>

      {/* Footer */}
      <Section id="footer" active={act("footer")} dimmed={dim("footer")} onHover={onHover} badge={showBadges ? "6" : null}
        className="px-5 max-lg:pl-9 py-3 bg-[#101418] text-white/70 grid grid-cols-4 gap-3 text-[8px]">
        <div>
          <div className="text-[9px] font-display font-semibold text-white uppercase">{topic.brand}</div>
          <div className="mt-1">© {new Date().getFullYear()} Todos los derechos reservados.</div>
        </div>
        <div>
          <div className="text-white/90 font-semibold mb-1">Links</div>
          {topic.footer.map((f) => <div key={f}>{f}</div>)}
        </div>
        <div>
          <div className="text-white/90 font-semibold mb-1">Social</div>
          <div className="flex gap-1.5">
            <span className="w-3.5 h-3.5 rounded-full bg-white/20" />
            <span className="w-3.5 h-3.5 rounded-full bg-white/20" />
            <span className="w-3.5 h-3.5 rounded-full bg-white/20" />
          </div>
        </div>
        <div>
          <div className="text-white/90 font-semibold mb-1">Legal</div>
          <div>Privacidad</div>
          <div>Términos</div>
        </div>
      </Section>
    </div>
  );
}
