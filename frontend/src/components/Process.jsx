import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { PROCESS } from "../data/brand";
import { fadeUp, staggerContainer, viewportOnce } from "../lib/motion";

export default function Process() {
  const listRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ["start center", "end center"],
  });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const idx = Math.min(PROCESS.length - 1, Math.max(0, Math.floor(v * PROCESS.length)));
    setActiveIndex(idx);
  });

  return (
    <section
      id="proceso"
      data-testid="process-section"
      className="bg-[#F8F9FA] py-24 md:py-32"
    >
      <div className="tk-container">
        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
          className="max-w-4xl mb-16 md:mb-20"
        >
          <motion.span variants={fadeUp()} className="tk-eyebrow text-neutral-500">
            <span className="inline-block w-8 h-px bg-neutral-400 align-middle mr-3" />
            Proceso
          </motion.span>
          <motion.h2
            variants={fadeUp()}
            className="mt-6 font-display text-4xl sm:text-5xl lg:text-[4.5rem] leading-[1] tracking-tight text-neutral-900 font-light"
          >
            Cinco pasos.{" "}
            <span className="italic font-extralight text-neutral-500">
              Sin sorpresas.
            </span>
          </motion.h2>
          <motion.p
            variants={fadeUp()}
            className="mt-8 max-w-2xl font-body text-neutral-600 text-base md:text-lg leading-relaxed"
          >
            Trabajamos en sprints cortos con demos semanales. Vos siempre
            sabés en qué estamos y por qué.
          </motion.p>
        </motion.div>

        <div className="relative">
          {/* Progress track + fill, aligned to the step-number column */}
          <div className="absolute left-0 top-0 bottom-0 w-px bg-neutral-300" aria-hidden="true">
            <motion.div
              className="w-px bg-black origin-top"
              style={{ scaleY: scrollYProgress, height: "100%" }}
            />
          </div>

          <ol ref={listRef} className="border-t border-neutral-300">
          {PROCESS.map((p, i) => {
            const isActive = i === activeIndex;
            return (
              <motion.li
                key={p.num}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{ duration: 0.7, delay: i * 0.05 }}
                data-testid={`process-step-${i + 1}`}
                data-active={isActive}
                className="border-b border-neutral-300"
              >
                <motion.div
                  animate={{ opacity: isActive ? 1 : 0.55 }}
                  transition={{ duration: 0.4 }}
                  className="grid grid-cols-12 gap-6 py-8 md:py-10 pl-6 md:pl-8"
                >
                  <motion.div
                    animate={{
                      color: isActive ? "#0A0A0A" : "#A3A3A3",
                      scale: isActive ? 1.08 : 1,
                    }}
                    transition={{ duration: 0.4 }}
                    className="col-span-2 md:col-span-1 font-display text-lg md:text-xl tracking-wider origin-left"
                  >
                    {p.num}
                  </motion.div>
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
                </motion.div>
              </motion.li>
            );
          })}
          </ol>
        </div>
      </div>
    </section>
  );
}
