import { Icon } from "./icons";
import Section from "./SectionShell";

function DashboardMock({ accent }) {
  const bars = [38, 62, 48, 80, 66, 92, 74];
  return (
    <div className="rounded-md border border-white/15 bg-[#0e1622] overflow-hidden shadow-[0_20px_40px_-20px_rgba(0,0,0,0.8)]">
      <div className="flex">
        <div className="w-10 bg-[#0a111a] border-r border-white/10 py-2 flex flex-col items-center gap-2">
          {[0, 1, 2, 3, 4].map((i) => (
            <span key={i} className={`w-4 h-1.5 rounded-sm ${i === 0 ? "" : "bg-white/15"}`} style={i === 0 ? { background: accent } : {}} />
          ))}
        </div>
        <div className="flex-1 p-2 space-y-2">
          <div className="grid grid-cols-3 gap-1.5">
            {[["Ingresos", "230.382"], ["Usuarios", "12.4k"], ["Retención", "94%"]].map(([k, v]) => (
              <div key={k} className="rounded bg-white/5 border border-white/10 px-1.5 py-1">
                <div className="text-[6px] text-white/50">{k}</div>
                <div className="text-[9px] font-semibold text-white">{v}</div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-[1fr_auto] gap-1.5">
            <div className="rounded bg-white/5 border border-white/10 p-1.5 h-[54px] flex items-end gap-1">
              {bars.map((h, i) => (
                <span key={i} className="flex-1 rounded-sm" style={{ height: `${h}%`, background: i === 5 ? accent : "rgba(255,255,255,0.35)" }} />
              ))}
            </div>
            <div className="rounded bg-white/5 border border-white/10 p-1.5 h-[54px] w-[54px] flex items-center justify-center">
              <svg viewBox="0 0 36 36" className="w-9 h-9 -rotate-90">
                <circle cx="18" cy="18" r="14" fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="5" />
                <circle cx="18" cy="18" r="14" fill="none" stroke={accent} strokeWidth="5" strokeDasharray="88" strokeDashoffset="28" strokeLinecap="round" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// SaaS / product landing anatomy: dashboard hero + social proof, bento
// features, integrations mesh, pricing, security & stories, FAQ, CTA, footer.
export default function MiniSaas({ topic, activeSection, onHover, showBadges = true }) {
  const dim = (id) => activeSection && activeSection !== id;
  const act = (id) => activeSection === id;
  const accent = topic.accent;

  return (
    <div className="bg-[#f6f8fa] text-[#1a1a1a] font-body select-none">
      <Section id="header" active={act("header")} dimmed={dim("header")} onHover={onHover} badge={showBadges ? "H" : null}
        className="flex items-center justify-between px-4 max-lg:pl-9 py-2.5 bg-[#0b1220] text-white">
        <div className="flex items-center gap-2">
          <span className="w-4 h-4 rounded" style={{ background: accent }} />
          <span className="text-[11px] font-display font-semibold tracking-wide uppercase">{topic.brand}</span>
        </div>
        <div className="hidden sm:flex items-center gap-3 text-[9px] text-white/70">
          {topic.nav.map((n) => <span key={n}>{n}</span>)}
          <span className="px-2 py-0.5 rounded text-[9px] font-semibold" style={{ background: accent }}>{topic.cta}</span>
        </div>
      </Section>

      <Section id="hero" active={act("hero")} dimmed={dim("hero")} onHover={onHover} badge={showBadges ? "1" : null}
        className="relative bg-[#0b1220] text-white px-5 pt-5 pb-3">
        <div className="grid grid-cols-[1.1fr_1fr] gap-4 items-center">
          <div>
            <h3 className="font-display text-[15px] sm:text-[17px] leading-tight font-semibold">{topic.headline}</h3>
            <p className="mt-1.5 text-[9px] text-white/70 leading-snug">{topic.sub}</p>
            <span className="mt-3 inline-block px-2.5 py-1 rounded text-[9px] font-semibold uppercase tracking-wide" style={{ background: accent }}>{topic.cta}</span>
          </div>
          <DashboardMock accent={accent} />
        </div>
        <div className="mt-4 pt-3 border-t border-white/10 flex items-center gap-4 text-[8px] text-white/50">
          <span className="uppercase tracking-wider">Confían en nosotros</span>
          {topic.logos.map((l) => (
            <span key={l} className="font-display font-bold text-[10px] text-white/70 tracking-wider">{l}</span>
          ))}
        </div>
      </Section>

      <Section id="features" active={act("features")} dimmed={dim("features")} onHover={onHover} badge={showBadges ? "2" : null}
        className="px-5 py-4 bg-[#f6f8fa]">
        <div className="text-center text-[10px] font-display font-semibold uppercase tracking-wide">Bento grid · funcionalidades core</div>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {topic.features.map((f) => (
            <div key={f.t} className="rounded border border-neutral-200 bg-white overflow-hidden">
              <div className="h-[34px] bg-[#0e1622] p-1.5 flex gap-1">
                <span className="w-6 h-full rounded-sm bg-white/10" />
                <span className="flex-1 h-full rounded-sm bg-white/5 border border-white/10" />
              </div>
              <div className="p-2 flex gap-2 items-start">
                <span className="w-5 h-5 rounded flex items-center justify-center shrink-0" style={{ background: `${accent}22`, color: accent }}>
                  <Icon name={f.icon} size={11} strokeWidth={1.8} />
                </span>
                <div>
                  <div className="text-[9px] font-semibold leading-tight">{f.t}</div>
                  <div className="text-[7.5px] text-neutral-500 leading-tight mt-0.5">{f.d}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section id="integrations" active={act("integrations")} dimmed={dim("integrations")} onHover={onHover} badge={showBadges ? "3" : null}
        className="px-5 py-4 bg-white border-y border-neutral-200">
        <div className="text-center text-[10px] font-display font-semibold uppercase tracking-wide">Ecosystem integrations</div>
        <div className="mt-3 grid grid-cols-[1fr_auto_1fr] items-center gap-3">
          <div className="grid grid-cols-3 gap-1.5">
            {topic.integrations.map((n) => (
              <span key={n} className="rounded border border-neutral-200 bg-neutral-50 px-1.5 py-1 text-[8px] font-semibold text-center">{n}</span>
            ))}
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-6 border-t border-dashed border-neutral-400" />
            <span className="rounded px-2.5 py-1.5 text-[9px] font-bold text-white" style={{ background: accent }}>API</span>
            <span className="w-6 border-t border-dashed border-neutral-400" />
          </div>
          <div className="flex flex-col gap-1.5">
            {topic.endpoints.map((e) => (
              <span key={e} className="rounded-full border border-neutral-300 px-2 py-0.5 text-[8px] text-neutral-700 w-fit">{e}</span>
            ))}
          </div>
        </div>
      </Section>

      <Section id="pricing" active={act("pricing")} dimmed={dim("pricing")} onHover={onHover} badge={showBadges ? "4" : null}
        className="px-5 py-4 bg-[#f6f8fa]">
        <div className="text-center text-[10px] font-display font-semibold uppercase tracking-wide">Planes y precios</div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {topic.plans.map((p) => (
            <div key={p.name} className={`rounded border bg-white p-2 ${p.featured ? "shadow-md" : "border-neutral-200"}`} style={p.featured ? { borderColor: accent } : {}}>
              <div className="text-[9px] font-semibold">{p.name}</div>
              <div className="text-[11px] font-display font-bold mt-0.5">{p.price}<span className="text-[7px] font-normal text-neutral-500">{p.per || ""}</span></div>
              <span className="mt-1.5 inline-block px-1.5 py-0.5 rounded text-[7.5px] font-semibold" style={p.featured ? { background: accent, color: "#fff" } : { background: "#eef0f3" }}>{p.cta}</span>
              <ul className="mt-1.5 space-y-0.5">
                {p.items.map((it) => <li key={it} className="text-[7.5px] text-neutral-600">✓ {it}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section id="security" active={act("security")} dimmed={dim("security")} onHover={onHover} badge={showBadges ? "5" : null}
        className="px-5 py-4 bg-white border-y border-neutral-200">
        <div className="text-center text-[10px] font-display font-semibold uppercase tracking-wide">Seguridad, compliance y casos de éxito</div>
        <div className="mt-3 grid grid-cols-[auto_1fr] gap-4 items-center">
          <div className="grid grid-cols-2 gap-1.5">
            {topic.certs.map((c) => (
              <span key={c} className="w-11 h-11 rounded-full border-2 flex items-center justify-center text-[7px] font-bold text-center leading-tight" style={{ borderColor: accent, color: accent }}>{c}</span>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2">
            {topic.stories.map((s) => (
              <div key={s.name} className="rounded border border-neutral-200 bg-neutral-50 p-2">
                <div className="font-display text-[14px] font-bold" style={{ color: accent }}>{s.metric}</div>
                <p className="text-[7.5px] text-neutral-700 leading-snug mt-0.5">“{s.q}”</p>
                <div className="text-[7.5px] font-semibold mt-1">{s.name}</div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section id="faq" active={act("faq")} dimmed={dim("faq")} onHover={onHover} badge={showBadges ? "6" : null}
        className="px-5 py-3 bg-[#f6f8fa]">
        <div className="text-center text-[10px] font-display font-semibold uppercase tracking-wide">FAQ técnico</div>
        <div className="mt-2 divide-y divide-neutral-200 border border-neutral-200 rounded bg-white">
          {topic.faq.map((q) => (
            <div key={q} className="flex items-center justify-between px-2 py-1.5 text-[8.5px]">
              <span>{q}</span><span className="text-neutral-400">+</span>
            </div>
          ))}
        </div>
      </Section>

      <Section id="cta" active={act("cta")} dimmed={dim("cta")} onHover={onHover} badge={showBadges ? "7" : null}
        className="relative h-[86px] overflow-hidden text-white">
        <img src={topic.image} alt="" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-[#0b1220]/85" />
        <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
          <div className="font-display text-[13px] font-semibold">{topic.ctaTitle}</div>
          <div className="text-[8.5px] text-white/70 mt-0.5">{topic.ctaSub}</div>
          <span className="mt-2 px-2.5 py-1 rounded text-[8.5px] font-semibold uppercase tracking-wide" style={{ background: accent }}>{topic.ctaBtn}</span>
        </div>
      </Section>

      <Section id="footer" active={act("footer")} dimmed={dim("footer")} onHover={onHover} badge={showBadges ? "8" : null}
        className="px-5 max-lg:pl-9 py-3 bg-[#0b1220] text-white/70 grid grid-cols-4 gap-3 text-[8px]">
        <div>
          <div className="text-[9px] font-display font-semibold text-white uppercase">{topic.brand}</div>
          <div className="mt-1">© {new Date().getFullYear()} Todos los derechos reservados.</div>
        </div>
        <div><div className="text-white/90 font-semibold mb-1">Producto</div>{topic.footer.map((f) => <div key={f}>{f}</div>)}</div>
        <div><div className="text-white/90 font-semibold mb-1">Recursos</div><div>Docs</div><div>Status</div><div>Blog</div></div>
        <div><div className="text-white/90 font-semibold mb-1">Legal</div><div>Privacidad</div><div>Seguridad</div></div>
      </Section>
    </div>
  );
}
