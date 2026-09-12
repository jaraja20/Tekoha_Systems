// Architecture schematics ("cómo está armado por dentro") for the systems
// services — boxes grouped in stages, connected by animated flows.

export const ARCHITECTURES = {
  "paginas-web": {
    title: "Web platform architecture overview",
    subtitle: "Lo que hay detrás de tu sitio: contenido, rendimiento, seguridad y conversión trabajando juntos.",
    groups: [
      { label: "Contenido", nodes: [
        { id: "cms", icon: "Layers", label: "Núcleo del sitio", sub: "React + contenido editable" },
        { id: "seo", icon: "Search", label: "SEO técnico", sub: "Metadatos y estructura" },
      ]},
      { label: "Infraestructura", nodes: [
        { id: "hosting", icon: "Server", label: "Hosting + CDN", sub: "Carga rápida en todo el país" },
        { id: "ssl", icon: "Lock", label: "SSL / dominio", sub: "Seguro y verificado" },
      ]},
      { label: "Conversión", nodes: [
        { id: "form", icon: "MessageCircle", label: "Formulario → WhatsApp", sub: "Sin intermediarios" },
        { id: "analytics", icon: "LineChart", label: "Analítica", sub: "Qué funciona y qué no" },
      ]},
    ],
    links: [["cms", "hosting"], ["seo", "hosting"], ["hosting", "ssl"], ["hosting", "form"], ["hosting", "analytics"]],
  },
  "landing-pages": {
    title: "Landing + campaña, conectadas",
    subtitle: "Del anuncio al WhatsApp, midiendo cada paso.",
    groups: [
      { label: "Tráfico", nodes: [
        { id: "meta", icon: "Megaphone", label: "Meta Ads", sub: "Instagram / Facebook" },
        { id: "google", icon: "Search", label: "Google Ads", sub: "Búsquedas con intención" },
      ]},
      { label: "Landing", nodes: [
        { id: "landing", icon: "Rocket", label: "Landing page", sub: "Un objetivo, un CTA" },
        { id: "pixel", icon: "Target", label: "Píxel + eventos", sub: "Conversiones medidas" },
      ]},
      { label: "Conversión", nodes: [
        { id: "wa", icon: "MessageCircle", label: "WhatsApp", sub: "Mensaje pre-armado" },
        { id: "crm", icon: "Users", label: "Seguimiento", sub: "Leads ordenados" },
      ]},
    ],
    links: [["meta", "landing"], ["google", "landing"], ["landing", "pixel"], ["landing", "wa"], ["wa", "crm"], ["pixel", "crm"]],
  },
  "sistemas-erp": {
    title: "Arquitectura del ERP",
    subtitle: "Todo pasa por un núcleo único que corre en tu red local.",
    groups: [
      { label: "Operación diaria", nodes: [
        { id: "ventas", icon: "ShoppingCart", label: "Ventas", sub: "Pedidos y presupuestos" },
        { id: "compras", icon: "Truck", label: "Compras", sub: "Órdenes y proveedores" },
        { id: "stock", icon: "Boxes", label: "Inventario", sub: "Multi-depósito" },
      ]},
      { label: "Núcleo", nodes: [
        { id: "motor", icon: "Cpu", label: "Motor ERP", sub: "Reglas de negocio" },
        { id: "db", icon: "Database", label: "PostgreSQL", sub: "Base de datos local" },
        { id: "roles", icon: "ShieldCheck", label: "Roles y permisos", sub: "Multiusuario" },
      ]},
      { label: "Salida", nodes: [
        { id: "reportes", icon: "BarChart3", label: "Reportes gerenciales", sub: "Tableros" },
        { id: "excel", icon: "FileSpreadsheet", label: "Exportación", sub: "Excel / contador" },
        { id: "backup", icon: "HardDrive", label: "Backups", sub: "Automáticos" },
      ]},
    ],
    links: [
      ["ventas", "motor"], ["compras", "motor"], ["stock", "motor"],
      ["roles", "motor"], ["motor", "db"],
      ["motor", "reportes"], ["db", "excel"], ["db", "backup"],
    ],
  },
  facturacion: {
    title: "Flujo de facturación electrónica",
    subtitle: "De la caja al comprobante válido ante el SET, sin cargar nada dos veces.",
    groups: [
      { label: "Caja", nodes: [
        { id: "pos", icon: "Monitor", label: "Punto de venta", sub: "Cobro rápido" },
        { id: "cliente", icon: "User", label: "Cliente", sub: "RUC / CI" },
      ]},
      { label: "Motor", nodes: [
        { id: "motor", icon: "Cpu", label: "Motor de facturación", sub: "Numeración y timbrado" },
        { id: "set", icon: "Landmark", label: "SET", sub: "Validación oficial" },
        { id: "notas", icon: "FileMinus", label: "Notas de crédito / débito", sub: "Ajustes" },
      ]},
      { label: "Contabilidad", nodes: [
        { id: "comprobante", icon: "FileCheck", label: "Comprobante electrónico", sub: "PDF / envío digital" },
        { id: "contador", icon: "FileSpreadsheet", label: "Exportación al contador", sub: "Conciliación" },
        { id: "auditoria", icon: "ShieldCheck", label: "Trazabilidad", sub: "Auditable" },
      ]},
    ],
    links: [
      ["pos", "motor"], ["cliente", "motor"], ["motor", "set"], ["notas", "motor"],
      ["set", "comprobante"], ["motor", "contador"], ["motor", "auditoria"],
    ],
  },
  "apps-moviles": {
    title: "Arquitectura de la app",
    subtitle: "Una sola base de código, un backend real y dos tiendas.",
    groups: [
      { label: "App", nodes: [
        { id: "ios", icon: "Smartphone", label: "iOS", sub: "React Native / Flutter" },
        { id: "android", icon: "Smartphone", label: "Android", sub: "Misma base de código" },
        { id: "push", icon: "Bell", label: "Push notifications", sub: "Segmentadas" },
      ]},
      { label: "Backend", nodes: [
        { id: "api", icon: "Server", label: "API", sub: "FastAPI / Node" },
        { id: "auth", icon: "Lock", label: "Autenticación", sub: "Sesiones seguras" },
        { id: "db", icon: "Database", label: "Base de datos", sub: "Postgres / Mongo" },
      ]},
      { label: "Distribución", nodes: [
        { id: "store", icon: "Store", label: "App Store / Google Play", sub: "Publicación y revisiones" },
        { id: "analytics", icon: "LineChart", label: "Analítica de uso", sub: "Qué hacen tus usuarios" },
      ]},
    ],
    links: [
      ["ios", "api"], ["android", "api"], ["api", "auth"], ["api", "db"],
      ["push", "api"], ["api", "store"], ["api", "analytics"],
    ],
  },
  "integracion-ia": {
    title: "Cómo se conecta la IA a tu negocio",
    subtitle: "El asistente responde con tus datos, en el canal donde ya está tu cliente.",
    groups: [
      { label: "Canales", nodes: [
        { id: "wa", icon: "MessageCircle", label: "WhatsApp", sub: "Business API" },
        { id: "web", icon: "Globe", label: "Web / App", sub: "Chat embebido" },
        { id: "interno", icon: "Server", label: "Sistemas internos", sub: "ERP, CRM" },
      ]},
      { label: "Orquestación", nodes: [
        { id: "orq", icon: "Workflow", label: "Orquestador", sub: "Flujos y reglas" },
        { id: "rag", icon: "FileText", label: "RAG · tus documentos", sub: "Catálogo, precios, políticas" },
        { id: "mem", icon: "Database", label: "Memoria", sub: "Contexto por cliente" },
      ]},
      { label: "Modelos", nodes: [
        { id: "openai", icon: "Sparkles", label: "OpenAI", sub: "GPT" },
        { id: "claude", icon: "Brain", label: "Claude", sub: "Anthropic" },
        { id: "gemini", icon: "Bot", label: "Gemini", sub: "Google" },
      ]},
      { label: "Salida", nodes: [
        { id: "resp", icon: "MessageCircle", label: "Respuesta", sub: "Al cliente" },
        { id: "metricas", icon: "BarChart3", label: "Métricas", sub: "Qué falla, qué mejorar" },
      ]},
    ],
    links: [
      ["wa", "orq"], ["web", "orq"], ["interno", "orq"],
      ["orq", "rag"], ["orq", "mem"],
      ["rag", "openai"], ["rag", "claude"], ["rag", "gemini"],
      ["openai", "resp"], ["claude", "resp"], ["gemini", "resp"], ["resp", "metricas"],
    ],
  },
  ciberseguridad: {
    title: "Ciclo de protección",
    subtitle: "Detectar, proteger, vigilar y responder — antes de que sea un incidente.",
    groups: [
      { label: "Detectar", nodes: [
        { id: "audit", icon: "Search", label: "Auditoría", sub: "Infra, apps, configs" },
        { id: "scan", icon: "Bug", label: "Escaneo de vulnerabilidades", sub: "Dependencias y servicios" },
      ]},
      { label: "Proteger", nodes: [
        { id: "hard", icon: "ShieldCheck", label: "Hardening", sub: "Cerrar accesos" },
        { id: "cifrado", icon: "Lock", label: "Cifrado y backups", sub: "Datos a salvo" },
      ]},
      { label: "Vigilar", nodes: [
        { id: "mon", icon: "Activity", label: "Monitoreo 24/7", sub: "Actividad sospechosa" },
        { id: "alert", icon: "Bell", label: "Alertas", sub: "En minutos" },
      ]},
      { label: "Responder", nodes: [
        { id: "plan", icon: "AlertTriangle", label: "Plan de incidentes", sub: "Protocolos probados" },
        { id: "report", icon: "FileText", label: "Informe ejecutivo", sub: "Sin jerga" },
      ]},
    ],
    links: [
      ["audit", "hard"], ["scan", "hard"], ["scan", "cifrado"],
      ["hard", "mon"], ["cifrado", "mon"], ["mon", "alert"],
      ["alert", "plan"], ["plan", "report"],
    ],
  },
  "plataformas-saas": {
    title: "Arquitectura de la plataforma SaaS",
    subtitle: "Muchos clientes, una sola plataforma: cada uno ve solo sus datos, y el negocio cobra solo.",
    groups: [
      { label: "Mercado", nodes: [
        { id: "landing", icon: "Rocket", label: "Landing de producto", sub: "Prueba gratis" },
        { id: "usuarios", icon: "Users", label: "Clientes", sub: "Cada uno con su cuenta" },
      ]},
      { label: "Plataforma", nodes: [
        { id: "app", icon: "Monitor", label: "App web", sub: "React" },
        { id: "api", icon: "Server", label: "API", sub: "FastAPI / Node" },
        { id: "tenant", icon: "Database", label: "Datos por cliente", sub: "Multi-tenant · Postgres" },
      ]},
      { label: "Negocio", nodes: [
        { id: "billing", icon: "CreditCard", label: "Suscripciones y pagos", sub: "Cobro recurrente" },
        { id: "admin", icon: "Layers", label: "Panel de administración", sub: "Planes, usuarios, soporte" },
        { id: "metrics", icon: "LineChart", label: "Métricas de uso", sub: "Qué usan, qué no" },
      ]},
    ],
    links: [["landing", "usuarios"], ["usuarios", "app"], ["app", "api"], ["api", "tenant"], ["api", "billing"], ["api", "admin"], ["api", "metrics"]],
  },
  mantenimiento: {
    title: "Ciclo de mantenimiento",
    subtitle: "Un circuito continuo: se monitorea, se detecta, se actualiza, se reporta — y vuelve a empezar.",
    groups: [
      { label: "", nodes: [{ id: "mon", icon: "Activity", label: "Monitoreo proactivo", sub: "Caídas y errores" }] },
      { label: "", nodes: [{ id: "det", icon: "Bug", label: "Detección", sub: "Antes que el usuario" }] },
      { label: "", nodes: [{ id: "upd", icon: "RefreshCw", label: "Actualización", sub: "Seguridad y mejoras" }] },
      { label: "", nodes: [{ id: "rep", icon: "FileText", label: "Reporte mensual", sub: "Qué se hizo y por qué" }] },
    ],
    links: [["mon", "det"], ["det", "upd"], ["upd", "rep"], ["rep", "mon", "below"]],
  },
  soporte: {
    title: "Flujo de un incidente",
    subtitle: "Del mensaje a la solución documentada, en minutos.",
    groups: [
      { label: "", nodes: [{ id: "wa", icon: "MessageCircle", label: "Reporte por WhatsApp", sub: "Hablás con una persona" }] },
      { label: "", nodes: [{ id: "tri", icon: "Gauge", label: "Clasificación por urgencia", sub: "Crítico primero" }] },
      { label: "", nodes: [{ id: "esp", icon: "UserCheck", label: "Especialista asignado", sub: "Sin call center" }] },
      { label: "", nodes: [{ id: "fix", icon: "Wrench", label: "Solución", sub: "< 15 min primer contacto" }] },
      { label: "", nodes: [{ id: "log", icon: "ClipboardList", label: "Registro", sub: "Causa y solución" }] },
    ],
    links: [["wa", "tri"], ["tri", "esp"], ["esp", "fix"], ["fix", "log"]],
  },
};
