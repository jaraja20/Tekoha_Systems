# Tekoha Systems · Deploy en Vercel

El sitio es solo frontend (React + CRA/craco). No usa backend, base de datos ni variables de entorno.

## Deploy (recomendado: desde la raíz del repo)

1. En [vercel.com](https://vercel.com) → **Add New… → Project** → importá `jaraja20/Tekoha_Systems`.
2. Dejá **Root Directory** vacío (raíz del repo). El archivo `vercel.json` de la raíz ya define:
   - Install: `cd frontend && yarn install --frozen-lockfile`
   - Build: `cd frontend && yarn build`
   - Output: `frontend/build`
   - Rewrite de todas las rutas a `index.html` (necesario para React Router: `/servicios/erp`, etc.)
   - Cache largo para `/static` y las imágenes.
3. **Deploy**. Cada push a `main` redespliega solo.

> Alternativa: si preferís poner **Root Directory = `frontend`**, también funciona — `frontend/vercel.json` tiene la misma configuración.

## Variables de entorno

Ninguna. Si Vercel sugiere `REACT_APP_BACKEND_URL`, dejala vacía.

## Verificación después del deploy

- Abrir la home y una ruta directa (ej. `https://tu-dominio/servicios/sistemas-erp`) → no debe dar 404.
- La intro animada se ve una vez por sesión; para repetirla, clic en "TEKOHA SYSTEMS" del header.
- Favicon = `/logo/logo-dark.png`.

## Dominio propio

Project Settings → Domains → agregar `tekohasystems.com.py` (o el que uses) y apuntar el DNS según indica Vercel.

## Desarrollo local

```bash
cd frontend
yarn install
yarn start      # http://localhost:3000
yarn build      # genera frontend/build
```
