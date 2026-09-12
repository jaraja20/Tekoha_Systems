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
  logoOnDark: "/logo/logo-dark.png",
  logoOnLight: "/logo/logo-light.png",
  heroBg: "https://static.prod-images.emergentagent.com/jobs/be35fe7c-ff40-42c8-8254-54315586e7f2/images/6cba0cc4a4693738b7cd4915d92d2884c5d43647fca170b84ec1c5f9e0a83e7d.png",
};

export const waLink = (msg = "Hola Tekoha Systems, me gustaría solicitar un presupuesto.") =>
  `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(msg)}`;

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
    title: "Mantenimiento de lo que entregamos",
    desc: "Actualizaciones de seguridad, backups verificados y mejoras continuas de cada sistema o producto que construimos. No te dejamos con algo que se degrada.",
  },
  {
    num: "06",
    title: "Soporte 24/7 para vos",
    desc: "Si algo falla, hablás por WhatsApp con una persona que puede resolverlo: primer contacto en menos de 15 minutos, incidentes críticos primero.",
  },
];

export const PROCESS = [
  { num: "01", title: "Descubrimiento", desc: "Entendemos tu negocio, usuarios y objetivos antes de tocar una línea de código." },
  { num: "02", title: "Diseño", desc: "Wireframes, sistema visual y prototipos navegables que validás antes de construir." },
  { num: "03", title: "Construcción", desc: "Desarrollo iterativo con entregas semanales. Vos ves el avance en vivo." },
  { num: "04", title: "Lanzamiento", desc: "Despliegue en producción, capacitación a tu equipo y handover documentado." },
  { num: "05", title: "Evolución", desc: "Mantenimiento, métricas y mejoras continuas. Tu producto nunca se queda quieto." },
];

export const STACK = [
  { id: "react", name: "React", category: "Frontend" },
  { id: "reactnative", name: "React Native", category: "Mobile" },
  { id: "flutter", name: "Flutter", category: "Mobile" },
  { id: "fastapi", name: "FastAPI", category: "Backend" },
  { id: "node", name: "Node.js", category: "Backend" },
  { id: "postgres", name: "PostgreSQL", category: "Datos" },
  { id: "mongo", name: "MongoDB", category: "Datos" },
  { id: "docker", name: "Docker", category: "Infra" },
  { id: "openai", name: "OpenAI", category: "IA" },
  { id: "claude", name: "Claude", category: "IA" },
  { id: "gemini", name: "Gemini", category: "IA" },
  { id: "whatsapp", name: "WhatsApp API", category: "Integración" },
];
