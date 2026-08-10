import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { waLink } from "../data/brand";

export default function FloatingWhatsApp() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noopener noreferrer"
      data-testid="floating-whatsapp-button"
      aria-label="Contactar por WhatsApp"
      className={`fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 bg-[#25D366] text-white px-5 py-3.5 shadow-2xl shadow-black/30 transition-all duration-500 hover:bg-[#1ebe5d] hover:-translate-y-1 ${
        show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3 pointer-events-none"
      }`}
      style={{ borderRadius: 9999 }}
    >
      <MessageCircle size={18} strokeWidth={1.8} />
      <span className="text-sm font-medium tracking-wide">WhatsApp</span>
    </a>
  );
}
