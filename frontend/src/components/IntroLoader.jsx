import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { BRAND } from "../data/brand";

const SESSION_KEY = "tk-intro-played";

// A faster, low-glow take on the brand's intro video: a quick burst of light
// forms the mark, it holds for a beat, then flies & scales into the exact
// spot where the Hero's logo already sits, "landing" there as the backdrop
// clears. Click the header wordmark any time to replay it.
const BURST_MS = 420; // rays flash + mark blooms in, roughly together
const WORDMARK_DELAY_MS = 300;
const HOLD_MS = 450; // pause once the lockup has fully formed
const FLIGHT_MS = 380; // logo travels/scales to the Hero position
const REVEAL_MS = 260; // backdrop fades away once the logo has landed

const DOCK_START_MS = BURST_MS + WORDMARK_DELAY_MS + HOLD_MS;
const REVEAL_START_MS = DOCK_START_MS + FLIGHT_MS;
const FINISH_MS = REVEAL_START_MS + REVEAL_MS;

const RAY_ANGLES = Array.from({ length: 10 }, (_, i) => i * 36);

function Rays({ hide }) {
  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
      {RAY_ANGLES.map((angle) => (
        <motion.div
          key={angle}
          className="absolute left-1/2 top-1/2"
          style={{
            width: 2,
            height: 110,
            marginLeft: -1,
            marginTop: -110,
            transformOrigin: "bottom center",
            rotate: angle,
            background:
              "linear-gradient(to top, rgba(255,255,255,0.85), rgba(255,255,255,0))",
          }}
          initial={{ scaleY: 0, opacity: 0 }}
          animate={
            hide
              ? { opacity: 0 }
              : { scaleY: [0, 1, 0.4], opacity: [0, 0.85, 0] }
          }
          transition={
            hide ? { duration: 0.12 } : { duration: BURST_MS / 1000, ease: "easeOut" }
          }
        />
      ))}
    </div>
  );
}

const SPARKLE_SPOTS = [
  { x: -128, y: -104, delay: 0.05 },
  { x: 136, y: -82, delay: 0.14 },
  { x: -104, y: 116, delay: 0.09 },
  { x: 130, y: 100, delay: 0.2 },
  { x: 0, y: -148, delay: 0.16 },
];

function Sparkles({ hide }) {
  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
      {SPARKLE_SPOTS.map((s, i) => (
        <motion.div
          key={i}
          className="absolute left-1/2 top-1/2 w-1.5 h-1.5 bg-white"
          style={{
            marginLeft: s.x,
            marginTop: s.y,
            rotate: 45,
            clipPath: "polygon(50% 0%, 65% 35%, 100% 50%, 65% 65%, 50% 100%, 35% 65%, 0% 50%, 35% 35%)",
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={hide ? { opacity: 0 } : { opacity: [0, 1, 0], scale: [0, 1, 0.6] }}
          transition={
            hide
              ? { duration: 0.12 }
              : { duration: 0.5, delay: s.delay, ease: "easeOut" }
          }
        />
      ))}
    </div>
  );
}

function IntroSequence({ onDone }) {
  const [phase, setPhase] = useState("burst"); // burst -> dock -> reveal
  const [dockTransform, setDockTransform] = useState(null);
  const markRef = useRef(null);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const timers = [];

    timers.push(
      setTimeout(() => {
        const target = document.querySelector('[data-testid="hero-logo-mark"]');
        const mark = markRef.current;
        if (target && mark) {
          const t = target.getBoundingClientRect();
          const m = mark.getBoundingClientRect();
          setDockTransform({
            x: t.left + t.width / 2 - (m.left + m.width / 2),
            y: t.top + t.height / 2 - (m.top + m.height / 2),
            scale: t.width / m.width,
          });
        } else {
          setDockTransform({ x: 0, y: 0, scale: 0.4 });
        }
        setPhase("dock");
      }, DOCK_START_MS)
    );

    timers.push(setTimeout(() => setPhase("reveal"), REVEAL_START_MS));

    timers.push(
      setTimeout(() => {
        try {
          sessionStorage.setItem(SESSION_KEY, "1");
        } catch {
          /* private browsing / storage disabled — safe to ignore */
        }
        document.body.style.overflow = "";
        onDone();
      }, FINISH_MS)
    );

    return () => {
      timers.forEach(clearTimeout);
      document.body.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const isDockingOrLater = phase === "dock" || phase === "reveal";

  return (
    <motion.div
      data-testid="intro-loader"
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#050505]"
      initial={{ opacity: 1 }}
      animate={{ opacity: phase === "reveal" ? 0 : 1 }}
      transition={{ duration: REVEAL_MS / 1000, ease: [0.4, 0, 1, 1] }}
    >
      <div className="relative flex items-center justify-center">
        {/* soft glow pulse behind the burst — brief, not sustained */}
        <motion.div
          aria-hidden="true"
          className="absolute w-[560px] h-[560px] rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0) 62%)",
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: isDockingOrLater ? 0 : [0, 0.8, 0.15] }}
          transition={
            isDockingOrLater
              ? { duration: 0.15 }
              : { duration: BURST_MS / 1000, times: [0, 0.45, 1], ease: "easeOut" }
          }
        />

        <Rays hide={isDockingOrLater} />
        <Sparkles hide={isDockingOrLater} />

        <motion.img
          ref={markRef}
          src={BRAND.logoOnDark}
          alt="Tekoha Systems"
          className="w-56 sm:w-72 md:w-80 h-auto relative"
          initial={{ opacity: 0, scale: 0.15, rotate: -70, filter: "blur(10px) brightness(1.8)" }}
          animate={
            isDockingOrLater
              ? {
                  opacity: 1,
                  scale: dockTransform?.scale ?? 0.4,
                  rotate: 0,
                  x: dockTransform?.x ?? 0,
                  y: dockTransform?.y ?? 0,
                  filter: "blur(0px) brightness(1)",
                }
              : {
                  opacity: 1,
                  scale: [0.15, 1.12, 1],
                  rotate: [-70, 6, 0],
                  filter: [
                    "blur(10px) brightness(1.8)",
                    "blur(1px) brightness(1.2)",
                    "blur(0px) brightness(1)",
                  ],
                }
          }
          transition={
            isDockingOrLater
              ? { duration: FLIGHT_MS / 1000, ease: [0.6, 0, 0.4, 1] }
              : { duration: BURST_MS / 1000, ease: [0.16, 1, 0.3, 1] }
          }
        />
      </div>

      <motion.div
        className="mt-6 flex flex-col items-center relative"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: isDockingOrLater ? 0 : 1, y: 0 }}
        transition={
          isDockingOrLater
            ? { duration: 0.15 }
            : {
                duration: 0.35,
                delay: WORDMARK_DELAY_MS / 1000,
                ease: [0.16, 1, 0.3, 1],
              }
        }
      >
        <span className="font-display text-white text-2xl sm:text-3xl tracking-[0.3em] font-medium">
          TEKOHA
        </span>
        <span className="font-display text-white/50 text-sm sm:text-base tracking-[0.4em] mt-1">
          SYSTEMS
        </span>
      </motion.div>
    </motion.div>
  );
}

export default function IntroLoader() {
  const prefersReduced = useReducedMotion();
  const [show, setShow] = useState(false);
  const [playId, setPlayId] = useState(0);
  const checkedRef = useRef(false);

  useEffect(() => {
    if (checkedRef.current) return;
    checkedRef.current = true;
    let alreadyPlayed = false;
    try {
      alreadyPlayed = Boolean(sessionStorage.getItem(SESSION_KEY));
    } catch {
      /* private browsing / storage disabled */
    }
    if (!alreadyPlayed && !prefersReduced) setShow(true);
  }, [prefersReduced]);

  useEffect(() => {
    const onReplay = () => {
      if (prefersReduced) return; // still respect the OS-level preference
      setPlayId((n) => n + 1);
      setShow(true);
    };
    window.addEventListener("tk:replay-intro", onReplay);
    return () => window.removeEventListener("tk:replay-intro", onReplay);
  }, [prefersReduced]);

  if (!show) return null;

  return <IntroSequence key={playId} onDone={() => setShow(false)} />;
}
