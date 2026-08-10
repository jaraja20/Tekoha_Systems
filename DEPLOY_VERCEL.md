# Tekoha Systems · Deploy en Vercel

## Estado actual
✅ **La landing está 100% lista para Vercel** — es solo frontend (React), no usa backend ni base de datos, no requiere variables de entorno.

## Pasos para deployar

### 1. Subir el código a GitHub
- En la interfaz de Emergent, usá el botón **"Save to GitHub"** para crear/conectar un repositorio.

### 2. Importar el repo en Vercel
- Entrá a [vercel.com](https://vercel.com) → **New Project** → importá tu repositorio de GitHub.

### 3. Configurar el proyecto (lo más importante)
Como el proyecto tiene `/frontend` y `/backend` separados, Vercel necesita saber que solo buildear el frontend:

| Setting | Valor |
|---|---|
| **Root Directory** | `frontend` ← obligatorio |
| **Framework Preset** | Create React App (se detecta solo) |
| **Build Command** | `yarn build` (ya está en `vercel.json`) |
| **Output Directory** | `build` (ya está en `vercel.json`) |
| **Install Command** | `yarn install` |

### 4. Variables de entorno
**Ninguna requerida.** Si Vercel pide `REACT_APP_BACKEND_URL` por costumbre, dejala vacía — la landing no la usa.

### 5. Deploy
- Click en **Deploy**. En ~2 minutos tenés la URL en vivo (ej. `tekoha-systems.vercel.app`).
- Después podés conectar tu dominio propio (ej. `tekohasystems.com.py`) en Vercel → Project Settings → Domains.

---

## Notas

- El archivo `frontend/vercel.json` ya tiene la config lista; no necesitás tocar nada más en Vercel salvo el **Root Directory**.
- El proyecto incluye `@emergentbase/visual-edits` como devDependency. En producción no se carga (está envuelto en try/catch), así que no rompe el build.
- El script de PostHog y el badge "Made with Emergent" del `index.html` no afectan el deploy en Vercel; el badge se oculta automáticamente vía JS.
