import { KIND_DIFFERENTIALS, LANDING_TOPICS, SAAS_TOPIC, SECTIONS_BY_KIND, WEB_TOPICS, sectionsForTopic } from "./landingTopics";
import { APP_LAYOUTS, APP_SECTIONS_BY_KIND } from "./appLayouts";

const CTA_CONTEXT = {
  "sistemas-erp": "mi sistema ERP",
  facturacion: "mi sistema de facturación",
  "apps-moviles": "mi app móvil",
  "integracion-ia": "mi asistente con IA",
  ciberseguridad: "la seguridad de mi sistema",
  "plataformas-saas": "mi plataforma SaaS",
};

// Builds the StructuralLayout config for any service slug.
export function getLayoutConfig(slug) {
  if (slug === "landing-pages") {
    return {
      titleTop: "LANDING PAGE",
      titleSub: "STRUCTURAL LAYOUT",
      intro: "Una sola página con un único objetivo. Cada bloque existe para llevar al visitante al CTA.",
      differentials: KIND_DIFFERENTIALS.landing,
      topics: LANDING_TOPICS,
      sectionsByKind: SECTIONS_BY_KIND,
      sectionsFor: sectionsForTopic,
      ctaContext: "mi landing page",
      hint: "Cambiá de rubro arriba para ver la misma estructura aplicada a otro negocio.",
    };
  }
  if (slug === "paginas-web") {
    return {
      titleTop: "PÁGINA WEB",
      titleSub: "SITE STRUCTURE",
      intro: "Un sitio de varias páginas conectadas: cada sección de la portada abre una página propia, y todas se enlazan desde el mapa del sitio. Según el rubro se suman bloques: catálogo de productos, recorridos virtuales 360°.",
      differentials: KIND_DIFFERENTIALS.web,
      topics: WEB_TOPICS,
      sectionsByKind: SECTIONS_BY_KIND,
      sectionsFor: sectionsForTopic,
      ctaContext: "mi página web",
      hint: "Cambiá de rubro arriba: Tienda online suma el catálogo de productos y Bienes raíces suma el recorrido virtual 360°.",
    };
  }
  if (slug === "plataformas-saas") {
    return {
      titleTop: "PLATAFORMA SAAS",
      titleSub: "PRODUCT LAYOUT",
      intro: "Un producto de software que se vende por suscripción: así se presenta al mercado (landing de producto) y todo lo que tiene que existir detrás: planes, pagos, integraciones, seguridad.",
      differentials: ["Multiusuario (multi-tenant)", "Planes y prueba gratis", "Pagos recurrentes", "Landing de producto incluida"],
      topics: [SAAS_TOPIC],
      sectionsByKind: { ...APP_SECTIONS_BY_KIND, saas: SECTIONS_BY_KIND.saas },
      ctaContext: "mi plataforma SaaS",
      hint: "",
    };
  }
  const app = APP_LAYOUTS[slug];
  if (!app) return null;
  return {
    ...app,
    sectionsByKind: APP_SECTIONS_BY_KIND,
    ctaContext: CTA_CONTEXT[slug] || "mi proyecto",
    hint: app.topics.length > 1 ? "Cambiá de rubro arriba para ver la misma interfaz con datos de otro negocio." : "",
  };
}
