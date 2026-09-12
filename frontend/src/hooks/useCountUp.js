import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

// Animates an integer count from 0 to `value` once the element scrolls into view.
// Non-numeric targets (e.g. "React · FastAPI · IA") are returned as-is.
export default function useCountUp(value, { duration = 1.4 } = {}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const prefersReduced = useReducedMotion();
  const numeric = parseInt(String(value).replace(/[^\d]/g, ""), 10);
  const suffix = String(value).replace(/^[\d.,]+/, "");
  const isNumeric = !Number.isNaN(numeric) && /^\d/.test(String(value).trim());

  const [display, setDisplay] = useState(isNumeric ? 0 : value);

  useEffect(() => {
    if (!isNumeric || !isInView) return;
    if (prefersReduced) {
      setDisplay(numeric);
      return;
    }

    let raf;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / (duration * 1000), 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      setDisplay(Math.round(numeric * eased));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isInView, isNumeric, numeric, prefersReduced]);

  return { ref, text: isNumeric ? `${display}${suffix}` : display };
}
