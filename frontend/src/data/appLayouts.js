// Annotated interface layouts for the systems services. Each slug has one or
// more variants (by rubro) and a `kind` that picks the mockup:
//   app   → desktop application window (sidebar, KPIs, table, detail panel)
//   phone → mobile app inside a phone frame
//   chat  → WhatsApp-style assistant conversation with knowledge panel

export const APP_SECTIONS_BY_KIND = {
  app: [
    { id: "sidebar", num: "1", title: "Módulos", sub: "Navegación del sistema",
      what: "Los módulos del sistema. Cada usuario ve solo los que le corresponden según su rol.",
      addons: ["Módulos a medida (producción, RR.HH., CRM)", "Favoritos por usuario", "Accesos por sucursal", "Modo compacto"] },
    { id: "topbar", num: "2", title: "Barra superior", sub: "Búsqueda, alertas y usuario",
      what: "Búsqueda global, alertas y el usuario activo. Desde acá se salta a cualquier registro en segundos.",
      addons: ["Búsqueda por código de barras", "Alertas por WhatsApp", "Cambio rápido de sucursal", "Atajos de teclado"] },
    { id: "kpis", num: "3", title: "Indicadores", sub: "Lo importante, de un vistazo",
      what: "Los 3–4 números que importan hoy, calculados en vivo con los datos reales del sistema.",
      addons: ["Indicadores por sucursal", "Metas y semáforos", "Comparativa con el mes anterior", "Gráficos de tendencia"] },
    { id: "table", num: "4", title: "Listado principal", sub: "Datos operativos del día",
      what: "El corazón operativo: listados filtrables, ordenables y exportables de lo que pasa en el negocio.",
      addons: ["Filtros guardados", "Edición en línea", "Exportar a Excel / PDF", "Impresión de etiquetas"] },
    { id: "panel", num: "5", title: "Detalle y carga", sub: "Formularios, gráficos, acciones",
      what: "Formularios de carga y el detalle del registro seleccionado, sin salir de la pantalla.",
      addons: ["Adjuntar documentos", "Historial de cambios", "Firma digital", "Validaciones automáticas"] },
    { id: "actions", num: "6", title: "Estado del sistema", sub: "Sincronización, backups, red local",
      what: "Estado del sistema (conexión local, sincronización, último backup) y las acciones principales siempre a mano.",
      addons: ["Backup en la nube", "Sincronización entre sucursales", "Impresora fiscal", "Auditoría de acciones"] },
  ],
  phone: [
    { id: "header", num: "1", title: "Cabecera de la app", sub: "Marca, navegación y estado",
      what: "Cabecera con saludo personalizado, navegación y acceso a notificaciones.",
      addons: ["Buscador", "Cambio de sucursal / ciudad", "Modo oscuro", "Avatar de usuario"] },
    { id: "hero", num: "2", title: "Destacado", sub: "Imagen + acción principal",
      what: "El destacado del momento con imagen y una acción clara: el pedido, el turno, la promo.",
      addons: ["Carrusel de promociones", "Cuenta regresiva", "Video corto", "Banner personalizado por usuario"] },
    { id: "list", num: "3", title: "Listado / catálogo", sub: "Contenido principal",
      what: "El contenido principal de la app: productos, turnos, cupones o pedidos.",
      addons: ["Filtros y categorías", "Favoritos", "Carrito / reserva", "Scroll infinito"] },
    { id: "tabbar", num: "4", title: "Barra de pestañas", sub: "Navegación persistente",
      what: "Navegación persistente de 3 a 5 pestañas: siempre se sabe dónde se está.",
      addons: ["Botón central destacado", "Badges de notificación", "Pestaña de perfil / puntos", "Acceso rápido a WhatsApp"] },
    { id: "push", num: "5", title: "Notificación push", sub: "Reenganche del usuario",
      what: "Notificaciones que traen al usuario de vuelta: estado del pedido, recordatorios, ofertas.",
      addons: ["Segmentación por comportamiento", "Notificaciones programadas", "Deep links a una pantalla", "Geolocalización"] },
  ],
  chat: [
    { id: "channel", num: "1", title: "Canal", sub: "WhatsApp, web o app",
      what: "Dónde vive el asistente: WhatsApp Business, un chat en tu web o dentro de tu app.",
      addons: ["Instagram / Messenger", "Múltiples números", "Horarios de atención", "Mensaje de bienvenida"] },
    { id: "conversation", num: "2", title: "Conversación", sub: "Respuestas con contexto real",
      what: "Respuestas con contexto real (catálogo, precios, disponibilidad) y con el tono de tu marca.",
      addons: ["Envío de imágenes y PDFs", "Botones de respuesta rápida", "Links de pago", "Audio a texto"] },
    { id: "knowledge", num: "3", title: "Base de conocimiento (RAG)", sub: "Tus documentos y datos",
      what: "Los documentos y sistemas de donde saca las respuestas (RAG): nada inventado, todo verificable.",
      addons: ["Conexión al ERP / stock en vivo", "Actualización automática de documentos", "Múltiples idiomas", "Base de preguntas frecuentes"] },
    { id: "handoff", num: "4", title: "Derivación a humano", sub: "Cuando hace falta una persona",
      what: "Reglas para pasar a una persona: reclamos, ventas grandes, temas sensibles. Con el historial completo.",
      addons: ["Asignación por equipo", "Horario de humanos", "Resumen automático del caso", "Alertas al encargado"] },
    { id: "metrics", num: "5", title: "Métricas", sub: "Qué se resolvió y qué falla",
      what: "Qué se resolvió, qué falló y cuánto tardó: para mejorar el asistente mes a mes.",
      addons: ["Panel de conversaciones", "Preguntas sin respuesta", "Satisfacción del cliente", "Ventas atribuidas"] },
  ],
};

const ERP_MODULES = [
  { icon: "LineChart", label: "Inicio" },
  { icon: "ShoppingCart", label: "Ventas" },
  { icon: "Truck", label: "Compras" },
  { icon: "Boxes", label: "Inventario" },
  { icon: "Users", label: "Clientes" },
  { icon: "BarChart3", label: "Reportes" },
  { icon: "ShieldCheck", label: "Usuarios" },
];

const FACT_MODULES = [
  { icon: "Monitor", label: "Caja" },
  { icon: "Receipt", label: "Facturas" },
  { icon: "FileMinus", label: "Notas crédito" },
  { icon: "Users", label: "Clientes" },
  { icon: "Landmark", label: "SET" },
  { icon: "BarChart3", label: "Reportes" },
];

export const APP_LAYOUTS = {
  "sistemas-erp": {
    titleTop: "SISTEMA ERP",
    titleSub: "INTERFACE LAYOUT",
    intro: "Así se ve el sistema que usa tu equipo todos los días: módulos a la izquierda, indicadores arriba y la operación en el centro. Es tu sistema, instalado en tu red — no un SaaS alquilado.",
    differentials: ["Es tuyo, no alquilado", "Funciona sin internet", "Multiusuario con roles", "Adaptado a tu rubro"],
    topics: [
      {
        id: "ferreteria", kind: "app", label: "Ferretería / depósito", brand: "ERP · Ferretería Central", accent: "#B73225", image: "/topics/factory-2.jpg",
        modules: ERP_MODULES, active: 3, search: "Buscar producto, código o proveedor…", user: "Admin · Depósito 1",
        kpis: [["Ventas hoy", "Gs. 4.280.000", "+12%"], ["Stock bajo", "12 ítems", "alerta"], ["Pedidos abiertos", "38", ""], ["Proveedores", "24", ""]],
        table: { title: "Inventario · Depósito 1", columns: ["Código", "Producto", "Stock", "Mínimo", "Estado"], rows: [
          ["FE-1021", "Cemento 50 kg", "140", "60", "OK"], ["FE-0870", "Varilla 8 mm", "22", "40", "Bajo"], ["FE-2210", "Pintura látex 20 L", "9", "15", "Bajo"], ["FE-3302", "Taladro 650 W", "31", "10", "OK"], ["FE-4410", "Cable 2.5 mm x 100 m", "17", "20", "Bajo"],
        ], statusCol: 4 },
        panel: { type: "form", title: "Nueva orden de compra", fields: ["Proveedor", "Producto", "Cantidad", "Fecha de entrega"], cta: "Generar orden" },
        actions: ["Guardar", "Imprimir etiquetas", "Exportar Excel"], status: "Red local · sincronizado · último backup 03:00",
      },
      {
        id: "ropa", kind: "app", label: "Tienda de ropa", brand: "ERP · Nabi Store", accent: "#6B3FA0", image: "/topics/shop-1.jpg",
        modules: ERP_MODULES, active: 1, search: "Buscar prenda, talle o cliente…", user: "Caja 2 · Lucía",
        kpis: [["Ventas hoy", "Gs. 2.960.000", "+8%"], ["Ticket promedio", "Gs. 185.000", ""], ["Cambios pendientes", "3", ""], ["Clientes nuevos", "11", ""]],
        table: { title: "Ventas · hoy", columns: ["Hora", "Cliente", "Ítems", "Total", "Pago"], rows: [
          ["10:12", "Mostrador", "2", "Gs. 240.000", "Tarjeta"], ["10:40", "Ana Ruiz", "1", "Gs. 95.000", "Efectivo"], ["11:05", "Juan Pérez", "3", "Gs. 410.000", "QR"], ["11:30", "Mostrador", "1", "Gs. 120.000", "Efectivo"], ["12:02", "Sofía García", "2", "Gs. 260.000", "Tarjeta"],
        ] },
        panel: { type: "form", title: "Nueva venta", fields: ["Cliente", "Prenda / talle", "Cantidad", "Descuento"], cta: "Cobrar" },
        actions: ["Cobrar", "Cambio / devolución", "Cerrar caja"], status: "Red local · 2 cajas activas · backup OK",
      },
      {
        id: "distribuidora", kind: "app", label: "Distribuidora", brand: "ERP · Distri Este", accent: "#2F6DB5", image: "/topics/office-1.jpg",
        modules: ERP_MODULES, active: 2, search: "Buscar pedido, ruta o cliente…", user: "Logística · Marcos",
        kpis: [["Pedidos hoy", "64", "+5"], ["En ruta", "18", ""], ["Facturado", "Gs. 12.4M", ""], ["Devoluciones", "2", ""]],
        table: { title: "Pedidos · reparto", columns: ["Pedido", "Cliente", "Zona", "Bultos", "Estado"], rows: [
          ["#5521", "Supermercado Sol", "Norte", "24", "En ruta"], ["#5522", "Kiosco Luna", "Centro", "6", "Preparando"], ["#5523", "Despensa Ana", "Sur", "12", "Entregado"], ["#5524", "Autoservicio Km 9", "Este", "30", "En ruta"], ["#5525", "Minimarket 24", "Centro", "9", "Preparando"],
        ], statusCol: 4 },
        panel: { type: "chart", title: "Entregas por zona", bars: [["Norte", 72], ["Centro", 55], ["Sur", 40], ["Este", 88]] },
        actions: ["Asignar ruta", "Imprimir remitos", "Exportar"], status: "Red local · 3 usuarios conectados",
      },
    ],
  },
  facturacion: {
    titleTop: "FACTURACIÓN",
    titleSub: "INTERFACE LAYOUT",
    intro: "La pantalla de caja y el circuito completo: factura, validación ante el SET, comprobante para el cliente y exportación al contador.",
    differentials: ["Timbrado electrónico", "Validación SET", "Notas de crédito/débito", "Exportación al contador"],
    topics: [
      {
        id: "comercio", kind: "app", label: "Comercio", brand: "Factura · Mercado Norte", accent: "#1E9E8A", image: "/topics/shop-2.jpg",
        modules: FACT_MODULES, active: 1, search: "Buscar factura, RUC o cliente…", user: "Caja 1 · Diego",
        kpis: [["Facturas hoy", "47", "+9"], ["Total del día", "Gs. 6.120.000", ""], ["Pendientes SET", "0", "ok"], ["Notas de crédito", "1", ""]],
        table: { title: "Facturas · hoy", columns: ["Nº", "Cliente / RUC", "Total", "IVA", "SET"], rows: [
          ["001-001-0004512", "Consumidor final", "Gs. 85.000", "10%", "Aprobada"], ["001-001-0004513", "Ana Ruiz · 4.512.330-1", "Gs. 320.000", "10%", "Aprobada"], ["001-001-0004514", "Distri Sur S.A.", "Gs. 1.480.000", "10%", "Aprobada"], ["001-001-0004515", "Juan Pérez · 2.114.009-7", "Gs. 64.000", "5%", "Enviada"], ["001-001-0004516", "Consumidor final", "Gs. 120.000", "10%", "Aprobada"],
        ], statusCol: 4 },
        panel: { type: "form", title: "Nueva factura", fields: ["RUC / CI del cliente", "Ítems (código o nombre)", "IVA 10% / 5% / exento", "Forma de pago"], cta: "Emitir y enviar al SET" },
        actions: ["Emitir", "Nota de crédito", "Enviar por WhatsApp"], status: "SET · conectado · 0 rechazadas este mes",
      },
      {
        id: "servicios", kind: "app", label: "Servicios profesionales", brand: "Factura · Estudio Ferreira", accent: "#B9773A", image: "/topics/studio-1.jpg",
        modules: FACT_MODULES, active: 1, search: "Buscar cliente o factura…", user: "Administración",
        kpis: [["Facturado este mes", "Gs. 48.5M", "+14%"], ["Por cobrar", "Gs. 9.2M", ""], ["Facturas emitidas", "31", ""], ["Retenciones", "4", ""]],
        table: { title: "Facturas · mes", columns: ["Nº", "Cliente", "Concepto", "Total", "Cobro"], rows: [
          ["001-002-0000211", "Grupo Andina", "Anteproyecto", "Gs. 12.000.000", "Cobrada"], ["001-002-0000212", "Clínica Vida", "Dirección de obra", "Gs. 8.500.000", "Pendiente"], ["001-002-0000213", "Casa Lago", "Interiorismo", "Gs. 6.200.000", "Cobrada"], ["001-002-0000214", "Metalúrgica del Este", "Gestión municipal", "Gs. 3.100.000", "Pendiente"],
        ], statusCol: 4 },
        panel: { type: "chart", title: "Cobros por semana", bars: [["S1", 60], ["S2", 35], ["S3", 80], ["S4", 50]] },
        actions: ["Emitir", "Recordatorio de cobro", "Exportar al contador"], status: "SET · conectado · exportación mensual lista",
      },
      {
        id: "restaurante", kind: "app", label: "Restaurante", brand: "Factura · Casa Sabor", accent: "#C4452D", image: "/topics/food-2.jpg",
        modules: FACT_MODULES, active: 0, search: "Buscar mesa, mozo o ticket…", user: "Caja · Turno noche",
        kpis: [["Tickets hoy", "128", ""], ["Total", "Gs. 9.640.000", "+6%"], ["Mesas abiertas", "7", ""], ["Delivery", "23", ""]],
        table: { title: "Caja · turno noche", columns: ["Mesa", "Mozo", "Ítems", "Total", "Estado"], rows: [
          ["M-04", "Carlos", "6", "Gs. 320.000", "Abierta"], ["M-07", "Lucía", "3", "Gs. 145.000", "Facturada"], ["Delivery #88", "—", "2", "Gs. 96.000", "Facturada"], ["M-12", "Carlos", "8", "Gs. 510.000", "Abierta"], ["Barra", "Ana", "2", "Gs. 60.000", "Facturada"],
        ], statusCol: 4 },
        panel: { type: "form", title: "Cerrar mesa", fields: ["Mesa", "Dividir cuenta (personas)", "RUC del cliente", "Propina"], cta: "Facturar mesa" },
        actions: ["Facturar", "Dividir cuenta", "Cierre de turno"], status: "SET · conectado · impresora fiscal OK",
      },
    ],
  },
  "apps-moviles": {
    titleTop: "APP MÓVIL",
    titleSub: "SCREEN LAYOUT",
    intro: "Las pantallas clave de una app: cabecera, destacado, listado, navegación por pestañas y la notificación push que trae al usuario de vuelta.",
    differentials: ["iOS + Android, un solo código", "Push notifications", "Publicación en stores", "Backend propio"],
    topics: [
      {
        id: "delivery", kind: "phone", label: "Delivery / pedidos", brand: "Casa Sabor", accent: "#C4452D", image: "/topics/food-2.jpg",
        headerTitle: "Hola, Sofía 👋", hero: { title: "Menú del día", sub: "Entrega en 30 min", cta: "Pedir ahora" },
        list: [["Lomito completo", "Con papas", "Gs. 35.000"], ["Pizza margarita", "8 porciones", "Gs. 48.000"], ["Ensalada César", "Pollo grillado", "Gs. 29.000"]],
        tabs: ["Inicio", "Pedidos", "Favoritos", "Perfil"], push: { title: "Tu pedido está en camino 🛵", body: "Llega en 12 minutos · seguí al repartidor" },
      },
      {
        id: "turnos", kind: "phone", label: "Turnos / reservas", brand: "Clínica Vida", accent: "#1E9E8A", image: "/topics/clinic-1.jpg",
        headerTitle: "Mis turnos", hero: { title: "Próximo turno", sub: "Jue 14 · 10:30 · Dra. Torres", cta: "Ver indicaciones" },
        list: [["Cardiología", "Dr. Luis Ayala", "Reservar"], ["Pediatría", "Dra. Sofía Ríos", "Reservar"], ["Laboratorio", "Resultados en línea", "Ver"]],
        tabs: ["Inicio", "Turnos", "Resultados", "Perfil"], push: { title: "Recordatorio de turno", body: "Mañana 10:30 con la Dra. Torres · confirmá asistencia" },
      },
      {
        id: "fidelizacion", kind: "phone", label: "Fidelización / puntos", brand: "Nabi Store", accent: "#6B3FA0", image: "/topics/shop-1.jpg",
        headerTitle: "Tus puntos: 1.240", hero: { title: "Nueva colección", sub: "Doble puntos hasta el domingo", cta: "Ver colección" },
        list: [["Cupón 15% off", "Vence en 3 días", "Usar"], ["Envío gratis", "Compras +Gs. 200.000", "Activar"], ["Regalo de cumpleaños", "Disponible en julio", "Ver"]],
        tabs: ["Inicio", "Catálogo", "Puntos", "Perfil"], push: { title: "¡Tenés un cupón nuevo! 🎁", body: "15% off en toda la tienda hasta el domingo" },
      },
    ],
  },
  "integracion-ia": {
    titleTop: "ASISTENTE IA",
    titleSub: "CONVERSATION LAYOUT",
    intro: "El asistente vive donde ya está tu cliente, responde con tus documentos reales y deriva a una persona cuando hace falta. Y todo se mide.",
    differentials: ["Responde con tus datos (RAG)", "WhatsApp, web o app", "Derivación a humano", "Métricas de cada conversación"],
    topics: [
      {
        id: "ventas", kind: "chat", label: "Ventas por WhatsApp", brand: "Nabi Store", accent: "#25D366", image: "/topics/shop-1.jpg",
        channel: "WhatsApp Business", contact: "Asistente de Nabi Store",
        messages: [["user", "Hola! Tienen el vestido azul en talle M?"], ["bot", "¡Hola! Sí, el vestido Aurora azul está disponible en M. Precio: Gs. 185.000. ¿Querés que te lo reserve?"], ["user", "Sí, y cuánto sale el envío a Encarnación?"], ["bot", "El envío a Encarnación cuesta Gs. 25.000 y llega en 2 días. Te dejo el link de pago 👇"]],
        knowledge: ["Catálogo_2026.xlsx", "Politica_envios.pdf", "Stock en vivo (ERP)"],
        handoff: "Si el cliente pide cambios o reclama, deriva al equipo con el historial completo.",
        metrics: [["Resueltas sin humano", "82%"], ["Tiempo de respuesta", "4 s"], ["Ventas asistidas", "37 esta semana"]],
      },
      {
        id: "soporte", kind: "chat", label: "Soporte al cliente", brand: "Cloud Flow", accent: "#1FA2A6", image: "/topics/startup-1.jpg",
        channel: "Chat web", contact: "Asistente técnico",
        messages: [["user", "No puedo exportar el reporte mensual"], ["bot", "Entiendo. ¿Te aparece algún error o se queda cargando? Mientras tanto, revisá que el rango de fechas no supere 12 meses."], ["user", "Se queda cargando"], ["bot", "Gracias. Es un caso conocido con reportes grandes: probá exportar en formato CSV desde Reportes → Exportar. Si persiste, te derivo con un técnico ahora."]],
        knowledge: ["Manual_de_usuario.pdf", "Base de incidentes conocidos", "Changelog"],
        handoff: "Incidentes críticos o clientes enojados pasan directo a un técnico por WhatsApp.",
        metrics: [["Tickets evitados", "61%"], ["Satisfacción", "4.7 / 5"], ["Derivados a humano", "18%"]],
      },
      {
        id: "reservas", kind: "chat", label: "Reservas", brand: "Casa Sabor", accent: "#C4452D", image: "/topics/food-2.jpg",
        channel: "WhatsApp Business", contact: "Reservas · Casa Sabor",
        messages: [["user", "Mesa para 4 el sábado a las 21"], ["bot", "¡Perfecto! Tengo disponible sábado 21:00 para 4 personas en salón interior o terraza. ¿Cuál preferís?"], ["user", "Terraza"], ["bot", "Reservado ✅ Sábado 21:00 · terraza · 4 personas a nombre de Sofía. Te aviso el sábado a la mañana para confirmar."]],
        knowledge: ["Disponibilidad de mesas (sistema)", "Menu_actual.pdf", "Horarios y feriados"],
        handoff: "Eventos o grupos grandes se derivan al encargado.",
        metrics: [["Reservas por chat", "112 / mes"], ["No-shows", "-40%"], ["Respuesta fuera de horario", "100%"]],
      },
    ],
  },
  ciberseguridad: {
    titleTop: "PANEL DE SEGURIDAD",
    titleSub: "INTERFACE LAYOUT",
    intro: "El tablero que te muestra dónde estás expuesto, qué se corrigió y qué está pasando ahora mismo — sin jerga.",
    differentials: ["Vulnerabilidades por severidad", "Monitoreo 24/7", "Backups cifrados", "Informe ejecutivo mensual"],
    topics: [
      {
        id: "seguridad", kind: "app", label: "Panel de seguridad", brand: "Seguridad · Tekoha Watch", accent: "#B73225", image: "/topics/startup-2.jpg",
        modules: [{ icon: "ShieldCheck", label: "Panel" }, { icon: "Bug", label: "Vulnerabilidades" }, { icon: "Lock", label: "Accesos" }, { icon: "Bell", label: "Alertas" }, { icon: "HardDrive", label: "Backups" }, { icon: "FileText", label: "Reportes" }],
        active: 1, search: "Buscar host, servicio o CVE…", user: "CISO · Tekoha",
        kpis: [["Riesgo global", "Medio", "↓"], ["Críticas abiertas", "2", "alerta"], ["Parches aplicados", "31", "+31"], ["Uptime", "99.97%", ""]],
        table: { title: "Vulnerabilidades detectadas", columns: ["Activo", "Hallazgo", "Severidad", "Estado", "Responsable"], rows: [
          ["web-01", "TLS 1.0 habilitado", "Alta", "Corregido", "Tekoha"], ["erp-db", "Puerto 5432 expuesto", "Crítica", "En curso", "Tekoha"], ["mail", "Sin 2FA en admin", "Alta", "Corregido", "Cliente"], ["api-01", "Dependencia vulnerable (CVE)", "Media", "Pendiente", "Tekoha"], ["backup", "Copia sin cifrar", "Crítica", "Corregido", "Tekoha"],
        ], statusCol: 2 },
        panel: { type: "timeline", title: "Últimos eventos", items: [["03:12", "Backup cifrado completado"], ["09:40", "3 intentos de acceso fallidos · bloqueado"], ["11:05", "Parche aplicado en web-01"], ["14:22", "Escaneo semanal finalizado"]] },
        actions: ["Generar informe", "Bloquear IP", "Forzar backup"], status: "Monitoreo activo · última alerta hace 2 h",
      },
    ],
  },
  mantenimiento: {
    titleTop: "PANEL DE MONITOREO",
    titleSub: "INTERFACE LAYOUT",
    intro: "Lo que ves cada mes: si tu plataforma estuvo arriba, qué se actualizó, qué backups se verificaron y qué mejoras entraron.",
    differentials: ["Uptime visible", "Actualizaciones al día", "Backups verificados", "Reporte mensual claro"],
    topics: [
      {
        id: "monitoreo", kind: "app", label: "Monitoreo", brand: "Mantenimiento · Tekoha Care", accent: "#1E9E8A", image: "/topics/office-2.jpg",
        modules: [{ icon: "Activity", label: "Estado" }, { icon: "RefreshCw", label: "Actualizaciones" }, { icon: "HardDrive", label: "Backups" }, { icon: "Bug", label: "Errores" }, { icon: "FileText", label: "Reportes" }],
        active: 0, search: "Buscar servicio o incidente…", user: "Cliente · Grupo Andina",
        kpis: [["Uptime 30 días", "99.94%", ""], ["Actualizaciones", "14", "este mes"], ["Backups verificados", "30 / 30", "ok"], ["Errores nuevos", "0", ""]],
        table: { title: "Actualizaciones aplicadas", columns: ["Fecha", "Componente", "Cambio", "Impacto", "Estado"], rows: [
          ["02/09", "Dependencias", "React 19.1 y librerías", "Seguridad", "Aplicado"], ["05/09", "Servidor", "Parche del sistema operativo", "Seguridad", "Aplicado"], ["09/09", "Formulario", "Validación de RUC", "Mejora", "Aplicado"], ["11/09", "Imágenes", "Compresión automática", "Rendimiento", "Programado"],
        ], statusCol: 4 },
        panel: { type: "chart", title: "Uptime por semana", bars: [["S1", 100], ["S2", 99], ["S3", 100], ["S4", 99]] },
        actions: ["Ver reporte del mes", "Restaurar backup", "Abrir ticket"], status: "Todo operativo · próximo backup 03:00",
      },
    ],
  },
  soporte: {
    titleTop: "MESA DE AYUDA",
    titleSub: "INTERFACE LAYOUT",
    intro: "Cómo se ve un incidente del lado de adentro: entra por WhatsApp, se clasifica por urgencia, lo toma un especialista y queda documentado.",
    differentials: ["WhatsApp directo", "Crítico primero", "Respuesta < 15 min", "Historial de cada incidente"],
    topics: [
      {
        id: "tickets", kind: "app", label: "Bandeja de soporte", brand: "Soporte · Tekoha 24/7", accent: "#25D366", image: "/topics/startup-1.jpg",
        modules: [{ icon: "MessageCircle", label: "Bandeja" }, { icon: "AlertTriangle", label: "Urgentes" }, { icon: "Wrench", label: "En curso" }, { icon: "ClipboardList", label: "Resueltos" }, { icon: "BarChart3", label: "Reportes" }],
        active: 0, search: "Buscar ticket, cliente o sistema…", user: "Guardia · Marcos",
        kpis: [["Abiertos", "4", ""], ["1ª respuesta", "9 min", "promedio"], ["Resueltos hoy", "12", ""], ["Satisfacción", "4.8 / 5", ""]],
        table: { title: "Tickets · hoy", columns: ["#", "Cliente", "Sistema", "Urgencia", "Estado"], rows: [
          ["#2291", "Clínica Vida", "Turnos online", "Crítica", "En curso"], ["#2292", "Nabi Store", "Tienda", "Media", "Resuelto"], ["#2293", "Grupo Andina", "Web", "Baja", "Resuelto"], ["#2294", "Distri Este", "ERP", "Alta", "En curso"], ["#2295", "Casa Sabor", "Facturación", "Media", "Nuevo"],
        ], statusCol: 3 },
        panel: { type: "chat", title: "#2291 · Clínica Vida", items: [["cliente", "No carga la agenda de turnos desde las 9"], ["soporte", "Lo vemos. Es el servicio de calendario, reiniciando ahora."], ["soporte", "Listo, ya carga. ¿Me confirmás de tu lado?"], ["cliente", "Confirmado, gracias!"]] },
        actions: ["Tomar ticket", "Escalar", "Cerrar con resumen"], status: "Guardia activa · 2 técnicos disponibles",
      },
    ],
  },
};
