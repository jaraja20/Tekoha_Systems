import { motion } from "framer-motion";
import { viewportOnce } from "../../lib/motion";

// Animated pipeline schematic: renders a service's `structure` steps as
// connected nodes (row on desktop, column on mobile) — the "esquemática"
// of how the service is put together, using the brand's line+node motif.
export default function FlowDiagram({ steps }) {
  return (
    <div className="relative" data-testid="flow-diagram">
      <div className="flex flex-col md:flex-row items-stretch">
        {steps.map((step, i) => (
          <div key={step.title} className="flex flex-col md:flex-row md:flex-1 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={viewportOnce}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="flex-1 border border-neutral-200 bg-white rounded-lg p-5 md:p-6 relative"
            >
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-full border border-neutral-300 flex items-center justify-center text-xs font-display text-neutral-500 shrink-0">
                  {i + 1}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#B73225]" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-lg md:text-xl font-medium tracking-tight text-neutral-900">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-neutral-600 leading-relaxed">{step.desc}</p>
            </motion.div>

            {i < steps.length - 1 && (
              <>
                {/* connector: horizontal on desktop */}
                <div className="hidden md:flex items-center justify-center w-10 shrink-0 relative">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={viewportOnce}
                    transition={{ duration: 0.4, delay: i * 0.12 + 0.4, ease: "easeOut" }}
                    className="h-px w-full bg-neutral-300 origin-left"
                  />
                  <motion.span
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={viewportOnce}
                    transition={{ duration: 0.3, delay: i * 0.12 + 0.7 }}
                    className="absolute w-2 h-2 rounded-full bg-[#B73225]"
                  />
                </div>
                {/* connector: vertical on mobile */}
                <div className="md:hidden flex justify-center h-8 relative">
                  <motion.div
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={viewportOnce}
                    transition={{ duration: 0.35, delay: i * 0.12 + 0.35, ease: "easeOut" }}
                    className="w-px h-full bg-neutral-300 origin-top"
                  />
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
