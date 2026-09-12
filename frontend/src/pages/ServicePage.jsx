import { useEffect } from "react";
import { useParams, Navigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, ExternalLink } from "lucide-react";
import { waLink } from "../data/brand";
import { getServicePage, PORTFOLIO_SITES, SERVICE_PAGES } from "../data/servicePages";
import { STACK } from "../data/brand";
import { fadeUp, staggerContainer, viewportOnce } from "../lib/motion";
import FlowDiagram from "../components/diagrams/FlowDiagram";
import StructuralLayout from "../components/schematic/StructuralLayout";
import SchematicGallery from "../components/schematic/SchematicGallery";
import ArchitectureSchematic from "../components/schematic/ArchitectureSchematic";
import { ARCHITECTURES } from "../data/architectures";
import { getLayoutConfig } from "../data/layoutConfigs";

const PAGE_TYPE_SLUGS = ["paginas-web", "landing-pages"];

export default function ServicePage() {
  const { slug } = useParams();
  const service = getServicePage(slug);

  useEffect(() => {
    if (service) document.title = `${service.title} | Tekoha Systems`;
  }, [service]);

  if (!service) return <Navigate to="/" replace />;

  const stackItems = STACK.filter((s) => service.stackIds?.includes(s.id));
  const isPageType = PAGE_TYPE_SLUGS.includes(service.slug);
  const layoutConfig = getLayoutConfig(service.slug);

  return (
    <div key={service.slug} data-testid={`service-page-${service.slug}`}>
      {/* Hero */}
      <section className="relative bg-black text-white pt-40 pb-20 md:pt-48 md:pb-28 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -right-40 -top-40 w-[600px] h-[600px] rounded-full border border-white/5"
        />
        <div className="tk-container relative">
          <motion.div variants={fadeUp()} initial="hidden" animate="show">
            <span className="tk-eyebrow text-white/50">
              <span className="inline-block w-8 h-px bg-white/30 align-middle mr-3" />
              {service.category} · {service.num}
            </span>
          </motion.div>
          <motion.h1
            variants={fadeUp(0.1)}
            initial="hidden"
            animate="show"
            className="mt-6 font-display text-4xl sm:text-5xl lg:text-7xl leading-[1] tracking-tight font-light max-w-4xl"
          >
            {service.title}
            <br />
            <span className="italic font-extralight text-white/50">{service.tagline}</span>
          </motion.h1>
          <motion.p
            variants={fadeUp(0.2)}
            initial="hidden"
            animate="show"
            className="mt-8 max-w-2xl font-body text-white/70 text-base md:text-lg leading-relaxed"
          >
            {service.heroDesc}
          </motion.p>
          <motion.div variants={fadeUp(0.3)} initial="hidden" animate="show" className="mt-10">
            <a
              href={waLink(service.ctaMessage)}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="service-hero-cta"
              className="tk-btn-primary"
            >
              Solicitar Presupuesto
              <ArrowUpRight size={18} strokeWidth={1.6} />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Estructura */}
      <section className="bg-[#F8F9FA] py-20 md:py-28">
        <div className="tk-container">
          <motion.div
            variants={staggerContainer(0.08)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="max-w-3xl mb-14 md:mb-16"
          >
            <motion.span variants={fadeUp()} className="tk-eyebrow text-neutral-500">
              <span className="inline-block w-8 h-px bg-neutral-400 align-middle mr-3" />
              Cómo está armado
            </motion.span>
            <motion.h2
              variants={fadeUp()}
              className="mt-6 font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.05] tracking-tight text-neutral-900 font-light"
            >
              La estructura detrás del servicio.
            </motion.h2>
          </motion.div>

          {layoutConfig && (
            <div className="mb-20 md:mb-28" data-testid="service-anatomy">
              <StructuralLayout config={layoutConfig} />
            </div>
          )}
          {isPageType && (
            <div className="mb-20 md:mb-28">
              <div className="tk-eyebrow text-neutral-500 mb-6">
                <span className="inline-block w-8 h-px bg-neutral-400 align-middle mr-3" />
                Esquemas por tópico · ampliá cada uno
              </div>
              <SchematicGallery />
            </div>
          )}
          {ARCHITECTURES[service.slug] && (
            <div className="mb-20 md:mb-28" data-testid="service-architecture">
              <ArchitectureSchematic data={ARCHITECTURES[service.slug]} />
            </div>
          )}

          <div className="tk-eyebrow text-neutral-500 mb-6">
            <span className="inline-block w-8 h-px bg-neutral-400 align-middle mr-3" />
            Cómo lo construimos, paso a paso
          </div>
          <FlowDiagram steps={service.structure} />
        </div>
      </section>

      {/* Beneficios */}
      <section className="bg-[#0A0A0A] text-white py-20 md:py-28">
        <div className="tk-container">
          <motion.div
            variants={staggerContainer(0.08)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="max-w-3xl mb-14"
          >
            <motion.span variants={fadeUp()} className="tk-eyebrow text-white/50">
              <span className="inline-block w-8 h-px bg-white/30 align-middle mr-3" />
              Por qué importa
            </motion.span>
            <motion.h2
              variants={fadeUp()}
              className="mt-6 font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.05] tracking-tight font-light"
            >
              Lo que te llevás.
            </motion.h2>
          </motion.div>

          <motion.div
            variants={staggerContainer(0.08)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10"
          >
            {service.benefits.map((b) => (
              <motion.div key={b.title} variants={fadeUp()} className="bg-[#0A0A0A] p-6 md:p-8">
                <h3 className="font-display text-lg md:text-xl font-medium tracking-tight">
                  {b.title}
                </h3>
                <p className="mt-3 font-body text-white/60 text-sm leading-relaxed">{b.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Qué incluye */}
      <section className="bg-[#F5F3EE] py-20 md:py-28">
        <div className="tk-container">
          <motion.div
            variants={staggerContainer(0.06)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
          >
            <motion.span variants={fadeUp()} className="tk-eyebrow text-neutral-500">
              <span className="inline-block w-8 h-px bg-neutral-400 align-middle mr-3" />
              Qué incluye
            </motion.span>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4">
              {service.includes.map((item) => (
                <motion.div
                  key={item}
                  variants={fadeUp()}
                  className="flex items-center gap-3 text-neutral-800"
                >
                  <Check size={16} strokeWidth={2} className="text-neutral-900 shrink-0" />
                  <span className="font-body text-sm md:text-base">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stack relevante */}
      {stackItems.length > 0 && (
        <section className="bg-[#0A0A0A] text-white py-20 md:py-28">
          <div className="tk-container">
            <motion.span
              variants={fadeUp()}
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
              className="tk-eyebrow text-white/50"
            >
              <span className="inline-block w-8 h-px bg-white/30 align-middle mr-3" />
              Stack para este servicio
            </motion.span>
            <motion.div
              variants={staggerContainer(0.06)}
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
              className="mt-8 flex flex-wrap gap-3"
            >
              {stackItems.map((s) => (
                <motion.span
                  key={s.id}
                  variants={fadeUp()}
                  className="flex items-center gap-2 border border-white/15 rounded-full px-4 py-2 text-sm text-white/80"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B73225]" />
                  {s.name}
                </motion.span>
              ))}
            </motion.div>
          </div>
        </section>
      )}

      {/* Portafolio */}
      {service.portfolio && (
        <section className="bg-[#F8F9FA] py-20 md:py-28">
          <div className="tk-container">
            <motion.div
              variants={staggerContainer(0.08)}
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
              className="max-w-3xl mb-14"
            >
              <motion.span variants={fadeUp()} className="tk-eyebrow text-neutral-500">
                <span className="inline-block w-8 h-px bg-neutral-400 align-middle mr-3" />
                Trabajos reales
              </motion.span>
              <motion.h2
                variants={fadeUp()}
                className="mt-6 font-display text-3xl sm:text-4xl lg:text-5xl leading-[1.05] tracking-tight text-neutral-900 font-light"
              >
                Proyectos que ya hicimos.
              </motion.h2>
            </motion.div>

            <motion.div
              variants={staggerContainer(0.08)}
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {service.portfolio.map((key) => {
                const p = PORTFOLIO_SITES[key];
                if (!p) return null;
                return (
                  <motion.a
                    key={key}
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    variants={fadeUp()}
                    whileHover={{ y: -6 }}
                    transition={{ type: "spring", stiffness: 300, damping: 24 }}
                    data-testid={`portfolio-${key}`}
                    className="group block bg-white border border-neutral-200"
                  >
                    <div className="tk-card-img aspect-[16/10] w-full bg-neutral-100 overflow-hidden">
                      <img
                        src={p.image}
                        alt={p.name}
                        className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-5 flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-base font-medium text-neutral-900">
                          {p.name}
                        </h3>
                        <p className="mt-1 text-xs text-neutral-500">{p.desc}</p>
                      </div>
                      <ExternalLink
                        size={16}
                        strokeWidth={1.5}
                        className="text-neutral-400 group-hover:text-neutral-900 transition-colors shrink-0 mt-1"
                      />
                    </div>
                  </motion.a>
                );
              })}
            </motion.div>
          </div>
        </section>
      )}

      {/* CTA final */}
      <section className="bg-black text-white py-20 md:py-28 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -left-40 -bottom-40 w-[500px] h-[500px] rounded-full border border-white/5"
        />
        <div className="tk-container relative text-center">
          <motion.h2
            variants={fadeUp()}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="font-display text-3xl sm:text-4xl lg:text-5xl leading-tight tracking-tight font-light max-w-2xl mx-auto"
          >
            ¿Hablamos de tu proyecto de{" "}
            <span className="italic font-extralight text-white/60">{service.title.toLowerCase()}</span>?
          </motion.h2>
          <motion.div
            variants={fadeUp(0.15)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="mt-10 flex justify-center"
          >
            <a
              href={waLink(service.ctaMessage)}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="service-final-cta"
              className="tk-btn-primary"
            >
              Solicitar Presupuesto
              <ArrowUpRight size={18} strokeWidth={1.6} />
            </a>
          </motion.div>
          <motion.div
            variants={fadeUp(0.25)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
            className="mt-8 flex flex-wrap items-center justify-center gap-2 text-sm text-white/40"
          >
            <span>Otros servicios:</span>
            {SERVICE_PAGES.filter((s) => s.slug !== service.slug)
              .slice(0, 4)
              .map((s) => (
                <Link
                  key={s.slug}
                  to={`/servicios/${s.slug}`}
                  className="tk-link text-white/60 hover:text-white"
                >
                  {s.title}
                </Link>
              ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
