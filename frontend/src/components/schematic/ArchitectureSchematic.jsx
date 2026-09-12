import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Icon } from "./icons";
import useConnectors from "../../hooks/useConnectors";
import { viewportOnce } from "../../lib/motion";

// "Architecture overview" infographic for systems: grouped stages of boxes
// with animated flow lines between them (like the reference's web platform
// architecture panel), in the brand's dark line+node language.
export default function ArchitectureSchematic({ data }) {
  const containerRef = useRef(null);
  const [active, setActive] = useState(null);
  const [isDesktop, setIsDesktop] = useState(() => (typeof window !== "undefined" ? window.innerWidth >= 1024 : true));

  const pairs = useMemo(
    () =>
      data.links.map(([from, to, mode]) => ({
        from,
        to,
        mode: mode || (isDesktop ? "horizontal" : "vertical"),
        id: `${from}->${to}`,
      })),
    [data.links, isDesktop]
  );

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const { lines } = useConnectors(containerRef, pairs, [isDesktop]);
  const isLinked = (l) => active && (l.from === active || l.to === active);

  return (
    <div data-testid="architecture-schematic" className="rounded-2xl border border-white/10 bg-[#0A0A0A] text-white p-6 md:p-10 overflow-hidden relative">
      <div aria-hidden="true" className="absolute -right-32 -top-32 w-[420px] h-[420px] rounded-full border border-white/5" />
      <div className="relative mb-8 md:mb-12">
        <div className="text-[11px] tracking-[0.3em] uppercase text-white/40">Architecture overview</div>
        <h3 className="mt-2 font-display text-2xl md:text-4xl font-medium tracking-tight">{data.title}</h3>
        <p className="mt-2 text-white/55 text-sm md:text-base max-w-2xl">{data.subtitle}</p>
      </div>

      <div
        ref={containerRef}
        className="relative grid gap-10 lg:gap-6"
        style={{ gridTemplateColumns: isDesktop ? `repeat(${data.groups.length}, minmax(0, 1fr))` : "1fr" }}
      >
        {data.groups.map((g, gi) => (
          <div key={gi} className="relative flex flex-col gap-4 lg:px-3">
            {g.label && (
              <div className="text-[10px] tracking-[0.25em] uppercase text-white/40 border-b border-white/10 pb-2">{g.label}</div>
            )}
            {g.nodes.map((n, ni) => {
              const isAct = active === n.id;
              const dim = active && !isAct && !data.links.some(([a, b]) => (a === active && b === n.id) || (b === active && a === n.id));
              return (
                <motion.div
                  key={n.id}
                  data-node={n.id}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={viewportOnce}
                  transition={{ duration: 0.5, delay: gi * 0.15 + ni * 0.06 }}
                  onMouseEnter={() => setActive(n.id)}
                  onMouseLeave={() => setActive(null)}
                  className={`relative z-10 rounded-lg border px-4 py-3 bg-[#111] transition-all duration-300 cursor-default ${
                    isAct ? "border-[#B73225] shadow-[0_0_0_1px_#B73225]" : "border-white/12"
                  } ${dim ? "opacity-35" : "opacity-100"}`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`w-9 h-9 rounded-md flex items-center justify-center border ${isAct ? "border-[#B73225] text-[#B73225]" : "border-white/15 text-white/80"}`}>
                      <Icon name={n.icon} size={18} strokeWidth={1.6} />
                    </span>
                    <div className="min-w-0">
                      <div className="font-display text-sm md:text-[15px] font-medium leading-tight">{n.label}</div>
                      <div className="text-[11px] text-white/45 leading-tight mt-0.5">{n.sub}</div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        ))}

        <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible" aria-hidden="true">
          <defs>
            <marker id="arch-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#B73225" />
            </marker>
          </defs>
          {lines.map((l, i) => {
            const hot = isLinked(l);
            return (
              <g key={l.id}>
                <motion.path
                  d={l.d}
                  fill="none"
                  stroke={hot ? "#B73225" : "rgba(255,255,255,0.22)"}
                  strokeWidth={hot ? 2 : 1.25}
                  markerEnd="url(#arch-arrow)"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={viewportOnce}
                  transition={{ duration: 0.9, delay: 0.4 + i * 0.06, ease: "easeOut" }}
                />
                {/* moving "signal" dashes */}
                <motion.path
                  d={l.d}
                  fill="none"
                  stroke={hot ? "#ffffff" : "rgba(255,255,255,0.55)"}
                  strokeWidth={hot ? 2 : 1.25}
                  strokeDasharray="6 18"
                  initial={{ strokeDashoffset: 0, opacity: 0 }}
                  whileInView={{ strokeDashoffset: [0, -48], opacity: 1 }}
                  viewport={viewportOnce}
                  transition={{ strokeDashoffset: { duration: 1.6, repeat: Infinity, ease: "linear" }, opacity: { delay: 1.2, duration: 0.4 } }}
                />
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
