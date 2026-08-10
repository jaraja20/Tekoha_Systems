// Brand-wide constants for Tekoha Systems
export const BRAND = {
  name: "Tekoha Systems",
  tagline: "Software paraguayo, ingeniería sin atajos.",
  whatsappNumber: "595986616939", // international format without +
  whatsappDisplay: "0986 616 939",
  instagram: "https://www.instagram.com/tekoha_systems/",
  instagramHandle: "@tekoha_systems",
  email: "tekohasystems@gmail.com",
  location: "Ciudad del Este · Paraguay",
  // logoOnDark = white logo over black bg (use on dark sections)
  // logoOnLight = black logo over white bg (use on light sections)
  logoOnDark: "https://customer-assets.emergentagent.com/job_be35fe7c-ff40-42c8-8254-54315586e7f2/artifacts/01hcehzo_2.png",
  logoOnLight: "https://customer-assets.emergentagent.com/job_be35fe7c-ff40-42c8-8254-54315586e7f2/artifacts/rvz78hgv_1.png",
  heroBg: "https://static.prod-images.emergentagent.com/jobs/be35fe7c-ff40-42c8-8254-54315586e7f2/images/6cba0cc4a4693738b7cd4915d92d2884c5d43647fca170b84ec1c5f9e0a83e7d.png",
};

export const waLink = (msg = "Hola Tekoha Systems, me gustaría solicitar un presupuesto.") =>
  `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(msg)}`;

export const SERVICES = [
  {
    id: "web",
    num: "01",
    title: "Páginas Web",
    desc: "Sitios institucionales rápidos, accesibles y optimizados para SEO. Cada pixel cuenta tu historia.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?crop=entropy&cs=srgb&fm=jpg&w=1200&q=85",
    bullets: ["Diseño responsivo", "Performance 95+", "SEO técnico"],
  },
  {
    id: "landing",
    num: "02",
    title: "Landing Pages",
    desc: "Páginas de conversión pensadas para campañas. Copy, diseño y analítica en un único entregable.",
    image: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?crop=entropy&cs=srgb&fm=jpg&w=1200&q=85",
    bullets: ["A/B testing", "Integración con Meta/Google Ads", "Entrega en 7 días"],
  },
  {
    id: "sistemas",
    num: "03",
    title: "Sistemas Locales",
    desc: "ERPs, facturación, stock y POS para tu negocio. Funcionan en tu red local, sin depender de internet.",
    image: "https://static.prod-images.emergentagent.com/jobs/be35fe7c-ff40-42c8-8254-54315586e7f2/images/300028623f07d18743fe7227451499c5828cf748fdabbcd6c82890cca10e5a31.png",
    bullets: ["Adaptados al SET", "Multiusuario", "Backups automáticos"],
  },
  {
    id: "mobile",
    num: "04",
    title: "Apps Móviles",
    desc: "Aplicaciones nativas y multiplataforma para iOS y Android. Una sola base de código, dos tiendas.",
    image: "https://images.unsplash.com/photo-1581287053822-fd7bf4f4bfec?crop=entropy&cs=srgb&fm=jpg&w=1200&q=85",
    bullets: ["React Native / Flutter", "Push notifications", "Publicación en stores"],
  },
  {
    id: "ai",
    num: "05",
    title: "Integración de IA",
    desc: "Asistentes, automatizaciones y chatbots a medida. Conectamos modelos de OpenAI, Claude y Gemini a tus flujos.",
    image: "https://static.prod-images.emergentagent.com/jobs/be35fe7c-ff40-42c8-8254-54315586e7f2/images/3f098d9bf71f3ac0490781713a443791e8ec9e90ab24b483944bd864df294647.png",
    bullets: ["Chatbots WhatsApp", "RAG con tus documentos", "Automatización de procesos"],
  },
  {
    id: "mantenimiento",
    num: "06",
    title: "Mantenimiento",
    desc: "Mejoras continuas, actualizaciones de seguridad y monitoreo proactivo de tu plataforma.",
    image: "https://images.pexels.com/photos/1181316/pexels-photo-1181316.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=900&w=1200",
    bullets: ["SLA mensual", "Reportes claros", "Mejora continua"],
  },
  {
    id: "soporte",
    num: "07",
    title: "Soporte 24/7",
    desc: "Equipo disponible cuando tu negocio lo necesite. Resolvemos incidentes en minutos, no en días.",
    image: "https://images.unsplash.com/photo-1553775282-20af80779df7?crop=entropy&cs=srgb&fm=jpg&w=1200&q=85",
    bullets: ["WhatsApp directo", "Monitoreo automático", "Respuesta < 15 min"],
  },
];

export const BENEFITS = [
  {
    num: "01",
    title: "Marca paraguaya",
    desc: "Equipo local, comunicación clara en español/guaraní, facturación nacional. Conocemos tu mercado porque vivimos en él.",
  },
  {
    num: "02",
    title: "Código limpio, sin atajos",
    desc: "Arquitecturas sólidas, pruebas automatizadas y documentación viva. Tu producto crece sin colapsar.",
  },
  {
    num: "03",
    title: "Entregas predecibles",
    desc: "Sprints cortos con demos semanales. Sin sorpresas en plazos ni en presupuesto.",
  },
  {
    num: "04",
    title: "Diseño pulido",
    desc: "Cada interfaz se trata como una pieza de marca. Tu producto se ve y se siente premium.",
  },
  {
    num: "05",
    title: "Tecnología moderna",
    desc: "Stack actualizado: React, FastAPI, Mongo, Postgres, IA generativa. Adoptamos lo que te hace ganar tiempo.",
  },
  {
    num: "06",
    title: "Acompañamiento real",
    desc: "Después del lanzamiento seguimos ahí. Mantenimiento, soporte y mejoras forman parte del trato.",
  },
];

export const PROCESS = [
  { num: "01", title: "Descubrimiento", desc: "Entendemos tu negocio, usuarios y objetivos antes de tocar una línea de código." },
  { num: "02", title: "Diseño", desc: "Wireframes, sistema visual y prototipos navegables que validás antes de construir." },
  { num: "03", title: "Construcción", desc: "Desarrollo iterativo con entregas semanales. Vos ves el avance en vivo." },
  { num: "04", title: "Lanzamiento", desc: "Despliegue en producción, capacitación a tu equipo y handover documentado." },
  { num: "05", title: "Evolución", desc: "Mantenimiento, métricas y mejoras continuas. Tu producto nunca se queda quieto." },
];
