# Tekoha Systems

Sitio web de **Tekoha Systems**, estudio de desarrollo de software en Ciudad del Este, Paraguay.

- React 19 + Create React App (craco) + Tailwind + Framer Motion + React Router.
- Home con explorador visual de especialidades y 8 páginas de servicio, cada una con su esquema interactivo (mockup anotado), arquitectura y proceso.
- Sin backend: el formulario de presupuesto abre WhatsApp con el mensaje armado.

## Estructura

```
frontend/
  public/        logo, fotos por rubro, capturas de portafolio, esquemas de referencia
  src/
    pages/       Home, ServicePage (ruta /servicios/:slug)
    components/  Hero, ServiceExplorer, Benefits, Process, Quote, Header, Footer, IntroLoader
    components/schematic/  StructuralLayout + mockups (landing, SaaS, sitio web, app, teléfono, chat)
    data/        contenido: servicePages, landingTopics, appLayouts, architectures, brand
```

## Correr localmente

```bash
cd frontend
yarn install
yarn start
```

## Deploy

Ver [DEPLOY_VERCEL.md](DEPLOY_VERCEL.md).
