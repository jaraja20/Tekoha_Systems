import { useEffect, useRef } from "react";

// Hook that applies .is-visible to elements with .tk-reveal when they enter viewport
export default function useReveal() {
  const rootRef = useRef(null);

  useEffect(() => {
    const els = (rootRef.current || document).querySelectorAll(
      ".tk-reveal, .tk-section-fade"
    );
    if (!els.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -60px 0px" }
    );

    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return rootRef;
}
