# Guía — Desplegar el sitio con Dockerfile

> Encargo para Codex. Rama `chore/dockerfile` (sale de `main`). Lo escribió Claude el 2026-12-18.
> Contexto: el sitio se muda a `brt-prod-01` (Dokploy v0.31). Hoy se construye con **Nixpacks** en el
> servidor viejo, con auto-deploy desde `main`. En el servidor nuevo se construirá con **Dockerfile**,
> igual que Cesmar Soft. Mientras dure la migración **los dos servidores construyen `main`**: el viejo
> con Nixpacks y el nuevo con el Dockerfile. Nada de este cambio puede romper el build con Nixpacks.

## Decisiones cerradas

1. **Salida `standalone` solo dentro de Docker.** `next.config.ts` activa `output: "standalone"` únicamente
   si la variable `NEXT_STANDALONE` vale `"1"`. El Dockerfile la define en su etapa de construcción. Sin
   ella (Nixpacks, `npm run dev`, `npm run build` local) el comportamiento es exactamente el de hoy y
   `npm run start` sigue funcionando.
2. **Imagen base `node:22-alpine`** en todas las etapas (`.nvmrc` dice 22 y es lo que corre hoy en
   producción). El `package-lock.json` ya trae los binarios musl de `@next/swc`, `lightningcss`,
   `@tailwindcss/oxide` y `sharp`: no agregues paquetes ni toques el lockfile.
3. **El build no necesita variables de entorno.** `getEnv()` y `getPool()` son perezosos. Si `next build`
   falla por falta de alguna variable, **no** la pongas en el Dockerfile: repórtalo y detente.
4. **Las fuentes que se leen en tiempo de ejecución** (`src/app/t/[slug]/opengraph-image.tsx` lee
   `src/fonts/Poppins-SemiBold.ttf` con `process.cwd()`) se copian explícitamente a la imagen final en
   `src/fonts/`. El `server.js` de standalone hace `chdir` a su carpeta (`/app`), así que la ruta
   `process.cwd() + "/src/fonts/…"` queda bien.
5. **Ruta de salud** `GET /api/salud` → `200` con `{ "ok": true }`. No toca la base (si la base cae, el
   contenedor no debe entrar en ciclo de reinicios) ni lee variables. La usa el `HEALTHCHECK`.
6. **Las migraciones no corren al arrancar** (se siguen aplicando a mano por túnel, `npm run migrate:up`).
   No metas `node-pg-migrate` en la imagen.

## Archivos

### 1. `next.config.ts` (modificar)

```ts
import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // Solo en la imagen de Docker (ver Dockerfile). Nixpacks y `npm run start` siguen igual.
  ...(process.env.NEXT_STANDALONE === "1" ? { output: "standalone" as const } : {}),
}

export default nextConfig
```

Respeta el estilo del archivo (comillas dobles, sin punto y coma si el resto del proyecto no lo usa: fíjate
en `src/proxy.ts`).

### 2. `src/app/api/salud/route.ts` (nuevo)

- `export const dynamic = "force-dynamic"`.
- `GET` devuelve `Response.json({ ok: true })` con `Cache-Control: no-store`.
- Sin imports del dominio ni de infraestructura.
- `src/proxy.ts` solo intercepta `/panel/:path*`: no lo toques.

### 3. `Dockerfile` (nuevo, en la raíz)

Tres etapas. Modelo: el Dockerfile de Cesmar (abajo está el esqueleto completo; comentarios en español,
breves, que expliquen el porqué).

```dockerfile
# La construye Dokploy en brt-prod-01 en cada push a main, con el repositorio como contexto:
#   docker build -t brtech-web .
FROM node:22-alpine AS dependencias
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

FROM dependencias AS construccion
COPY . .
# Tope de memoria: el build corre en el mismo servidor que las bases y las apps en uso.
ENV NEXT_TELEMETRY_DISABLED=1 \
    NEXT_STANDALONE=1 \
    NODE_OPTIONS=--max-old-space-size=1536
RUN npm run build

FROM node:22-alpine AS ejecucion
ENV NODE_ENV=production \
    NEXT_TELEMETRY_DISABLED=1 \
    HOSTNAME=0.0.0.0 \
    PORT=3000 \
    NODE_OPTIONS=--max-old-space-size=384
WORKDIR /app
COPY --from=construccion --chown=node:node /app/.next/standalone ./
COPY --from=construccion --chown=node:node /app/.next/static .next/static
COPY --from=construccion --chown=node:node /app/public public
COPY --from=construccion --chown=node:node /app/src/fonts src/fonts
USER node
EXPOSE 3000
HEALTHCHECK --interval=15s --timeout=5s --start-period=30s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:3000/api/salud').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
CMD ["node", "server.js"]
```

Puedes ajustar detalles si encuentras un motivo concreto (repórtalo), pero no cambies: la imagen base,
`NEXT_STANDALONE` solo en la etapa de construcción, el usuario `node`, el puerto 3000 ni el `HEALTHCHECK`.

### 4. `.dockerignore` (nuevo)

Que el contexto sea chico y que **ningún secreto** entre a la imagen:

```
node_modules
.next
.git
.github
.env
.env.*
!.env.example
marketing
docs
ops
contratos
coverage
*.md
public/originales
public/clientes/**/_originales
Dockerfile
.dockerignore
```

Antes de cerrarlo, confirma con `git grep` que nada de lo excluido se importa o se lee desde `src/`
(p. ej. que ningún archivo de `src/` lea un `.md` o algo de `docs/`). Si algo sí se usa, no lo excluyas y
repórtalo.

### 5. `ops/DESPLIEGUE.md` (modificar solo la sección «## Build»)

Reescribe esa sección para que diga, en pocas líneas:

- En `brt-prod-01` (Dokploy, app `brtech-web`): **Build Type = Dockerfile**, *Dockerfile Path* `Dockerfile`,
  *Docker Context Path* `.` (vacío deja a Docker sin los archivos del repo), puerto 3000.
- La imagen usa la salida `standalone` (`NEXT_STANDALONE=1` dentro del Dockerfile) y arranca con
  `node server.js`; `/api/salud` es el healthcheck.
- Mientras exista el servidor viejo (`brtechds-vps`), su app sigue con Nixpacks (`npm run build` /
  `npm run start`), que no cambia.
- Las migraciones siguen siendo manuales (la sección «Migraciones en cada release» no cambia).

No toques otras secciones de ese archivo.

## Qué no tocar

- Nada en `src/` salvo la ruta nueva de salud.
- `package.json`, `package-lock.json`, `.nvmrc`, `tsconfig.json`, `.gitignore`, `src/proxy.ts`.
- No agregues dependencias ni scripts de npm.
- **Nada de git para escribir** (ni commit, ni checkout, ni ramas). No abras imágenes.

## Verificación (córrela tú)

1. `npx tsc --noEmit`
2. `npm run lint`
3. `npm test` (sin `RUN_DB_TESTS`). Filtra la salida: `npm test 2>&1 | tail -20`.
4. `npm run build` **sin** `NEXT_STANDALONE`: debe terminar bien y **no** debe existir `.next/standalone`
   (prueba de que Nixpacks no cambia). Filtra con `tail -30`.
5. `NEXT_STANDALONE=1 npm run build`: debe existir `.next/standalone/server.js`.
6. **No** corras `docker build` (el sandbox no lo permite): lo corre Claude.

Lee en pedazos (`grep`, `sed -n`), no archivos completos, y no abras imágenes.

## Criterios de aceptación

- Los cinco archivos de arriba, y solo esos, cambiados o creados.
- Verificaciones 1–5 en verde.
- Resumen final: archivos cambiados, decisiones que no cubría esta guía y pruebas corridas con su resultado.
