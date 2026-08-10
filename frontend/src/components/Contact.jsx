import { ArrowUpRight, Mail, Instagram, MessageCircle, MapPin } from "lucide-react";
import { BRAND, waLink } from "../data/brand";

const channels = [
  {
    id: "whatsapp",
    label: "WhatsApp",
    value: BRAND.whatsappDisplay,
    href: waLink(),
    Icon: MessageCircle,
    note: "Respuesta inmediata",
  },
  {
    id: "instagram",
    label: "Instagram",
    value: BRAND.instagramHandle,
    href: BRAND.instagram,
    Icon: Instagram,
    note: "Trabajos recientes",
  },
  {
    id: "email",
    label: "Email",
    value: BRAND.email,
    href: `mailto:${BRAND.email}`,
    Icon: Mail,
    note: "Cotizaciones formales",
  },
];

export default function Contact() {
  return (
    <section
      id="contacto"
      data-testid="contact-section"
      className="tk-section-fade bg-[#F5F3EE] py-24 md:py-32"
    >
      <div className="tk-container">
        <div className="max-w-4xl mb-16 md:mb-20">
          <div className="tk-reveal">
            <span className="tk-eyebrow text-neutral-500">
              <span className="inline-block w-8 h-px bg-neutral-400 align-middle mr-3" />
              Contacto
            </span>
          </div>
          <div className="mt-6 tk-reveal" style={{ transitionDelay: "120ms" }}>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-[4.5rem] leading-[1] tracking-tight text-neutral-900 font-light">
              Elegí por dónde{" "}
              <span className="italic font-extralight text-neutral-500">
                conversamos.
              </span>
            </h2>
            <p className="mt-6 flex items-center gap-2 text-neutral-600">
              <MapPin size={16} strokeWidth={1.5} />
              <span className="font-body text-sm">{BRAND.location}</span>
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-neutral-300">
          {channels.map((c, i) => {
            const Icon = c.Icon;
            return (
              <a
                key={c.id}
                href={c.href}
                target={c.id === "email" ? "_self" : "_blank"}
                rel="noopener noreferrer"
                data-testid={`contact-channel-${c.id}`}
                className="tk-reveal group bg-[#F5F3EE] p-8 md:p-10 flex flex-col justify-between min-h-[260px] hover:bg-white transition-colors"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="flex items-start justify-between">
                  <Icon size={28} strokeWidth={1.4} className="text-neutral-900" />
                  <ArrowUpRight
                    size={20}
                    strokeWidth={1.4}
                    className="text-neutral-400 group-hover:text-neutral-900 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all"
                  />
                </div>
                <div>
                  <div className="font-display text-xs tracking-[0.3em] uppercase text-neutral-500 mb-2">
                    {c.label}
                  </div>
                  <div className="font-display text-2xl md:text-3xl text-neutral-900 font-medium break-all">
                    {c.value}
                  </div>
                  <div className="mt-3 text-sm text-neutral-500">{c.note}</div>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
