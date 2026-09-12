import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X, ZoomIn } from "lucide-react";
import { REFERENCE_SCHEMATICS } from "../../data/landingTopics";
import { fadeUp, staggerContainer, viewportOnce } from "../../lib/motion";

// Lightbox gallery of full-size structural-layout infographics per topic.
export default function SchematicGallery() {
  const [index, setIndex] = useState(null);
  const open = index !== null;

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setIndex(null);
      if (e.key === "ArrowRight") setIndex((i) => (i + 1) % REFERENCE_SCHEMATICS.length);
      if (e.key === "ArrowLeft") setIndex((i) => (i - 1 + REFERENCE_SCHEMATICS.length) % REFERENCE_SCHEMATICS.length);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div data-testid="schematic-gallery">
      <motion.div
        variants={staggerContainer(0.08)}
        initial="hidden"
        whileInView="show"
        viewport={viewportOnce}
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4"
      >
        {REFERENCE_SCHEMATICS.map((s, i) => (
          <motion.button
            key={s.id}
            type="button"
            variants={fadeUp()}
            whileHover={{ y: -6 }}
            onClick={() => setIndex(i)}
            data-testid={`schematic-thumb-${s.id}`}
            className="group text-left rounded-lg overflow-hidden border border-neutral-200 bg-white"
          >
            <div className="relative aspect-[16/9] overflow-hidden bg-neutral-100">
              <img src={s.src} alt={`Esquema ${s.label}`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" loading="lazy" />
              <span className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/30 transition-colors">
                <ZoomIn className="text-white opacity-0 group-hover:opacity-100 transition-opacity" size={22} />
              </span>
            </div>
            <div className="px-3 py-2 text-xs font-medium text-neutral-800">{s.label}</div>
          </motion.button>
        ))}
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[300] bg-black/92 flex items-center justify-center p-4 md:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIndex(null)}
            data-testid="schematic-lightbox"
          >
            <button type="button" aria-label="Cerrar" className="absolute top-5 right-5 text-white/70 hover:text-white" onClick={() => setIndex(null)}>
              <X size={26} />
            </button>
            <button type="button" aria-label="Anterior" className="absolute left-3 md:left-6 text-white/70 hover:text-white" onClick={(e) => { e.stopPropagation(); setIndex((i) => (i - 1 + REFERENCE_SCHEMATICS.length) % REFERENCE_SCHEMATICS.length); }}>
              <ChevronLeft size={32} />
            </button>
            <button type="button" aria-label="Siguiente" className="absolute right-3 md:right-6 text-white/70 hover:text-white" onClick={(e) => { e.stopPropagation(); setIndex((i) => (i + 1) % REFERENCE_SCHEMATICS.length); }}>
              <ChevronRight size={32} />
            </button>
            <motion.img
              key={REFERENCE_SCHEMATICS[index].id}
              src={REFERENCE_SCHEMATICS[index].src}
              alt={REFERENCE_SCHEMATICS[index].label}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-full max-h-full rounded-lg shadow-2xl"
            />
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 text-white/70 text-sm">
              {REFERENCE_SCHEMATICS[index].label} · {index + 1}/{REFERENCE_SCHEMATICS.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
