# Tekoha Systems — Landing Page PRD

## Original Problem Statement
Crear una página de aterrizaje para **Tekoha Systems**, marca paraguaya de desarrollo de software. Debe presentar servicios (páginas web, landing pages, sistemas locales, apps móviles, mantenimiento, soporte 24/7, integración de IA), beneficios, proceso, formulario de presupuesto que abre WhatsApp con mensaje precargado, contacto vía WhatsApp (0986616939), Instagram (@tekoha_systems) y email (tekohasystems@gmail.com). Diseño minimalista, profesional, español.

## Architecture
- **Frontend**: React 19 + React Router + Tailwind CSS + shadcn/ui + lucide-react icons + sonner (toasts).
- **Backend**: FastAPI + MongoDB (template default — **not used by this landing**; form submissions abren WhatsApp).
- **Hosting**: Emergent platform (supervisor managed). Frontend port 3000, backend port 8001, `/api` prefix.
- **Single-page** marketing site con scroll a anchors (#servicios, #beneficios, #proceso, #presupuesto, #contacto).

## User Personas
- **Cliente PYME paraguaya**: dueño de negocio buscando sitio web, landing o sistema. Necesita confianza, ejemplos visuales y forma simple de contactar.
- **Cliente corporativo**: requiere proceso claro, beneficios diferenciales y presupuesto formal.
- **Cliente impulsivo**: ve algo, quiere consultar ahora → botón flotante de WhatsApp + CTAs en todas las secciones.

## Core Requirements (static)
1. Hero impactante en modo oscuro con logo de marca.
2. 7 servicios con imágenes representativas (web, landing, sistemas locales, apps móviles, IA, mantenimiento, soporte 24/7).
3. Sección de beneficios (6) — modo oscuro.
4. Sección de proceso (5 pasos) — modo claro.
5. Formulario de presupuesto → abre WhatsApp con mensaje precargado.
6. Sección de contacto (WhatsApp + Instagram + Email).
7. Botón flotante de WhatsApp.
8. Footer con redes y navegación.
9. Diseño dual (oscuro + claro) editorial, tipografía Outfit + Manrope.

## What's Been Implemented (2025-12)
- Header sticky con glassmorphism, menú móvil hamburguesa, CTA persistente.
- Hero full-height oscuro con headline editorial, sub-CTAs y stats.
- Marquee de tagline (Tekoha · Ñandutí Digital · etc.).
- Grid bento de 7 servicios + tarjeta CTA extra.
- Sección de beneficios sobre fondo negro con grid de 6 cards.
- Proceso en formato de lista editorial.
- Formulario de presupuesto con validación de nombre + servicio → toast error / WhatsApp open.
- Sección de contacto con 3 canales.
- Footer + Floating WhatsApp button.
- 100% test coverage frontend (testing_agent iteration_1).

## Backlog
- **P1**: Sección de casos / portfolio con proyectos reales (cuando el cliente provea).
- **P1**: Testimonios de clientes.
- **P2**: Blog técnico (SEO orgánico para "desarrollo software Paraguay").
- **P2**: Página separada por servicio con detalle (deep linking).
- **P2**: i18n ES/EN si se expande a mercado regional.
- **P3**: Form submissions a Mongo + dashboard admin (cuando el volumen lo amerite).
- **P3**: Analytics (GA4 / Plausible) + pixel Meta para retargeting.

## Files
- `/app/frontend/src/App.js` — composición de la landing
- `/app/frontend/src/data/brand.js` — constantes de marca y servicios
- `/app/frontend/src/components/` — Header, Hero, Marquee, Services, Benefits, Process, Quote, Contact, Footer, FloatingWhatsApp
- `/app/frontend/src/hooks/useReveal.js` — scroll-reveal IntersectionObserver
- `/app/frontend/src/index.css` — sistema de diseño Tekoha (fuentes, botones, utilidades)
- `/app/design_guidelines.json` — guidelines del design agent

## Contact / Brand
- WhatsApp: 0986 616 939 → wa.me/595986616939
- Instagram: @tekoha_systems
- Email: tekohasystems@gmail.com
- Logos: provided in `/app/data/brand.js`
