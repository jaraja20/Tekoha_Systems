import { useCallback, useEffect, useState } from "react";

// Measures [data-node] elements inside `containerRef` and returns SVG paths
// (in container pixel coords) connecting each `pairs` entry. Re-measures on
// resize and on a couple of delayed ticks so entrance animations have settled.
export default function useConnectors(containerRef, pairs, deps = []) {
  const [lines, setLines] = useState([]);

  const measure = useCallback(() => {
    const c = containerRef.current;
    if (!c) return;
    const cr = c.getBoundingClientRect();
    const next = [];
    pairs.forEach(({ from, to, mode = "horizontal", id }) => {
      const a = c.querySelector(`[data-node="${from}"]`);
      const b = c.querySelector(`[data-node="${to}"]`);
      if (!a || !b) return;
      const ra = a.getBoundingClientRect();
      const rb = b.getBoundingClientRect();
      let x1, y1, x2, y2, d;
      if (mode === "vertical") {
        x1 = ra.left + ra.width / 2 - cr.left;
        y1 = ra.bottom - cr.top;
        x2 = rb.left + rb.width / 2 - cr.left;
        y2 = rb.top - cr.top;
        const dy = y2 - y1;
        d = `M ${x1} ${y1} C ${x1} ${y1 + dy / 2}, ${x2} ${y2 - dy / 2}, ${x2} ${y2}`;
      } else if (mode === "below") {
        x1 = ra.left + ra.width / 2 - cr.left;
        y1 = ra.bottom - cr.top;
        x2 = rb.left + rb.width / 2 - cr.left;
        y2 = rb.bottom - cr.top;
        d = `M ${x1} ${y1} C ${x1} ${y1 + 70}, ${x2} ${y2 + 70}, ${x2} ${y2}`;
      } else {
        x1 = ra.right - cr.left;
        y1 = ra.top + ra.height / 2 - cr.top;
        x2 = rb.left - cr.left;
        y2 = rb.top + rb.height / 2 - cr.top;
        const dx = x2 - x1;
        d = `M ${x1} ${y1} C ${x1 + dx * 0.5} ${y1}, ${x2 - dx * 0.5} ${y2}, ${x2} ${y2}`;
      }
      next.push({ id: id || `${from}->${to}`, from, to, x1, y1, x2, y2, d });
    });
    setLines(next);
  }, [containerRef, pairs]);

  useEffect(() => {
    measure();
    const ro = new ResizeObserver(() => measure());
    if (containerRef.current) ro.observe(containerRef.current);
    window.addEventListener("resize", measure);
    const timers = [200, 600, 1300, 2200].map((t) => setTimeout(measure, t));
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
      timers.forEach(clearTimeout);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [measure, ...deps]);

  return { lines, measure };
}
