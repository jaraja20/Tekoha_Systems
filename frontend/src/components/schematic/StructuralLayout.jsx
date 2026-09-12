import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Plus } from "lucide-react";
import { waLink } from "../../data/brand";
import useConnectors from "../../hooks/useConnectors";
import BrowserFrame from "./BrowserFrame";
import MiniLanding from "./MiniLanding";
import MiniSaas from "./MiniSaas";
import MiniWebsite from "./MiniWebsite";
import MiniApp from "./MiniApp";
import MiniPhone from "./MiniPhone";
import MiniChat from "./MiniChat";
import { viewportOnce } from "../../lib/motion";

const MOCKUP_BY_KIND = { landing: MiniLanding, saas: MiniSaas, web: MiniWebsite, app: MiniApp, phone: MiniPhone, chat: MiniChat };
const FRAME_URL_BY_KIND = { app: (t) => `${t.id}.local`, chat: (t) => `wa.me/${t.id}`, phone: null };

// The annotated "structural layout" infographic: numbered callout boxes on
// the left, a real mini interface (per topic) on the right, and connector
// lines drawn between them. Driven entirely by `config` (see layoutConfigs).
export default function StructuralLayout({ config }) {
  const { topics, sectionsByKind, titleTop, titleSub, intro, differentials, hint, ctaContext = "mi proyecto" } = config;
  const [topicId, setTopicId] = useState(topics[0].id);
  const [active, setActive] = useState(null);
  const [openId, setOpenId] = useState(null);
  const containerRef = useRef(null);
  const topic = topics.find((t) => t.id === topicId) || topics[0];
  const sections = useMemo(
    () => (config.sectionsFor ? config.sectionsFor(topic) : sectionsByKind[topic.kind]),
    [config, topic, sectionsByKind]
  );
  const Mockup = MOCKUP_BY_KIND[topic.kind];
  const urlFn = FRAME_URL_BY_KIND[topic.kind];
  const frameUrl = urlFn === null ? null : urlFn ? urlFn(topic) : `${topic.id}.com.py`;

  const pairs = useMemo(
    () => sections.map((s) => ({ from: `callout-${s.id}`, to: `section-${s.id}`, id: s.id })),
    [sections]
  );
  const { lines } = useConnectors(containerRef, pairs, [topicId, openId]);

  const mockup = (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={topic.id}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -12 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      >
        <Mockup topic={topic} sections={sections} activeSection={active || openId} onHover={setActive} />
      </motion.div>
    </AnimatePresence>
  );

  return (
    <div data-testid="structural-layout">
      <div className="flex flex-col gap-6 mb-10">
        <div className="flex flex-col lg:flex-row lg:items-end gap-6 lg:gap-12">
          <div>
            <div className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-neutral-900 leading-[0.95] whitespace-nowrap">
              {titleTop}
            </div>
            <div className="font-display text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight text-neutral-500 leading-[1] whitespace-nowrap">
              {titleSub}
            </div>
          </div>
          <div className="max-w-md">
            <p className="text-sm text-neutral-600 leading-relaxed">{intro}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {differentials.map((d) => (
                <span key={d} className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-neutral-800 border border-neutral-300 rounded-full px-2.5 py-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B73225]" />{d}
                </span>
              ))}
            </div>
          </div>
        </div>
        {topics.length > 1 && (
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Tópico">
            {topics.map((t) => (
              <button
                key={t.id}
                role="tab"
                aria-selected={t.id === topicId}
                onClick={() => { setTopicId(t.id); setActive(null); setOpenId(null); }}
                data-testid={`topic-${t.id}`}
                className={`flex items-center gap-2 pl-1 pr-3 py-1 rounded-full border text-xs transition-colors ${
                  t.id === topicId
                    ? "bg-neutral-900 text-white border-neutral-900"
                    : "bg-white text-neutral-700 border-neutral-300 hover:border-neutral-900"
                }`}
              >
                <img src={t.image} alt="" className="w-6 h-6 rounded-full object-cover" loading="lazy" />
                {t.label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div ref={containerRef} className="relative grid grid-cols-1 lg:grid-cols-[300px_minmax(0,1fr)] gap-8 lg:gap-14 items-start">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={topic.kind + sections.length}
            initial="hidden"
            animate="show"
            exit={{ opacity: 0, transition: { duration: 0.15 } }}
            variants={{ show: { transition: { staggerChildren: 0.06 } } }}
            className="flex flex-col gap-3 lg:pt-6 order-2 lg:order-1"
          >
            {sections.map((s) => {
              const isActive = active === s.id;
              const isOpen = openId === s.id;
              return (
                <motion.div key={s.id} variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}>
                  <button
                    type="button"
                    data-node={`callout-${s.id}`}
                    data-testid={`callout-${s.id}`}
                    aria-expanded={isOpen}
                    onMouseEnter={() => setActive(s.id)}
                    onMouseLeave={() => setActive(null)}
                    onFocus={() => setActive(s.id)}
                    onBlur={() => setActive(null)}
                    onClick={() => setOpenId((prev) => (prev === s.id ? null : s.id))}
                    className={`relative w-full text-left rounded-xl px-4 py-3 border transition-all duration-300 bg-gradient-to-br from-[#1f1f1f] to-[#070707] text-white ${
                      isActive || isOpen ? "border-[#B73225] shadow-[0_0_0_1px_#B73225,0_20px_40px_-20px_rgba(183,50,37,0.6)] -translate-y-0.5" : "border-white/10"
                    } ${isOpen ? "rounded-b-none" : ""}`}
                  >
                    <div className="flex items-baseline gap-2 pr-6">
                      {s.num && <span className="text-[#B73225] font-display font-bold text-sm">{s.num}.</span>}
                      <span className="font-display font-semibold text-sm uppercase tracking-wide">{s.title}</span>
                    </div>
                    <div className="text-[11px] text-white/50 mt-0.5">({s.sub})</div>
                    <ChevronDown size={14} className={`absolute right-3 top-3.5 text-white/50 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                    <span className={`hidden lg:block absolute -right-1.5 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full border-2 border-[#0A0A0A] transition-colors ${isActive || isOpen ? "bg-[#B73225]" : "bg-white/60"}`} />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="panel"
                        data-testid={`callout-panel-${s.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden rounded-b-xl border border-t-0 border-[#B73225]/60 bg-white"
                      >
                        <div className="p-4">
                          <div className="text-[10px] uppercase tracking-[0.25em] text-neutral-400">Qué es</div>
                          <p className="mt-1 text-sm text-neutral-800 leading-relaxed">{s.what}</p>
                          <div className="mt-3 text-[10px] uppercase tracking-[0.25em] text-neutral-400">Se puede agregar</div>
                          <ul className="mt-1.5 flex flex-wrap gap-1.5">
                            {s.addons.map((a) => (
                              <li key={a} className="inline-flex items-center gap-1 text-[11px] text-neutral-800 border border-neutral-300 rounded-full pl-1.5 pr-2.5 py-0.5">
                                <Plus size={10} className="text-[#B73225]" />{a}
                              </li>
                            ))}
                          </ul>
                          <a
                            href={waLink(`Hola Tekoha Systems, quiero saber más sobre "${s.title}" para ${ctaContext}.`)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-neutral-900 tk-link"
                          >
                            Consultar por esto <ArrowUpRight size={12} />
                          </a>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={viewportOnce}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="order-1 lg:order-2 min-w-0"
        >
          {frameUrl ? <BrowserFrame url={frameUrl}>{mockup}</BrowserFrame> : <div className="rounded-xl overflow-hidden border border-white/10 bg-[#0d0d0d]">{mockup}</div>}
        </motion.div>

        <svg className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none overflow-visible" aria-hidden="true">
          {lines.map((l, i) => {
            const isActive = active === l.id || openId === l.id;
            return (
              <g key={l.id}>
                <motion.path
                  d={l.d}
                  fill="none"
                  stroke={isActive ? "#B73225" : "rgba(10,10,10,0.35)"}
                  strokeWidth={isActive ? 2 : 1.25}
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={viewportOnce}
                  transition={{ duration: 0.8, delay: 0.3 + i * 0.08, ease: "easeOut" }}
                />
                <circle cx={l.x2} cy={l.y2} r={isActive ? 4 : 3} fill={isActive ? "#B73225" : "#0A0A0A"} />
              </g>
            );
          })}
        </svg>
      </div>

      <p className="mt-6 text-xs text-neutral-500">
        Pasá el mouse por cada bloque para ver a qué parte corresponde y hacé clic para ver qué es y qué se puede agregar. {hint}
      </p>
    </div>
  );
}
