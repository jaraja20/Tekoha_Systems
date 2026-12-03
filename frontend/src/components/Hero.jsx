import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { BRAND, waLink } from "../data/brand";
import { fadeUp, staggerContainer } from "../lib/motion";
import useCountUp from "../hooks/useCountUp";
import useMediaQuery from "../hooks/useMediaQuery";

const STATS = [
  { k: "Proyectos entregados", v: "30+" },
  { k: "Clientes activos", v: "12" },
  { k: "Stack moderno", v: "React · FastAPI · IA" },
  { k: "Base", v: "Ciudad del Este, Paraguay" },
];

function Stat({ k, v }) {
  const { ref, text } = useCountUp(v);
  return (
    <div ref={ref} className="border-l border-white/15 pl-4">
      <div className="font-display text-white text-2xl md:text-3xl font-light">
        {text}
      </div>
      <div className="mt-1 text-white/50 text-xs tracking-wide uppercase">
        {k}
      </div>
    </div>
  );
}

export default function Hero() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // The scroll-linked fade below is a desktop-only flourish: on phones the
  // viewport height is short and unreliable (browser chrome collapsing,
  // address-bar resize), so the same 0→0.7 scroll range covers much less
  // real scrolling distance and the headline/CTAs were vanishing almost as
  // soon as the user nudged the page — reported as "letters disappearing
  // fast". On mobile we just keep the content at full opacity instead.
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const markY = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const ringsY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const contentFade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      ref={sectionRef}
      id="top"
      data-testid="hero-section"
      className="relative min-h-screen bg-black overflow-hidden"
    >
      {/* Ambient rotating logo mark behind everything */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-12%] top-1/2 -translate-y-1/2 w-[720px] z-0 hidden md:block"
      >
        <motion.img
          src={BRAND.logoOnDark}
          alt=""
          className="w-full max-w-none opacity-[0.06]"
          style={{ y: markY }}
          animate={{ rotate: 360 }}
          transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
        />
      </div>

      {/* Decorative ñandutí-inspired radial rings - subtle, behind */}
      <div className="absolute -left-60 top-1/2 -translate-y-1/2 z-[1] hidden md:block opacity-40">
        <motion.div style={{ y: ringsY }}>
          <div className="tk-radial w-[520px] h-[520px]" />
          <div className="tk-radial w-[420px] h-[420px]" style={{ left: 50, top: 50 }} />
          <div className="tk-radial w-[300px] h-[300px]" style={{ left: 110, top: 110 }} />
        </motion.div>
      </div>

      <motion.div
        style={{ opacity: isDesktop ? contentFade : 1 }}
        className="tk-container relative z-10 pt-40 pb-24 md:pt-48 md:pb-32 min-h-screen flex flex-col"
      >
        {/* Top eyebrow row */}
        <motion.div
          variants={fadeUp()}
          initial="hidden"
          animate="show"
          className="flex items-center justify-between"
        >
          <span className="tk-eyebrow text-white/60">
            <span className="inline-block w-8 h-px bg-white/40 align-middle mr-3" />
            Software Studio · Paraguay
          </span>
          <span className="hidden md:inline-flex tk-eyebrow text-white/40">
            est. {new Date().getFullYear()}
          </span>
        </motion.div>

        {/* Headline + Logo grid */}
        <div className="mt-14 md:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <motion.div
            variants={fadeUp(0.12)}
            initial="hidden"
            animate="show"
            className="lg:col-span-8"
          >
            <h1 className="font-display text-white text-[2.6rem] sm:text-6xl lg:text-[6.4rem] leading-[0.95] tracking-tight font-light">
              Construimos
              <br />
              <span className="font-normal">software</span>{" "}
              <span className="italic font-extralight text-white/60">paraguayo</span>
              <br />
              <span className="font-medium">sin atajos.</span>
            </h1>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.7, rotate: -20 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 flex justify-center lg:justify-end"
          >
            <img
              data-testid="hero-logo-mark"
              src={BRAND.logoOnDark}
              alt="Tekoha Systems"
              className="w-48 sm:w-60 lg:w-full max-w-[360px] h-auto object-contain"
            />
          </motion.div>
        </div>

        {/* Subhead */}
        <motion.div
          variants={fadeUp(0.26)}
          initial="hidden"
          animate="show"
          className="mt-10 md:mt-14 max-w-2xl"
        >
          <p className="font-body text-white/70 text-base md:text-lg leading-relaxed">
            Diseñamos y desarrollamos páginas, sistemas y apps para negocios que
            quieren verse y operar como las marcas que admiran. Desde Ciudad del Este
            para todo el país.
          </p>
        </motion.div>

        {/* CTAs */}
        <motion.div
          variants={fadeUp(0.38)}
          initial="hidden"
          animate="show"
          className="mt-10 md:mt-12 flex flex-col sm:flex-row gap-4"
        >
          <motion.a
            href={waLink()}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="hero-cta-presupuesto"
            className="tk-btn-primary"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
          >
            Solicitar Presupuesto
            <motion.span
              whileHover={{ x: 3, y: -3 }}
              className="inline-flex"
            >
              <ArrowUpRight size={18} strokeWidth={1.6} />
            </motion.span>
          </motion.a>
          <motion.a
            href="#servicios"
            data-testid="hero-cta-servicios"
            className="tk-btn-outline"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
          >
            Ver Servicios
            <ArrowDownRight size={18} strokeWidth={1.6} />
          </motion.a>
        </motion.div>

        {/* Bottom meta strip */}
        <motion.div
          variants={staggerContainer(0.1, 0.55)}
          initial="hidden"
          animate="show"
          className="mt-auto pt-20 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12"
        >
          {STATS.map((s) => (
            <motion.div key={s.k} variants={fadeUp()}>
              <Stat k={s.k} v={s.v} />
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center text-white/40"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase mb-2">Scroll</span>
        <motion.div
          className="w-px h-12 bg-gradient-to-b from-white/40 to-transparent"
          animate={{ scaleY: [1, 0.6, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "top" }}
        />
      </motion.div>
    </section>
  );
}
