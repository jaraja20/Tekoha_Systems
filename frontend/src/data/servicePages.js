// Full content for each dedicated service page (frontend/src/pages/ServicePage.jsx)
// and for the teaser cards on the home Services section.

const IMG = {
  web: "/topics/office-2.jpg",
  landing: "/topics/house-1.jpg",
  sistemas: "/topics/office-1.jpg",
  facturacion: "/topics/shop-2.jpg",
  mobile: "https://images.unsplash.com/photo-1581287053822-fd7bf4f4bfec?crop=entropy&cs=srgb&fm=jpg&w=1200&q=85",
  ai: "https://static.prod-images.emergentagent.com/jobs/be35fe7c-ff40-42c8-8254-54315586e7f2/images/3f098d9bf71f3ac0490781713a443791e8ec9e90ab24b483944bd864df294647.png",
  maintenance: "https://images.pexels.com/photos/1181316/pexels-photo-1181316.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=1200",
  support: "https://images.unsplash.com/photo-1553775282-20af80779df7?crop=entropy&cs=srgb&fm=jpg&w=1200&q=85",
};

export const PORTFOLIO_SITES = {
  loreley: { name: "Loreley Pastelería", desc: "Repostería artesanal · pedidos por WhatsApp", url: "https://landing-loreley-pasterleria.vercel.app/", image: "/portfolio/loreley.jpg" },
  pazStudio: { name: "Paz Studio", desc: "Estudio de video · captación de clientes", url: "https://landing-paz-studio.vercel.app/", image: "/portfolio/paz-studio.jpg" },
  nabishop: { name: "Nabishop", desc: "E-commerce de moda · pedidos por WhatsApp", url: "https://nabishop-landing.vercel.app/", image: "/portfolio/nabishop.jpg" },
  gabrielaHorvath: { name: "Dra. Gabriela Horvath", desc: "Sitio institucional · marca personal", url: "https://www.gabrielahorvath.com/", image: "/portfolio/gabriela-horvath.jpg" },
  horvathCare: { name: "Laboratorios Horvath", desc: "Sitio institucional · sector salud", url: "https://horvathcare.com/", image: "/portfolio/horvath-care.jpg" },
  electrogrupo: { name: "Electrogrupo", desc: "Sitio institucional · riego e infraestructura", url: "https://www.electrogrupo.com.py/", image: "/portfolio/electrogrupo.jpg" },
};

export const SERVICE_PAGES = [
  {
    slug: "paginas-web",
    num: "01",
    category: "Presencia digital",
    title: "Páginas Web",
    tagline: "Tu sitio, construido para durar.",
    heroDesc:
      "Sitios institucionales rápidos, accesibles y optimizados para SEO. Cada pixel cuenta tu historia, y cada línea de código está pensada para que el sitio siga funcionando bien dentro de tres años.",
    image: IMG.web,
    structure: [
      { title: "Arquitectura de contenido", desc: "Definimos qué dice cada página y en qué orden, para que el visitante entienda tu propuesta en segundos." },
      { title: "Diseño a medida", desc: "Sistema visual propio — tipografía, colores y componentes — nunca una plantilla genérica reciclada." },
      { title: "Desarrollo con React", desc: "Código componentizado y mantenible, preparado para crecer sin tener que reescribirlo todo en un año." },
      { title: "SEO técnico", desc: "Metadatos, velocidad de carga y estructura semántica correctas desde el primer día, no como un parche después." },
    ],
    benefits: [
      { title: "Performance real", desc: "Sitios livianos que cargan rápido incluso con conexiones móviles limitadas." },
      { title: "Se ve premium", desc: "Cada interfaz se trata como una pieza de marca, no como un formulario con estilos." },
      { title: "Escala con vos", desc: "Arquitectura pensada para agregar secciones o idiomas sin romper lo que ya funciona." },
    ],
    includes: ["Diseño responsivo", "Hosting y dominio configurados", "Formulario de contacto", "Certificado SSL", "Panel de analítica", "Capacitación de uso"],
    stackIds: ["react", "node", "docker"],
    ctaMessage: "Hola Tekoha Systems, quiero una página web para mi negocio.",
    portfolio: ["gabrielaHorvath", "horvathCare", "electrogrupo"],
  },
  {
    slug: "landing-pages",
    num: "02",
    category: "Conversión",
    title: "Landing Pages",
    tagline: "Una página, un objetivo, resultados medibles.",
    heroDesc:
      "Páginas de conversión pensadas para campañas: copy, diseño y analítica en un único entregable, listas en días — no en meses.",
    image: IMG.landing,
    structure: [
      { title: "Research y propuesta de valor", desc: "Analizamos a tu cliente ideal y destilamos por qué debería elegirte a vos y no a la competencia." },
      { title: "Copy orientado a la acción", desc: "Cada sección empuja hacia un único CTA: comprar, agendar o escribir por WhatsApp." },
      { title: "Diseño mobile-first", desc: "La mayor parte del tráfico en Paraguay entra desde el celular — diseñamos para ese contexto primero." },
      { title: "Integración de campañas", desc: "Píxel de Meta/Google Ads, WhatsApp Business API y analítica conectados desde el lanzamiento." },
    ],
    benefits: [
      { title: "Entrega en 7 días", desc: "De la idea a la página publicada en una semana, sin procesos eternos." },
      { title: "Pensada para vender", desc: "Cada elemento visual está ahí para acercar al visitante a la conversión, no para decorar." },
      { title: "Medible desde el día uno", desc: "Sabés exactamente cuántas visitas se convierten en consultas reales." },
    ],
    includes: ["Copywriting incluido", "Integración con WhatsApp", "Píxel de Meta/Google Ads", "A/B testing opcional", "Entrega en 7 días", "Hosting incluido"],
    stackIds: ["react", "whatsapp"],
    ctaMessage: "Hola Tekoha Systems, quiero una landing page para una campaña.",
    portfolio: ["loreley", "pazStudio", "nabishop"],
  },
  {
    slug: "sistemas-erp",
    num: "03",
    category: "Gestión interna",
    title: "Sistemas ERP",
    tagline: "Tu operación, ordenada en un solo sistema.",
    heroDesc:
      "ERPs a medida para stock, ventas, compras y reportes. Funcionan en tu red local, sin depender de que ande internet para poder trabajar.",
    image: IMG.sistemas,
    structure: [
      { title: "Inventario y stock", desc: "Control de existencias en tiempo real, alertas de stock mínimo y múltiples depósitos." },
      { title: "Ventas y compras", desc: "Carga de pedidos, órdenes de compra y seguimiento de proveedores en un mismo flujo." },
      { title: "Multiusuario y permisos", desc: "Cada empleado ve y edita solo lo que necesita — roles configurables por vos." },
      { title: "Reportes gerenciales", desc: "Tableros con las métricas que importan para decidir, no solo para archivar." },
    ],
    benefits: [
      { title: "Sin depender de internet", desc: "Corre en tu red local — un corte de conexión no frena la caja ni el depósito." },
      { title: "Adaptado a tu operación", desc: "No forzamos tu negocio a encajar en un software genérico." },
      { title: "Crece con tu equipo", desc: "Sumar usuarios o sucursales no implica volver a empezar." },
    ],
    includes: ["Multiusuario", "Backups automáticos", "Funciona sin internet", "Capacitación al equipo", "Soporte de implementación", "Exportación a Excel"],
    stackIds: ["postgres", "node", "docker"],
    ctaMessage: "Hola Tekoha Systems, quiero un sistema ERP para mi negocio.",
  },
  {
    slug: "facturacion",
    num: "04",
    category: "Cumplimiento fiscal",
    title: "Sistemas de Facturación",
    tagline: "Facturá en regla, sin dolores de cabeza.",
    heroDesc:
      "Sistemas de facturación electrónica adaptados a la normativa vigente del SET, integrados a tu punto de venta y a tu contabilidad.",
    image: IMG.facturacion,
    structure: [
      { title: "Timbrado y SET", desc: "Generación de comprobantes electrónicos conforme a los requisitos vigentes de la Dirección Nacional de Ingresos Tributarios." },
      { title: "Punto de venta (POS)", desc: "Cobro rápido en caja, con impresión o envío digital del comprobante al cliente." },
      { title: "Notas de crédito y débito", desc: "Ajustes y devoluciones sin romper la trazabilidad contable de tu negocio." },
      { title: "Conciliación contable", desc: "Exportación lista para tu contador, sin tener que cargar todo dos veces." },
    ],
    benefits: [
      { title: "Cumplimiento sin sustos", desc: "Comprobantes generados según la normativa vigente, actualizados cuando cambian las reglas." },
      { title: "Menos trabajo manual", desc: "Lo que antes se cargaba a mano en una planilla, ahora sale directo del sistema." },
      { title: "Trazabilidad total", desc: "Cada venta, nota de crédito y ajuste queda registrado y es auditable." },
    ],
    includes: ["Facturación electrónica", "Notas de crédito y débito", "Reportes para tu contador", "Multi-sucursal", "Backups automáticos", "Soporte ante auditorías"],
    stackIds: ["postgres", "docker"],
    ctaMessage: "Hola Tekoha Systems, quiero un sistema de facturación electrónica.",
  },
  {
    slug: "apps-moviles",
    num: "05",
    category: "Mobile",
    title: "Apps Móviles",
    tagline: "Una sola base de código, dos tiendas.",
    heroDesc:
      "Aplicaciones nativas y multiplataforma para iOS y Android, con la misma calidad que esperás de una app internacional.",
    image: IMG.mobile,
    structure: [
      { title: "Definición de producto", desc: "Mapeamos las pantallas y flujos clave antes de escribir código, para no construir de más." },
      { title: "Desarrollo React Native / Flutter", desc: "Una sola base de código para ambas plataformas, sin sacrificar rendimiento." },
      { title: "Notificaciones push", desc: "Reenganchá usuarios con mensajes segmentados y programados en el momento justo." },
      { title: "Publicación en stores", desc: "Manejamos el alta en App Store y Google Play, incluidas las revisiones y rechazos." },
    ],
    benefits: [
      { title: "Un solo equipo, dos plataformas", desc: "No pagás dos desarrollos separados para iOS y Android." },
      { title: "Backend incluido", desc: "La app no queda aislada — se conecta a un backend real que vos controlás." },
      { title: "Acompañamiento post-lanzamiento", desc: "Las stores cambian reglas seguido; nos encargamos de que tu app siga aprobada." },
    ],
    includes: ["React Native / Flutter", "Push notifications", "Publicación en stores", "Backend a medida", "Analítica de uso", "Actualizaciones post-lanzamiento"],
    stackIds: ["reactnative", "flutter", "fastapi"],
    ctaMessage: "Hola Tekoha Systems, quiero desarrollar una app móvil.",
  },
  {
    slug: "integracion-ia",
    num: "06",
    category: "Automatización",
    title: "Integración de IA",
    tagline: "IA que resuelve, no que decora.",
    heroDesc:
      "Asistentes, automatizaciones y chatbots a medida. Conectamos modelos de OpenAI, Claude y Gemini a tus flujos reales de trabajo.",
    image: IMG.ai,
    structure: [
      { title: "Relevamiento de procesos", desc: "Identificamos qué tareas repetitivas realmente vale la pena automatizar primero." },
      { title: "Chatbots con contexto (RAG)", desc: "El asistente responde con tus propios documentos y datos, no con respuestas genéricas." },
      { title: "Integración a WhatsApp y web", desc: "Tu cliente interactúa donde ya está, sin instalar nada nuevo." },
      { title: "Monitoreo y mejora continua", desc: "Medimos qué preguntas fallan y ajustamos el sistema con el tiempo." },
    ],
    benefits: [
      { title: "Atención sin límite de horario", desc: "El chatbot responde consultas frecuentes incluso fuera de horario comercial." },
      { title: "Basado en tus datos", desc: "Nada de respuestas inventadas — el asistente conoce tu catálogo, precios y políticas." },
      { title: "Se integra a lo que ya usás", desc: "WhatsApp, tu web o tus sistemas internos, sin migrar nada." },
    ],
    includes: ["Chatbots por WhatsApp", "RAG con tus documentos", "Automatización de procesos", "Panel de métricas", "Integración con tus sistemas", "Soporte y ajuste continuo"],
    stackIds: ["openai", "claude", "gemini", "whatsapp"],
    ctaMessage: "Hola Tekoha Systems, quiero integrar IA en mi negocio.",
  },
  {
    slug: "ciberseguridad",
    num: "07",
    category: "Seguridad",
    title: "Ciberseguridad",
    tagline: "Antes de que te encuentren la falla, la encontramos nosotros.",
    heroDesc:
      "Auditorías, hardening y monitoreo para que tu sistema, tu web o tu app no terminen siendo la puerta de entrada de un ataque.",
    image: IMG.web,
    structure: [
      { title: "Auditoría de vulnerabilidades", desc: "Revisamos tu infraestructura, apps y configuraciones en busca de puntos débiles reales, no un checklist genérico." },
      { title: "Hardening de sistemas", desc: "Cerramos accesos innecesarios, actualizamos dependencias y aplicamos buenas prácticas de configuración." },
      { title: "Monitoreo continuo", desc: "Alertas ante actividad sospechosa, antes de que se convierta en un incidente real." },
      { title: "Plan de respuesta a incidentes", desc: "Si algo pasa, ya sabemos qué hacer — protocolos documentados y probados de antemano." },
    ],
    benefits: [
      { title: "Menos superficie de ataque", desc: "Reducimos los puntos por donde alguien podría entrar sin que lo notes." },
      { title: "Tranquilidad operativa", desc: "Monitoreo activo en vez de enterarte del problema cuando ya es tarde." },
      { title: "Cumplimiento y confianza", desc: "Mostrale a tus clientes y socios que te tomás en serio la seguridad de sus datos." },
    ],
    includes: ["Auditoría de vulnerabilidades", "Hardening de servidores", "Monitoreo 24/7", "Copias de seguridad cifradas", "Capacitación al equipo", "Informe ejecutivo"],
    stackIds: ["docker", "postgres"],
    ctaMessage: "Hola Tekoha Systems, quiero una auditoría de ciberseguridad.",
  },
  {
    slug: "plataformas-saas",
    num: "08",
    category: "Producto digital",
    title: "Plataformas SaaS",
    tagline: "Tu software como producto, listo para vender.",
    heroDesc:
      "Desarrollamos plataformas en la nube que vendés por suscripción: multiusuario, con planes, pagos y panel de administración. Vos ponés la idea; nosotros el producto completo.",
    image: "/topics/startup-1.jpg",
    structure: [
      { title: "Diseño del producto", desc: "Definimos usuarios, planes y el flujo principal antes de construir una sola pantalla." },
      { title: "Plataforma multiusuario", desc: "Cuentas, roles y datos separados por cliente (multi-tenant), listos para escalar." },
      { title: "Pagos y suscripciones", desc: "Planes, prueba gratis, cobro recurrente y facturación automática." },
      { title: "Lanzamiento y crecimiento", desc: "Landing de producto, métricas de uso y mejoras continuas tras el lanzamiento." },
    ],
    benefits: [
      { title: "Ingresos recurrentes", desc: "Un producto que se cobra todos los meses, no un proyecto que termina." },
      { title: "Escala sin rehacer", desc: "Arquitectura pensada para pasar de 10 a 10.000 usuarios sin reescribir." },
      { title: "Todo el producto, un equipo", desc: "App, panel de administración, pagos y landing: sin coordinar proveedores." },
    ],
    includes: ["Multi-tenant (datos por cliente)", "Planes y suscripciones", "Pasarela de pagos", "Panel de administración", "API e integraciones", "Landing de producto"],
    stackIds: ["react", "fastapi", "postgres", "docker"],
    ctaMessage: "Hola Tekoha Systems, quiero desarrollar una plataforma SaaS.",
  },
];

export const getServicePage = (slug) => SERVICE_PAGES.find((s) => s.slug === slug);
