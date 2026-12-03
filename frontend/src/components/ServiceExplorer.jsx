import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, ChevronLeft, ChevronRight } from "lucide-react";
import { SERVICE_PAGES } from "../data/servicePages";
import { fadeUp, staggerContainer, viewportOnce } from "../lib/motion";
import useMediaQuery from "../hooks/useMediaQuery";

const CATEGORY_ICON_COLOR = "#B73225";
const SWIPE_DISTANCE = 60; // px
const SWIPE_VELOCITY = 500; // px/s

// Visual explorer for the 9 service pages: a list drives a big animated
// preview (photo + structure strip + CTA). On touch screens the preview
// itself is swipeable (drag="x") and there are tap arrows, because hovering
// the list to "preview" a service isn't possible without a mouse.
export default function ServiceExplorer() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const service = SERVICE_PAGES[index];
  // Once the person has deliberately picked a service (tap, drag, arrow,
  // dot) we stop auto-advancing for good — resuming on mouseLeave is a
  // desktop-only nicety and should never yank back control on touch.
  const interactedRef = useRef(false);
  // Below `lg` the list stacks above the preview and runs horizontally, so
  // autoplay competes with reading; keep autoplay for the desktop "ambient
  // showcase" layout only.
  const isDesktopLayout = useMediaQuery("(min-width: 1024px)");
  // Real mouse available? On a device that CAN hover, hovering a list item
  // already previews it before the click, so a click should navigate right
  // away like before. On touch, there's no hover preview, so the first tap
  // on an item must only preview it — tracked in its own ref rather than
  // against `isActive`, because touch emulation can fire a synthetic
  // mouseenter right before the click and set the index early.
  const canHover = useMediaQuery("(hover: hover) and (pointer: fine)");
  const lastTappedRef = useRef(null);

  const goTo = (i) => {
    interactedRef.current = true;
    setPaused(true);
    setIndex(((i % SERVICE_PAGES.length) + SERVICE_PAGES.length) % SERVICE_PAGES.length);
  };

  useEffect(() => {
    if (paused || !isDesktopLayout) return undefined;
    const t = setInterval(() => setIndex((i) => (i + 1) % SERVICE_PAGES.length), 5000);
    return () => clearInterval(t);
  }, [paused, isDesktopLayout]);

  const handleDragEnd = (_e, info) => {
    if (info.offset.x <= -SWIPE_DISTANCE || info.velocity.x <= -SWIPE_VELOCITY) {
      goTo(index + 1);
    } else if (info.offset.x >= SWIPE_DISTANCE || info.velocity.x >= SWIPE_VELOCITY) {
      goTo(index - 1);
    }
  };

  return (
    <section
      id="servicios"
      data-testid="service-explorer"
      className="bg-[#0A0A0A] text-white py-20 md:py-28 border-b border-white/10 relative overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        if (!interactedRef.current) setPaused(false);
      }}
    >
      <div className="tk-container">
        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="max-w-3xl mb-10 md:mb-14"
        >
          <motion.span variants={fadeUp()} className="tk-eyebrow text-white/50">
            <span className="inline-block w-8 h-px bg-white/30 align-middle mr-3" />
            Explorá por área
          </motion.span>
          <motion.h2
            variants={fadeUp()}
            className="mt-6 font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.05] tracking-tight font-light"
          >
            Nuestras especialidades,{" "}
            <span className="italic font-extralight text-white/50">cada una con su propia página.</span>
          </motion.h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[360px_minmax(0,1fr)] gap-6 lg:gap-10 items-stretch">
          {/* List */}
          <div className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible -mx-6 px-6 lg:mx-0 lg:px-0 pb-2 lg:pb-0 snap-x">
            {SERVICE_PAGES.map((s, i) => {
              const isActive = i === index;
              return (
                <Link
                  key={s.slug}
                  to={`/servicios/${s.slug}`}
                  onMouseEnter={() => setIndex(i)}
                  onFocus={() => setIndex(i)}
                  onClick={(e) => {
                    if (canHover) return; // already previewed on hover — navigate normally
                    // First tap on this item (in this touch session): just
                    // preview it in the big panel. Tapping it again — now
                    // that it's the selected one — follows the link for real.
                    if (lastTappedRef.current !== i) {
                      e.preventDefault();
                      lastTappedRef.current = i;
                      goTo(i);
                    }
                  }}
                  data-testid={`explorer-item-${s.slug}`}
                  className={`group relative shrink-0 snap-start text-left rounded-lg px-4 py-3 border transition-colors min-w-[200px] lg:min-w-0 ${
                    isActive ? "border-white/30 bg-white/[0.04]" : "border-transparent hover:border-white/15"
                  }`}
                >
                  {isActive && (
                    <motion.span layoutId="explorer-indicator" className="absolute left-0 top-3 bottom-3 w-0.5 bg-[#B73225] rounded-full" />
                  )}
                  <div className="flex items-baseline gap-3 pl-2">
                    <span className="font-display text-xs text-white/40 tracking-wider">{s.num}</span>
                    <span className={`font-display text-base font-medium ${isActive ? "text-white" : "text-white/70"}`}>{s.title}</span>
                  </div>
                  <div className="pl-2 mt-0.5 text-[11px] uppercase tracking-[0.2em] text-white/35 flex items-center justify-between">
                    {s.category}
                    <ArrowUpRight size={12} className={`transition-opacity ${isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`} />
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Preview */}
          <motion.div
            className="relative rounded-2xl overflow-hidden border border-white/10 bg-black min-h-[440px] lg:min-h-[520px] cursor-grab active:cursor-grabbing"
            style={{ touchAction: "pan-y" }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.12}
            onDragEnd={handleDragEnd}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={service.slug}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45 }}
                className="absolute inset-0"
              >
                <motion.img
                  src={service.image}
                  alt=""
                  className="absolute inset-0 w-full h-full object-cover"
                  initial={{ scale: 1.08 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 6, ease: "linear" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/20" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/30 to-transparent" />
              </motion.div>
            </AnimatePresence>

            <div className="relative h-full flex flex-col justify-end p-6 md:p-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={service.slug + "-text"}
                  initial="hidden"
                  animate="show"
                  exit={{ opacity: 0, y: -8, transition: { duration: 0.2 } }}
                  variants={{ show: { transition: { staggerChildren: 0.06 } } }}
                >
                  <motion.div variants={fadeUp()} className="tk-eyebrow text-white/60">
                    {service.category} · {service.num}
                  </motion.div>
                  <motion.h3 variants={fadeUp()} className="mt-3 font-display text-3xl md:text-5xl font-light tracking-tight leading-[1]">
                    {service.title}
                    <span className="block italic font-extralight text-white/60 text-2xl md:text-3xl mt-1">{service.tagline}</span>
                  </motion.h3>

                  {/* structure strip */}
                  <motion.div variants={fadeUp()} className="mt-5 flex flex-wrap gap-2">
                    {service.structure.map((st, i) => (
                      <span key={st.title} className="inline-flex items-center gap-2 text-[11px] border border-white/20 rounded-full pl-1.5 pr-3 py-1 bg-black/40 backdrop-blur">
                        <span className="w-4 h-4 rounded-full text-[9px] font-bold flex items-center justify-center" style={{ background: CATEGORY_ICON_COLOR }}>
                          {i + 1}
                        </span>
                        {st.title}
                      </span>
                    ))}
                  </motion.div>

                  <motion.ul variants={fadeUp()} className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm text-white/70">
                    {service.includes.slice(0, 3).map((inc) => (
                      <li key={inc} className="flex items-center gap-2"><Check size={14} className="text-white" />{inc}</li>
                    ))}
                  </motion.ul>

                  <motion.div variants={fadeUp()} className="mt-6 flex items-center gap-4">
                    <Link
                      to={`/servicios/${service.slug}`}
                      data-testid={`explorer-open-${service.slug}`}
                      className="tk-btn-primary"
                    >
                      Ver esta especialidad
                      <ArrowUpRight size={16} />
                    </Link>
                    <span className="text-xs text-white/40 hidden md:inline">{index + 1} / {SERVICE_PAGES.length}</span>
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>

          </motion.div>

          {/* Controls live in their own row below the card, not overlaid on it:
              the bottom-anchored text block's height varies a lot from service
              to service (some have 4 structure chips, some fewer), so anything
              floated on top of the card risked sitting right over the kicker
              on the taller ones. Down here it never collides with anything. */}
          <div className="flex items-center justify-between gap-4">
            <button
              type="button"
              aria-label="Especialidad anterior"
              onClick={() => goTo(index - 1)}
              className="w-9 h-9 shrink-0 rounded-full border border-white/15 flex items-center justify-center text-white/70 hover:bg-white/10 hover:text-white transition-colors"
            >
              <ChevronLeft size={17} />
            </button>

            <div className="flex gap-0.5">
              {SERVICE_PAGES.map((s, i) => (
                <button
                  key={s.slug}
                  type="button"
                  aria-label={s.title}
                  onClick={() => goTo(i)}
                  className="p-2.5 -m-1"
                >
                  <span className={`block h-1.5 rounded-full transition-all ${i === index ? "w-6 bg-white" : "w-1.5 bg-white/30 hover:bg-white/60"}`} />
                </button>
              ))}
            </div>

            <button
              type="button"
              aria-label="Siguiente especialidad"
              onClick={() => goTo(index + 1)}
              className="w-9 h-9 shrink-0 rounded-full border border-white/15 flex items-center justify-center text-white/70 hover:bg-white/10 hover:text-white transition-colors"
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
