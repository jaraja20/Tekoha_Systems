import { ChevronLeft, ChevronRight, MapPin, Phone, Clock, Move3d } from "lucide-react";
import { Icon } from "./icons";
import Section from "./SectionShell";

const initials = (name) => name.split(" ").filter((p) => !p.endsWith(".")).map((p) => p[0]).join("").slice(0, 2).toUpperCase();

// Multi-page institutional website anatomy: multilevel header, portada,
// about + numbers, services grid, optional product catalog, projects
// gallery, optional 360° virtual tour, team + news, contact with map,
// footer with sitemap.
export default function MiniWebsite({ topic, sections, activeSection, onHover, showBadges = true }) {
  const dim = (id) => activeSection && activeSection !== id;
  const act = (id) => activeSection === id;
  const accent = topic.accent;
  const badge = (id) => (showBadges ? (id === "header" ? "H" : sections?.find((s) => s.id === id)?.num || null) : null);

  return (
    <div className="bg-white text-[#1a1a1a] font-body select-none">
      <Section id="header" active={act("header")} dimmed={dim("header")} onHover={onHover} badge={badge("header")}
        className="bg-white border-b border-neutral-200">
        <div className="flex items-center justify-between px-4 max-lg:pl-9 py-2">
          <div className="flex items-center gap-2">
            <span className="w-4 h-4 rounded-sm" style={{ background: accent }} />
            <span className="text-[11px] font-display font-semibold tracking-wide">{topic.brand}</span>
          </div>
          <div className="hidden sm:flex items-center gap-3 text-[9px] text-neutral-700">
            {topic.nav.map((n, i) => (
              <span key={n} className={i === 0 ? "font-semibold border-b-2 pb-0.5" : ""} style={i === 0 ? { borderColor: accent } : {}}>{n}</span>
            ))}
            <span className="text-[8px] text-neutral-400">ES / EN</span>
            <span className="px-2 py-0.5 rounded text-[9px] font-semibold text-white" style={{ background: accent }}>{topic.cta}</span>
          </div>
        </div>
        <div className="px-4 max-lg:pl-9 pb-1.5 text-[7.5px] text-neutral-400 flex gap-1">
          <span>Inicio</span><span>›</span><span className="text-neutral-600">Sitio de {topic.nav.length} páginas</span>
        </div>
      </Section>

      <Section id="hero" active={act("hero")} dimmed={dim("hero")} onHover={onHover} badge={badge("hero")}
        className="relative h-[180px] sm:h-[200px] overflow-hidden text-white">
        <img src={topic.image} alt="" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b0f14]/90 via-[#0b0f14]/55 to-transparent" />
        <div className="relative h-full flex flex-col justify-center px-5 max-w-[60%]">
          <span className="text-[7.5px] uppercase tracking-[0.25em] text-white/70">{topic.label}</span>
          <h3 className="mt-1 font-display text-[15px] sm:text-[18px] leading-tight font-semibold">{topic.headline}</h3>
          <p className="mt-1.5 text-[9px] text-white/75 leading-snug">{topic.sub}</p>
          <div className="mt-3 flex gap-2">
            <span className="px-2.5 py-1 rounded text-[8.5px] font-semibold uppercase tracking-wide" style={{ background: accent }}>{topic.cta}</span>
            <span className="px-2.5 py-1 rounded text-[8.5px] font-semibold uppercase tracking-wide border border-white/50">Contacto</span>
          </div>
        </div>
      </Section>

      <Section id="about" active={act("about")} dimmed={dim("about")} onHover={onHover} badge={badge("about")}
        className="px-5 py-4 grid grid-cols-[1.2fr_1fr] gap-4 items-center bg-[#f7f5f0]">
        <div>
          <div className="text-[10px] font-display font-semibold uppercase tracking-wide">Quiénes somos</div>
          <p className="mt-1 text-[8.5px] text-neutral-600 leading-snug">{topic.about}</p>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {topic.stats.map(([v, k]) => (
              <div key={k}><div className="font-display text-[13px] font-bold" style={{ color: accent }}>{v}</div><div className="text-[7px] text-neutral-500 uppercase tracking-wide">{k}</div></div>
            ))}
          </div>
        </div>
        <img src={topic.gallery[0]} alt="" className="h-[74px] w-full object-cover rounded" loading="lazy" />
      </Section>

      <Section id="services" active={act("services")} dimmed={dim("services")} onHover={onHover} badge={badge("services")}
        className="px-5 py-4 bg-white border-y border-neutral-200">
        <div className="text-center text-[10px] font-display font-semibold uppercase tracking-wide">{topic.products ? "Categorías" : topic.tour ? "Tipos de propiedad" : "Servicios"}</div>
        <div className="mt-2.5 grid grid-cols-4 gap-2">
          {topic.services.map((s) => (
            <div key={s.t} className="rounded border border-neutral-200 p-2 text-center">
              <span className="mx-auto w-6 h-6 rounded-full flex items-center justify-center" style={{ background: `${accent}22`, color: accent }}>
                <Icon name={s.icon} size={12} strokeWidth={1.8} />
              </span>
              <div className="mt-1 text-[8.5px] font-semibold leading-tight">{s.t}</div>
              <div className="text-[7px] text-neutral-400 mt-0.5">Ver página →</div>
            </div>
          ))}
        </div>
      </Section>

      {topic.products && (
        <Section id="products" active={act("products")} dimmed={dim("products")} onHover={onHover} badge={badge("products")}
          className="px-5 py-4 bg-[#f7f5f0]">
          <div className="text-center text-[10px] font-display font-semibold uppercase tracking-wide">Catálogo de productos</div>
          <div className="mt-2.5 grid grid-cols-4 gap-2">
            {topic.products.map(([name, price, tag]) => (
              <div key={name} className="rounded border border-neutral-200 bg-white overflow-hidden">
                <div className="relative h-[52px]" style={{ background: `linear-gradient(135deg, ${accent}33, ${accent}0d)` }}>
                  <span className="absolute inset-0 flex items-center justify-center text-[18px] font-display font-bold" style={{ color: `${accent}66` }}>{name[0]}</span>
                  {tag && <span className="absolute top-1 left-1 text-[6.5px] px-1 py-0.5 rounded text-white" style={{ background: accent }}>{tag}</span>}
                </div>
                <div className="p-1.5">
                  <div className="text-[8px] font-semibold leading-tight">{name}</div>
                  <div className="flex items-center justify-between mt-0.5">
                    <span className="text-[8px] font-bold" style={{ color: accent }}>{price}</span>
                    <span className="text-[6.5px] px-1 py-0.5 rounded border" style={{ borderColor: accent, color: accent }}>Agregar</span>
                  </div>
                  <div className="text-[6px] text-neutral-400 mt-0.5">● En stock</div>
                </div>
              </div>
            ))}
          </div>
        </Section>
      )}

      <Section id="gallery" active={act("gallery")} dimmed={dim("gallery")} onHover={onHover} badge={badge("gallery")}
        className="px-5 py-4 bg-[#f7f5f0]">
        <div className="text-center text-[10px] font-display font-semibold uppercase tracking-wide">{topic.tour ? "Propiedades" : "Proyectos"}</div>
        <div className="mt-2.5 grid grid-cols-3 gap-2">
          {topic.gallery.map((g, i) => (
            <div key={i} className="relative h-[62px] rounded overflow-hidden">
              <img src={g} alt="" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
              <span className="absolute bottom-1 left-1.5 text-[7px] text-white bg-black/50 px-1 rounded">{topic.tour ? "Propiedad" : "Proyecto"} {i + 1}</span>
            </div>
          ))}
        </div>
      </Section>

      {topic.tour && (
        <Section id="tour" active={act("tour")} dimmed={dim("tour")} onHover={onHover} badge={badge("tour")}
          className="px-5 py-4 bg-white border-y border-neutral-200">
          <div className="text-center text-[10px] font-display font-semibold uppercase tracking-wide">Recorrido virtual 360°</div>
          <div className="mt-2.5 grid grid-cols-[1.5fr_1fr] gap-3">
            <div className="relative h-[118px] rounded-lg overflow-hidden text-white">
              <img src={topic.tour.image} alt="" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <span className="absolute top-2 left-2 inline-flex items-center gap-1 rounded-full bg-black/60 px-2 py-0.5 text-[8px] font-semibold"><Move3d size={9} /> 360°</span>
              <span className="absolute left-2 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-white/80 text-neutral-900 flex items-center justify-center"><ChevronLeft size={11} /></span>
              <span className="absolute right-2 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-white/80 text-neutral-900 flex items-center justify-center"><ChevronRight size={11} /></span>
              {[["34%", "58%"], ["62%", "44%"], ["78%", "70%"]].map(([l, t], i) => (
                <span key={i} className="absolute w-3 h-3 rounded-full border-2 border-white animate-pulse" style={{ left: l, top: t, background: accent }} />
              ))}
              <span className="absolute bottom-2 left-2 text-[8px] font-semibold">Living · arrastrá para mirar</span>
            </div>
            <div className="flex flex-col gap-1.5">
              {topic.tour.rooms.map((r, i) => (
                <span key={r} className={`rounded px-2 py-1 text-[8px] border ${i === 0 ? "text-white" : "border-neutral-200 text-neutral-700"}`} style={i === 0 ? { background: accent, borderColor: accent } : {}}>{r}</span>
              ))}
              <span className="mt-auto text-center rounded px-2 py-1 text-[8px] font-semibold text-white" style={{ background: accent }}>Agendar visita</span>
            </div>
          </div>
        </Section>
      )}

      <Section id="team" active={act("team")} dimmed={dim("team")} onHover={onHover} badge={badge("team")}
        className="px-5 py-4 bg-white border-y border-neutral-200 grid grid-cols-[1.2fr_1fr] gap-4">
        <div>
          <div className="text-[10px] font-display font-semibold uppercase tracking-wide">Equipo</div>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {topic.team.map(([n, r]) => (
              <div key={n} className="text-center">
                <span className="mx-auto w-7 h-7 rounded-full flex items-center justify-center text-[8px] font-bold text-white" style={{ background: accent }}>{initials(n)}</span>
                <div className="mt-1 text-[8px] font-semibold leading-tight">{n}</div>
                <div className="text-[7px] text-neutral-500">{r}</div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <div className="text-[10px] font-display font-semibold uppercase tracking-wide">Novedades</div>
          <div className="mt-2 space-y-1.5">
            {topic.news.map((n) => (
              <div key={n} className="rounded border border-neutral-200 px-2 py-1.5 text-[8px] leading-tight">
                <span className="text-[6.5px] uppercase tracking-wide text-neutral-400 block">Blog</span>{n}
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section id="contact" active={act("contact")} dimmed={dim("contact")} onHover={onHover} badge={badge("contact")}
        className="px-5 py-4 bg-[#f7f5f0] grid grid-cols-[1fr_1fr] gap-4">
        <div>
          <div className="text-[10px] font-display font-semibold uppercase tracking-wide">Contacto</div>
          <div className="mt-2 space-y-1.5">
            {["Nombre", "Email", "Mensaje"].map((f) => (
              <div key={f} className="h-5 rounded border border-neutral-300 bg-white px-2 flex items-center text-[7.5px] text-neutral-400">{f}</div>
            ))}
            <span className="inline-block px-2 py-1 rounded text-[8px] font-semibold text-white" style={{ background: accent }}>Enviar</span>
          </div>
        </div>
        <div>
          <div className="relative h-[64px] rounded overflow-hidden border border-neutral-300 bg-[linear-gradient(#e8e6e1_1px,transparent_1px),linear-gradient(90deg,#e8e6e1_1px,transparent_1px)] bg-[size:12px_12px] bg-[#f1efe9]">
            <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full" style={{ color: accent }}><MapPin size={16} fill="currentColor" /></span>
          </div>
          <div className="mt-1.5 space-y-0.5 text-[7.5px] text-neutral-600">
            <div className="flex items-center gap-1"><MapPin size={8} /> {topic.contact.address}</div>
            <div className="flex items-center gap-1"><Phone size={8} /> {topic.contact.phone}</div>
            <div className="flex items-center gap-1"><Clock size={8} /> {topic.contact.hours}</div>
          </div>
        </div>
      </Section>

      <Section id="footer" active={act("footer")} dimmed={dim("footer")} onHover={onHover} badge={badge("footer")}
        className="px-5 max-lg:pl-9 py-3 bg-[#101418] text-white/70 text-[8px]">
        <div className="grid grid-cols-[1.2fr_2fr_1fr] gap-3">
          <div>
            <div className="text-[9px] font-display font-semibold text-white">{topic.brand}</div>
            <div className="mt-1">© {new Date().getFullYear()} Todos los derechos reservados.</div>
          </div>
          <div>
            <div className="text-white/90 font-semibold mb-1">Mapa del sitio</div>
            <div className="flex flex-wrap gap-x-3 gap-y-0.5">
              {topic.nav.map((p) => <span key={p} className="before:content-['↳_'] before:text-white/30">{p}</span>)}
            </div>
          </div>
          <div>
            <div className="text-white/90 font-semibold mb-1">Legal</div>
            <div>Privacidad</div><div>Términos</div>
          </div>
        </div>
      </Section>
    </div>
  );
}
