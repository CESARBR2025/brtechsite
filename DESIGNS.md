# DESIGNS.md — Sistema de Diseño BR TECH

Guía única de estilos para el sitio. **Toda feature nueva se construye con estos tokens y recetas.**
No inventes colores, radios ni sombras fuera de esta tabla; si algo falta, se agrega aquí primero.

Base: `src/styles/globals.css` (`@theme` de Tailwind v4). **Si este documento y `globals.css` difieren,
manda `globals.css`** y hay que corregir este archivo. Los valores de la paleta FinPay de `AGENTS.md` son
el punto de partida histórico: los neutros vigentes son los de abajo, tintados de violeta.
**Fuente oficial: BR Sans** (decisión de César, 2026-12-17). Es nuestra fuente, para **todo el sitio**: texto,
títulos y heros, en la portada, las páginas internas, el panel, las propuestas y los recibos. Las apps Android y los
PDF también la usan. Reglas en «Tipografía → BR Sans». No declares `font-family` a mano.

> **En transición:** el código todavía carga **Poppins** y **Clash Display** (`src/app/layout.tsx`) e **Inter**
> (`src/app/(portada)/layout.tsx`). Se reemplazan por BR Sans en una sola fase. Hasta entonces, lo nuevo se maqueta
> con BR Sans y las clases `font-sans`, `font-display` y `font-hero` siguen funcionando.

---

## 1. Tokens

### Color (clases Tailwind ya generadas desde `@theme`)

| Token | HEX | Clase | Uso |
|---|---|---|---|
| `primary` | `#7836E2` | `bg-primary` `text-primary` `border-primary` | Marca, CTA primario, elementos activos, íconos destacados |
| `primary-hover` | `#471FA3` | `hover:bg-primary-hover` | Hover de botones, extremo profundo de degradados |
| `primary-light` | `#F1EBFF` | `bg-primary-light` `text-primary` | Fondos suaves, badges de marca, "eyebrow" labels, botón secundario |
| `success` | `#10B981` | `bg-success` `text-success` | Estado OK, "Publicado", "Pagado", indicadores positivos |
| `success-light` | `#D1FAE5` | `bg-success-light` | Fondo de pills de estado positivo |
| `warning` | `#F59E0B` | `bg-warning` `text-warning` | "Pendiente", alertas, ratings |
| `bg-dark` | `#151127` | `bg-bg-dark` | **Pieza protagonista oscura** (ver §2), footer, heros de páginas internas, tinte del navbar de vidrio, bloque "Conoce más" |
| `bg-deep` | `#000000` | `bg-bg-deep` | **Solo donde viven las ondas:** hero de Inicio y de la propuesta, y el panel del CTA final (su eco). Negro puro para maximizar el contraste del violeta |
| `surface-dark` | `white / 3%` | `bg-surface-dark` | Tarjetas y paneles sobre fondo oscuro |
| `surface-dark-hover` | `white / 6%` | `hover:bg-surface-dark-hover` | Hover de tarjeta o botón-ícono sobre oscuro |
| `line-dark` | `white / 8%` | `border-line-dark` `divide-line-dark` | Bordes finos y divisores sobre oscuro |
| `line-dark-strong` | `white / 16%` | `hover:border-line-dark-strong` | Borde en hover/foco sobre oscuro |
| `text-primary` | `#15121F` | `text-text-primary` | Títulos, montos grandes |
| `text-secondary` | `#3E3A4F` | `text-text-secondary` | Párrafos, labels de formulario |
| `text-muted` | `#6F6A82` | `text-text-muted` | Texto atenuado, placeholders, metadatos |
| `border` | `#EAE7F1` | `border-border` | Bordes de cards, divisores de tabla |
| `bg-section` | `#F7F6FA` | `bg-bg-section` | **Lienzo** de todo el contenido claro (ver §2), chips neutros, hover de filas |
| `background` | `#F7F6FA` | — | Fondo del `body` (igual que el lienzo) |
| `surface` | `#FFFFFF` | `bg-surface` | Cards, modales, inputs, panel |

**Rojo de error** (no está en `@theme`, se usa Tailwind base): `text-red-500`, `bg-red-500/10`, `border-red-500/20`.

**Excepción — paleta por propuesta:** las páginas `/propuesta/[cliente]` usan un acento por cliente
(`prop-primary #E1430E` / `prop-primary-light #FDF2EE`, o colores inline). Esto es **solo** para
esas landings de venta personalizadas. Ninguna otra feature usa acento distinto a `primary`.

### Radio

| Token | Valor | Uso |
|---|---|---|
| `rounded-md` (`--radius-md` 8px) | inputs pequeños, chips |
| `rounded-lg` (`--radius-lg` 12px) | **botones**, inputs de formulario, celdas |
| `rounded-xl` / `rounded-2xl` (16px) | **cards**, paneles, contenedores destacados |
| `rounded-full` | pills, badges, avatares, botones-ícono |

### Sombra

| Clase | Uso |
|---|---|
| `shadow-card` | reposo de una card |
| `shadow-hover` | hover de card interactiva (tinte violeta) |
| `shadow-elevated` | popovers, dropdowns |
| `shadow-modal` | modales / diálogos |
| `shadow-lg shadow-primary/25` | botón primario (glow de marca) |
| `shadow-lg shadow-success/25` | confirmaciones en verde |
| `shadow-glow` | resplandor violeta difuso de una tarjeta destacada sobre oscuro |

### Tipografía

#### BR Sans (fuente oficial)

- **Qué es:** nuestra fuente, hecha sobre Sora (SIL OFL 1.1) con el espacio entre letras medido contra Axiforma. La
  licencia permite usarla, incrustarla y distribuirla en web, apps y PDF sin pagar. Detalle y créditos en
  `marketing/fuente/LEEME.md`.
- **Archivos:** `marketing/fuente/br-sans/woff2/` (web) y `marketing/fuente/br-sans/ttf/` (Android en `res/font/`,
  escritorio y PDF). Se generan con `scripts/fuente/br-sans.py`; **no se editan a mano** ni se reemplazan por otra
  fuente sin decisión de César.
- **Pesos:** 400 texto · 500 botones y pastillas · 600 etiquetas, énfasis y botones principales · 700 títulos ·
  800 solo en cifras grandes si hace falta. No uses pesos intermedios: no existen y el navegador los simularía.
- **Espacio entre letras:** la fuente ya trae el suyo. **No apliques `tracking` negativo** (los `-0.02em`/`-0.03em`
  eran para Poppins y Helvetica). Única excepción: el titular grande (≥ 48 px) con `-0.01em`. Las etiquetas en
  versalitas sí llevan `0.04em`–`0.06em`.
- **Sin cursivas:** la familia no tiene itálica. Las citas van en letra normal, y en el CSS base va
  `font-synthesis: none` para que el navegador no invente cursivas ni negritas.
- **Números:** en horas, fechas, montos y tablas, `tabular-nums` (Tailwind) o `font-variant-numeric: tabular-nums`.
  En Compose, `fontFeatureSettings = "tnum"`.
- **Cómo se carga:** en Next con `next/font/local` (los `.woff2` de arriba, `display: "swap"`) expuesta como la
  variable de `font-sans`; en Android como familia de `res/font/` (`br_sans_regular.ttf`, …).
- **Referencia visual:** `marketing/maquetas/portadas/clara-ligera.html` ya está escrita con estas reglas.

#### Recetas vigentes del código (Poppins, hasta la migración)

| Elemento | Clases |
|---|---|
| H1 (hero de Inicio) | Poppins `font-display text-[36px] sm:text-[56px] lg:text-[64px] font-semibold leading-[1.12] tracking-[-0.03em] text-white` |
| H1 (hero de página interna, propuesta, CTA final) | `font-hero text-[38px] sm:text-6xl font-semibold leading-[1.05] tracking-[-0.02em] text-white` |
| H1 (hero oscuro interno) | `text-[28px] sm:text-4xl md:text-5xl font-bold leading-tight text-white` |
| H1 (página clara) | `text-[28px] sm:text-4xl font-bold text-text-primary` |
| H2 (sección) | `font-display text-[28px] sm:text-[44px] font-bold leading-[1.1] tracking-[-0.03em] text-text-primary` |
| H3 (card) | `text-lg font-semibold text-text-primary` |
| Eyebrow / label | `text-xs font-semibold uppercase tracking-[0.18em] text-primary` (con número `01` y guion, ver §2) |
| Párrafo | `text-sm sm:text-base leading-relaxed text-text-secondary` |
| Metadato / caption | `text-xs text-text-muted` |
| Monto grande | `text-lg font-bold text-text-primary` (o `text-2xl`/`text-3xl` para el total) |

Móvil primero: se fija el tamaño chico y se escala con `sm:` / `md:`.

---

## 2. Layout

> **Dirección (oct 2026): hero oscuro + lienzo claro único.** Todo el sitio de marketing (Inicio,
> Servicios, Contacto, casos de éxito, Privacidad) y los documentos públicos (`/p`, `/d`, `/t`) siguen la
> misma fórmula: **hero oscuro** (negro con las ondas violeta) → **un solo lienzo claro** (`bg-section`)
> con tarjetas blancas → **cierre oscuro** (CTA final + footer). **Ya no se alternan franjas** blanco/gris
> entre secciones: el ritmo lo dan el espacio, los encabezados numerados y el peso de las piezas (§2).
> Referencia viva: la propuesta de `/p/[slug]` (`src/ui/proyectos/propuesta.tsx`).
> **Sin montos en el sitio de marketing:** la inversión se cotiza. En Servicios solo se listan los
> factores que definen la inversión (sin precios); el contenido vive en `servicios/datos.ts`.

```tsx
// Sección estándar
<section className="relative bg-bg-section py-16 sm:py-24">
  {/* fondo: siempre bg-bg-section (lienzo). Oscuro solo en heros, CTA final y footer */}
  <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
    {/* contenido */}
  </div>
</section>
```

- **Contenedor:** `mx-auto max-w-7xl px-4 sm:px-6 lg:px-8` (usa `max-w-6xl` / `max-w-3xl` para texto centrado o documentos angostos como un ticket).
- **Ritmo vertical de sección:** `py-16 sm:py-24` (en la propuesta, que va dentro de un contenedor, `py-12 sm:py-20`). Con lienzo único los rellenos se suman: no uses `py-24 sm:py-32`.
- **Grid de cards:** `grid gap-6 sm:grid-cols-2 lg:grid-cols-3`.
- **Encabezado de sección:** eyebrow en versalitas con guion + H2 + párrafo (receta en §2). Centrado en Inicio, a la izquierda en documentos.
- **Navbar flotante:** el header es `fixed` (no ocupa espacio en el flujo). Todo hero bajo el layout de
  marketing arranca con `pt-36 sm:pt-44` (o `sm:pt-40`) para no quedar debajo de la píldora.

### Superficies y papeles (lo que se estandarizó en la propuesta de `/p`)

No hay una paleta distinta por sección: **cada color tiene un trabajo fijo** y todas las secciones lo repiten.
Las secciones solo cambian de *peso*.

| Capa | Token | Papel |
|---|---|---|
| Portada | `bg-deep` + `OndasGradiente`, texto `text-white` / `text-white/55–90` | Solo el hero. Rótulo en versalitas, título `font-hero`, una línea de apoyo |
| **Lienzo** | `bg-bg-section` `#F7F6FA` | Fondo de **todo** el contenido claro. Sin franjas alternas |
| **Contenedor** | `bg-surface` + `border-border` + `shadow-card` (`rounded-2xl`) | Toda tarjeta. Hover interactivo: `hover:border-primary/30 hover:shadow-hover` |
| **Pieza protagonista** | `bg-bg-dark` (+ rejilla, resplandor `bg-primary/30 blur-3xl`, `shadow-glow`, `ring-white/10` para el bloque grande) | Lo que pesa: encabezado de módulo o fase, el total de la inversión, el resultado de un autodiagnóstico, el caso destacado, el cierre. **Una por sección, como mucho** |
| **Tile de ícono oscuro** | `bg-bg-dark text-primary-light` (`rounded-xl`, `h-11 w-11`) | Ícono de un problema, rol o pago dentro de una tarjeta blanca |
| **Tile de ícono claro** | `bg-surface border-border text-primary shadow-sm` | Íconos de listas y requisitos |
| **Chip neutro** | `bg-bg-section text-text-muted ring-1 ring-inset ring-border` | Metadatos y etiquetas. Sobre el lienzo, dentro de una tarjeta blanca (si no, desaparece) |

| Color | Papel (y solo ese) |
|---|---|
| `primary` | **Guía y acción:** rótulo de sección, botones, hover de tarjeta, nodos activos, chip de lo contratado (`bg-primary text-white`) |
| `primary-light` | **"Esto importa":** notas y callouts (`bg-primary-light/40–60 text-primary-hover ring-1 ring-inset ring-primary/15`); sobre oscuro, íconos y cifras. Barras de pago en secuencia `primary-light → primary → primary-hover` |
| `success` | **Confirmado:** palomita (`CheckCircle2`), "Ya lo tenemos", chip de estado (`bg-success/15 text-success`). Nunca decora |
| `warning` / rojo | Solo alertas reales (no aparecen en el flujo normal de una propuesta) |
| `text-text-primary` / `secondary` / `muted` | Títulos y montos / párrafos / metadatos y números en `font-mono` |

**Encabezado de sección sobre el lienzo** (componente `Seccion` de la propuesta):
```tsx
<p className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
  <span className="tabular-nums">01</span>
  <span className="h-0.5 w-3 rounded-full bg-current" aria-hidden="true" /> El reto
</p>
<h2 className="mt-4 max-w-2xl font-display text-balance text-[28px] font-bold leading-[1.1] tracking-[-0.03em] text-text-primary sm:text-[44px]">…</h2>
<p className="mt-4 max-w-2xl text-pretty text-base leading-relaxed text-text-secondary sm:text-lg">…</p>
```
En Inicio y Servicios el mismo encabezado va centrado y con guiones a ambos lados, sin número.

**Cómo elegir el peso de una pieza:** ¿es lo que el lector debe recordar? → pieza protagonista oscura.
¿Agrupa información? → contenedor blanco. ¿Aclara o califica? → chip o callout violeta claro. ¿Confirma? → verde.
Si todo es oscuro nada destaca; si nada lo es, la página se ve plana.

**Regla de oro:** todos los neutros están tintados de violeta (`#15121F`, `#3E3A4F`, `#6F6A82`, `#EAE7F1`,
`#F7F6FA`). No mezcles grises de Tailwind (`gray-*`, `slate-*`) ni `#fff`/`#000` como color de texto o de superficie
(salvo `bg-surface` para tarjetas y `bg-deep` para el fondo de las ondas).

### Móvil (se diseña a 390 px; se verifica a 360 y 430)

La vista de celular **no es el escritorio apilado**: se compone aparte para que se sienta como una app.
Clase base = móvil; `sm:` (640) en adelante escala.

| Valor | Móvil | Desde `sm` |
|---|---|---|
| Margen lateral | `px-5` | `sm:px-6 lg:px-8` |
| Espacio entre secciones | `py-12` | `sm:py-24` |
| H1 de hero | `text-[32px]` (`min-[400px]:text-[34px]`) | `sm:text-6xl` |
| H2 de sección | `text-[28px]` | `sm:text-5xl` |
| Párrafo | `text-[15px]` (16 en formularios) | `sm:text-base/lg` |
| Texto mínimo | 12 px; rótulos en versalitas 11 px (solo una línea) | — |
| Objetivo táctil | **mínimo 44 px** (`min-h-11`/`h-11`) y 8 px entre ellos | — |
| Campos de formulario | `text-base` (16 px): con menos, iOS hace zoom al enfocar | `sm:text-sm` |
| Botón principal | ancho completo, `min-h-12` | `sm:w-auto` |

**Patrones (en vez de apilar tarjetas):**
- **Lista agrupada** (estilo ajustes de iOS): varias tarjetas de una misma idea → una sola tarjeta con filas separadas por
  `divide-y divide-border`, filas de ~60 px. En `sm+` vuelven a ser tarjetas sueltas en rejilla. Se usa en "¿Te identificas?",
  Preguntas frecuentes y módulos del caso.
- **Carrusel con snap**: contenido repetitivo con foto (`GaleriaAcordeon`, pasos del método) → `flex snap-x snap-mandatory
  overflow-x-auto`, tarjetas de ~84–86 % del ancho (la siguiente asoma) y **puntos** debajo. En `sm+`, el diseño de escritorio.
- **Ver todo**: listas largas (`ListaChecks`) muestran 4 elementos y "Ver todo (+n)"; bloques secundarios (`PlegableMovil`) van
  plegados tras una fila con chevron. En `sm+` se ven completos y sin botón.
- **Pestañas (≤ 3 opciones): control segmentado**, nunca píldoras que se deslizan: una pestaña oculta fuera de pantalla no se
  descubre y, al elegirla, la activa queda invisible. `grid grid-cols-3` con ícono arriba y nombre debajo (`min-h-[68px]`), la activa
  en `bg-primary text-white`; desde `sm`, la fila de píldoras de escritorio. Al cambiar de pestaña, si el control quedó arriba de la
  pantalla se vuelve a él (`scrollIntoView`), y el panel entra sin desenfoque en celular (`sm:motion-safe:animate-aparecer`).
  Con más de 3 opciones, usa lista o carrusel con snap (no pestañas).
- **Ficha clave-valor** como fila de ajustes: etiqueta a la izquierda, valor a la derecha (`flex justify-between`).
- **Hero**: la foto es un bloque propio arriba (`h-[40svh]`, funde hacia abajo) y el texto va **debajo**, nunca encima de la foto.
  La primera pantalla debe mostrar foto, título y el botón principal.

**Barra de acción inferior** (`src/ui/marketing/barra-movil.tsx`): sustituye al botón flotante de WhatsApp en celular. "Agendar
consulta" + WhatsApp en una barra de vidrio oscuro; aparece al salir del hero, se esconde cuando el footer entra en pantalla y
no se muestra en `/contacto`. Respeta `env(safe-area-inset-bottom)` (la raíz declara `viewport-fit=cover`). El botón flotante
redondo solo existe desde `sm`.

**Navbar en celular:** vidrio más opaco (el texto de debajo no debe transparentarse), botón de menú de 44 px y filas de menú de 48 px.
**Footer en celular:** Navegación y Contacto en dos columnas, Servicios a todo el ancho, enlaces de 44 px.

**Cómo verificar:** capturar cada página a 360, 390 y 430 px de ancho (CDP/Chrome headless), revisar que no haya desborde
horizontal (`scrollWidth == innerWidth`), que ningún objetivo táctil mida menos de 44 px y que la página no pase de ~8 pantallas.

---

## 3. Recetas de componentes

### Botón primario
```tsx
<button className="group inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-primary/25 transition-all hover:bg-primary-hover hover:shadow-xl active:scale-[0.98] disabled:pointer-events-none disabled:opacity-70">
  Texto <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
</button>
```
Variante énfasis: `bg-gradient-to-r from-primary to-primary-hover shadow-primary/30`.
CTA principal sobre fondo oscuro → usar **Botón especular** (abajo) con estas mismas clases.

### Botón secundario
- Sobre claro: `rounded-full bg-primary-light px-4 py-2 text-sm font-medium text-primary transition-all hover:bg-primary hover:text-white`
- Sobre oscuro: `rounded-full border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-medium text-white/85 backdrop-blur-sm transition-all hover:border-white/25 hover:bg-white/10 hover:text-white`
  (no `text-text-muted` sobre oscuro: no alcanza contraste 4.5:1).

### Íconos en botones
Un solo ícono **direccional al final** que dice qué va a pasar; el botón lleva `group`.
- Navega a otra página → `<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />`
- Baja dentro de la misma página (ancla) → `<ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />`
- Nada de íconos al inicio + al final en el mismo botón, ni chevrons (`ChevronRight`), ni íconos decorativos.

### Card
```tsx
<div className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-surface p-6 shadow-card transition-all hover:border-primary/30 hover:shadow-hover">
```
Card estática (sin hover): quita `group`, `transition-all` y los `hover:*`.

### Eyebrow pill
```tsx
<div className="inline-flex items-center gap-2 rounded-full bg-primary-light px-4 py-1.5 text-xs font-medium text-primary">
  Etiqueta
</div>
```

### Badge de estado
| Estado | Clases |
|---|---|
| Positivo (Publicado, Pagado, Exitoso) | `inline-flex items-center gap-1.5 rounded-full bg-success-light px-2.5 py-0.5 text-xs font-semibold text-success` |
| Pendiente / alerta | `... bg-warning/15 text-warning` |
| Neutro / borrador | `... bg-bg-section text-text-muted` |

### Icon tile
- Chico: `flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary-light to-primary/10 text-primary shadow-sm` — ícono `h-6 w-6`.
- Grande (timeline/paso): `flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-primary-hover shadow-lg shadow-primary/20` — ícono `h-7 w-7 text-white`.

### Input de formulario
```tsx
<div className="relative">
  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
    <User className="h-4 w-4 text-text-muted" />
  </div>
  <input
    name="campo"
    className="w-full rounded-lg border border-border py-2.5 pl-9 pr-3 text-sm text-text-primary placeholder-text-muted transition-all focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary-light"
  />
</div>
```
Error de campo/formulario: `rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-xs font-medium text-red-500`.

**Input sobre oscuro** (formulario de Contacto): etiqueta visible siempre (`mb-2 block text-xs font-medium
text-white/65`, nunca solo placeholder) +
`w-full rounded-lg border border-line-dark-strong bg-white/[0.04] py-3 pl-10 pr-3 text-sm text-white
placeholder-white/35 hover:border-white/25 focus:border-primary focus:ring-2 focus:ring-primary/30`.
Error sobre oscuro: `border-red-500/30 bg-red-500/10 text-red-300` con `role="alert"`.

### Lista con check
```tsx
<li className="flex items-center gap-1.5 text-xs text-text-secondary">
  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-success-light">
    <Check className="h-2.5 w-2.5 text-success" />
  </span>
  Texto
</li>
```

### Estado de éxito (post-envío)
```tsx
<div className="flex flex-col items-center rounded-2xl border border-success/20 bg-gradient-to-br from-surface to-success-light/30 px-6 py-12 text-center shadow-card">
  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-success text-white shadow-lg shadow-success/25">
    <CheckCircle className="h-10 w-10" />
  </div>
  {/* H3 + párrafo */}
</div>
```

### Tarjeta sobre oscuro
```tsx
<div className="rounded-2xl border border-line-dark bg-surface-dark p-6 transition-colors hover:border-line-dark-strong hover:bg-surface-dark-hover">
```
Sin `shadow-card` (las sombras no se ven sobre negro); para destacar una, `shadow-glow`.
Títulos `text-white`, cuerpo `text-white/65`, etiquetas `text-xs uppercase tracking-wider text-white/55`.

### Encabezado de sección sobre oscuro
Alineado a la izquierda, sin pill: etiqueta con guion violeta + H2 grande + párrafo.
```tsx
<p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-white/55">
  <span className="h-px w-8 bg-primary" /> Etiqueta
</p>
<h2 className="mt-5 text-balance text-[32px] font-bold leading-[1.1] tracking-[-0.03em] text-white sm:text-5xl">…</h2>
<p className="mt-5 text-pretty text-base leading-relaxed text-white/65 sm:text-lg">…</p>
```
Ritmo de un bloque oscuro dentro de una pieza protagonista (heros internos y bloques "Conoce más"): `relative overflow-hidden bg-bg-dark py-24 sm:py-32` + la rejilla sutil de
"Decoración" con `[mask-image:radial-gradient(ellipse_at_X%_Y%,black_5%,transparent_60%)]` (varía X/Y por
sección para que no se repita) + un blob `bg-primary/10 blur-3xl`. Si la sección tiene un bloque `sticky`, usa
`overflow-clip` en lugar de `overflow-hidden` (hidden crea un contenedor de scroll y rompe el sticky). Listas: `divide-y divide-line-dark border-y border-line-dark`
con numeración `font-mono text-primary-light/60` (`01`, `02`…).

### Tarjeta foco (`src/ui/primitivos/tarjeta-foco.tsx`)
Tarjeta sobre oscuro con un foco violeta que sigue al puntero (solo CSS). Jerarquía dentro de la
tarjeta: mini ilustración de interfaz (o ícono) → número `01` → **nombre de lo que ofreces** (lo más
grande) → descripción → lista → enlace. Nada de lemas en mayúsculas por encima del título. Íconos y checks en `text-primary-light`
(el verde queda para estados). Para ofertas del mismo peso, tarjetas iguales en fila (`md:grid-cols-3`).
Enlace de la tarjeta = **píldora**: botón secundario sobre oscuro que se tiñe con el hover de la tarjeta
(`group-hover:border-primary/50 group-hover:bg-primary/15`) y se llena al pasar sobre ella
(`hover:!bg-primary hover:!border-primary`); usa `group/enlace` para animar su propia flecha.

### Mini ilustraciones de interfaz (`src/ui/marketing/home/ilustraciones-servicios.tsx`)
Para que una tarjeta **muestre** lo que ofrece en lugar de solo decirlo: una mini UI en un marco
`h-40 rounded-xl border border-line-dark bg-bg-deep/40`, con barras en degradado `primary-hover → primary`.
El color extra entra **solo como estado** (verde = en línea, ámbar = reabastecer); nunca colores por
industria. Se animan con `group-hover` de la tarjeta, siempre bajo `motion-safe:`, y llevan `aria-hidden`.
Datos genéricos, nunca de clientes reales.

### Galería en acordeón (`src/ui/primitivos/galeria-acordeon.tsx`)
Adaptada de React Bits `AccordionGallery`, **sin GSAP** (transiciones CSS). Paneles de fotos que se
abren con hover (mouse), toque o flechas del teclado; los cerrados van en gris y oscurecidos, así las
fotos de clientes con colores propios (naranjas, rojos) no compiten con la paleta hasta que se abren.
Uso: casos de éxito con 3–5 fotos reales. Fotos en `public/clientes/<cliente>/` como WebP sin metadatos.
Mockups de apps móviles (PNG/WebP con el teléfono y fondo transparente): `ajuste: "contener"` — se
muestran completos y centrados sobre un resplandor violeta, sin recortar.

### Método sobre el lienzo (`home/process.tsx`)
Dos columnas en escritorio: a la izquierda, título fijo (`lg:sticky`) con barra de progreso y lista de los cinco
pasos (el activo = fila `bg-surface shadow-card`, los hechos con palomita violeta); a la derecha, una tarjeta
blanca (`rounded-3xl`) por paso con ícono, título, párrafo y una foto con la insignia "Lo que recibes".
La tarjeta activa lleva `border-primary` y el nodo se llena de `primary`. En móvil, una línea vertical une los pasos.

### Preguntas frecuentes sobre el lienzo (`faq/index.tsx`)
Encabezado centrado y rejilla de dos columnas de tarjetas blancas (`rounded-2xl border-border shadow-card`); cada
pregunta abre por separado. Botón con `aria-expanded`/`aria-controls`; ícono `+` en círculo que rota 45° a `×` y se llena de `primary`
al abrir (la tarjeta abierta toma `border-primary/30 shadow-hover`). Respuesta con transición `grid-rows-[0fr] → [1fr]` e
`inert` mientras está cerrada. La primera pregunta abre por defecto.

### CTA final (`src/ui/marketing/cta-final.tsx`, `<CTAFinal />` con textos por página)
El sitio cierra como abrió: una **pieza protagonista oscura** (`rounded-3xl border-line-dark bg-bg-deep`) sobre
el lienzo claro (`bg-bg-section`), con las ondas de marca como eco del hero (`OndasGradiente` + centro
oscurecido para leer), filo de luz violeta arriba, etiqueta centrada con guiones, H2 `font-hero` de 60 px,
botón primario con degradado y una línea de confianza (`text-white/55`). Un solo CTA. Después va el footer oscuro.

### Footer (`src/ui/marketing/footer/index.tsx`)
Oscuro (`bg-dark`) en todas las páginas: filo de luz violeta arriba, logo + promesa + enlace
"Agendar consulta", columnas Navegación / Servicios / Contacto, barra inferior con © "BR TECH
Digital Systems" y redes como botón-ícono redondo. Sin marca de agua.
**No exponer correos personales**: el contacto va siempre al formulario (`/contacto`).

### Superficie de vidrio (`src/ui/primitivos/glass-surface.tsx`)
"Liquid glass" adaptado de React Bits. Refracción SVG en Chrome/Edge; vidrio esmerilado en Safari/Firefox.
```tsx
<GlassSurface borderRadius={28} tint="21 17 39" tintOpacity={0.4} saturation={1.5}>…</GlassSurface>
```
- `tint` = canales RGB de un token (hoy solo `bg-dark` → `"21 17 39"`). Texto encima siempre blanco.
- Uso actual: **solo el navbar**. Necesita contenido detrás para lucir; no lo pongas sobre fondos lisos.

### Botón especular (`src/ui/primitivos/boton-especular.tsx`)
Reflejo WebGL en el borde que sigue al puntero (React Bits `SpecularButton`). Acepta `href` (→ `<Link>`).
```tsx
<BotonEspecular href="/contacto" className="…clases de botón primario…">Agendar</BotonEspecular>
```
- **Solo CTA principales sobre fondo oscuro o morado**, máximo 3 por página (cada uno es un contexto WebGL).
- Sobre botón blanco pasar `baseColor="#F1EBFF"` (`primary-light`).

### Velo oscuro (`src/ui/primitivos/velo-oscuro.tsx`)
Fondo animado WebGL (React Bits `DarkVeil`) con colores originales (`hueShift={0}`), sobre `bg-bg-deep`.
```tsx
<section className="relative overflow-hidden bg-bg-deep">
  <div className="absolute inset-0"><VeloOscuro hueShift={0} /></div>
  <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg-deep" />
  <div className="relative …">contenido</div>
</section>
```
- **Exclusivo del hero de Inicio** y, como excepción, del hero del Diagnóstico de tu proyecto
  (`/d/[slug]`, pieza de venta que debe impresionar al abrirse). Heros internos usan `bg-bg-dark` + grid sutil.

### Entrada escalonada
`motion-safe:animate-aparecer` (keyframe en `globals.css`) + `style={{ animationDelay: "120ms" }}` en pasos
de 120 ms: badge → H1 → párrafo → botones. Solo en heros.

### Decoración (opcional, no abusar)
- Blob: `absolute -left-32 -top-32 h-96 w-96 rounded-full bg-primary/10 blur-3xl`
- Grid sutil sobre fondo oscuro:
  `absolute inset-0 bg-[linear-gradient(rgba(120,54,226,0.07)_1px,transparent_1px),linear-gradient(90deg,rgba(120,54,226,0.07)_1px,transparent_1px)] bg-[size:64px_64px]`
- Siempre dentro de un contenedor `relative overflow-hidden`; el contenido va en un hijo `relative`.

---

## 4. Iconografía

- Librería única: **`lucide-react`**.
- Tamaños: `h-3.5 w-3.5` (dentro de pills), `h-4 w-4` (inline con texto / botones), `h-5 w-5` (acciones), `h-6 w-6` (icon tile chico), `h-7 w-7` (icon tile grande).
- Color: hereda con `text-*`. Ícono decorativo → `aria-hidden`; ícono con significado → dale `aria-label` al contenedor.

---

## 5. Aplicación a features nuevas

### Ticket público de servicio (`/t/[slug]`)
Usa el expediente descrito en **Recibo**, abajo. Moneda con
`Intl.NumberFormat("es-MX", { style: "currency", currency })`.

### Diagnóstico de tu proyecto (`/d/[slug]`, `src/ui/levantamientos/diagnostico.tsx`)
- Mismo lenguaje que el ticket: **hero oscuro** (`bg-dark` + rejilla + resplandor, H1 = nombre del
  proyecto con la última palabra en degradado) y **cuerpo claro** (`bg-section`) con tarjetas
  blancas (`surface` + `border` + `shadow-card`). La ficha del proyecto es una tarjeta blanca con
  filo violeta montada sobre el hero (`-mt-20`), como el documento del ticket.
- Secciones numeradas `01…` (etiqueta con guion violeta + H2 `text-text-primary`) que **solo
  aparecen si tienen información**.
- Acentos oscuros puntuales para que no se vea plano: encabezado de cada flujo, el bloque "Lo que
  el sistema entregará" y la columna "Imprescindible" (`bg-dark` + rejilla + `shadow-glow`).
- "Punto de dolor" y fechas críticas en `border-warning/30 bg-warning/10` (ámbar = alerta).
- Cierra con `<CTAFinal>` oscuro apuntando a WhatsApp (`href`, `nota`).
- **Capa de impacto** (`efectos-diagnostico.tsx`): hero a pantalla completa con el velo, cifras
  en vidrio que se cuentan solas (`Contador`, solo datos capturados), resumen ejecutivo generado
  de la captura, barra de progreso de lectura, índice lateral de puntos (`xl`) y aparición de cada
  sección al hacer scroll (`Revelar`). Encabezados con número gigante en contorno a la derecha.
  Todo respeta `prefers-reduced-motion`.

### Recibo (`/t/[slug]`, `src/ui/tickets/recibo/` y `entrada/`)
Abre con la entrada del diafragma (`entrada-recibo.tsx`, 2.9 s): las aspas del símbolo llegan, encajan con destellos, el
hueco se abre y la cámara entra hasta mostrar la página. Sale una vez por recibo en cada dispositivo, se puede saltar y no
aparece con movimiento reducido ni al imprimir. La ilustración arranca cuando termina la entrada.
El símbolo vive en SVG (`src/ui/marca/`) y es el mismo dibujo en la entrada, la portada, el membrete impreso y la vista previa.

- **Portada** (`PortadaExpediente`): material de tarjeta bancaria, sin ondas: degradado
  `#2A1670 → bg-dark → #24145A`, luz radial, líneas diagonales y velo inferior (`.exp-portada`, `.exp-velo`).
  Marca y "Descargar comprobante" arriba; saludo `font-hero` de `clamp(56px, 8vw, 104px)` con
  `TextoDesenfocado`, apoyo y metadatos de equipo, fecha y entrega. Texto a la izquierda e ilustración 3D
  sobre luz suave a la derecha desde `lg`; apilados en móvil.
- **Cuerpo:** lienzo `bg-section`, contenedor de hasta 1120 px (`.exp-contenedor`), montado 120 px sobre
  la portada. Rejilla `lg:grid-cols-[minmax(0,1fr)_372px]` con `gap-7`; columna lateral `sticky top-6`
  desde `lg`, antes del expediente en móvil (`order-first`). Cierra con "Conoce más" oscuro y luz del cursor
  sobre la cuadrícula.
- **Expediente** (`ExpedienteServicio`): tarjeta blanca con borde de luz que recorre la orilla cada 9 s
  (`.exp-con-luz`, `--exp-a`). Título, subtítulo y folio solo si hay historia. Hasta tres pasos con los textos
  reales de problema, diagnóstico y trabajo; se omiten los vacíos. En ensamble cambian los títulos; en solo
  diagnóstico el último es "Lo que sigue" y usa recomendaciones si falta trabajo. Riel y nodos se activan
  al hacer scroll; chips violeta de trabajo y ámbar para la pieza con falla.
- **Conceptos y cuentas:** concepto, detalle, cantidad, precio e importe; en móvil solo concepto e importe.
  "Pieza nueva" en verde para clase `pieza`, resplandor al pasar el cursor y `Contador` en los importes.
  Subtotal, impuesto si > 0 y total `font-hero` de 28 px en `text-text-primary`. Recomendaciones debajo:
  ícono `Lightbulb` y "Para que dure: …". Sin historia, se conservan conceptos, cuentas y recomendaciones.
- **Columna lateral:** `ResumenCuenta` oscuro con rosetas deterministas (guilloché), estado, total
  `font-hero` de 48 px (símbolo y centavos pequeños), monto en letra si existe y desglose de mano de obra
  ("Diagnóstico" si es solo diagnóstico), piezas e impuesto cuando > 0. Pendiente: `ComoPagar`, tarjeta
  bancaria que se inclina con el cursor, CLABE/monto/concepto copiables con aviso y envío de comprobante
  por WhatsApp. Sin datos bancarios: "Pedir datos de pago". Pagado: `PagoRecibido` y `SelloPagado`
  `success` en el resumen, con caída una sola vez por folio y dispositivo. Cierra con `AyudaWhatsApp`.
- **Garantía** (`TarjetaGarantia`): con días > 0, medalla holográfica reactiva al cursor, nota o texto por
  defecto, barra de días restantes y vigencia desde la fecha de servicio (fechas civiles de México).
  Vencida: barra vacía y fecha de vencimiento. Días nulos/0 con nota: tarjeta sencilla con escudo;
  sin nota no sale. En solo diagnóstico no se muestra ninguna garantía.
- **Impresión:** "Descargar comprobante" abre la impresión del navegador. Membrete, datos, todos los pasos
  disponibles, tabla completa, cuentas, resumen y garantía en texto; fondos planos y colores exactos
  (`print-color-adjust: exact`). Oculta entrada, ilustración, decoraciones, cómo pagar, ayuda y "Conoce más";
  desactiva animaciones. Reglas `.exp-*` en `globals.css`.

Datos de pago solo en entorno (`PAGO_BANCO`, `PAGO_TITULAR`, `PAGO_CLABE`). La vista previa (`opengraph-image.tsx`) no
lleva monto, folio ni apellidos, y usa Poppins porque `ImageResponse` no lee woff2 y la licencia de Clash prohíbe convertirla.

#### Ilustración del servicio

`derivarEscena` (`src/modules/tickets/application/escena-servicio.ts`) es pura y compartida por el recibo
y la vista previa del panel. Reglas, en orden:

- **Solo diagnóstico:** hay conceptos y todos son `diagnostico`. **Ensamble:** categoría `pc` con algún
  concepto `ensamble`; cuenta los conceptos `pieza`, sin sumar cantidades.
- **Pieza protagonista:** primer concepto `pieza` compatible con la categoría y con imagen suelta
  (`disco | ram | bateria | ventilador | fuente`); en ensamble no hay protagonista.
- **Interior:** `otro` → `null` (símbolo BR TECH y pastilla genérica). En las demás categorías:
  ensamble → solo diagnóstico → pieza protagonista → mantenimiento → `null`.
- **Pantalla**, independiente del interior: sistema y programas → `sistema_y_programas`; solo sistema →
  `sistema`; solo programas → `programas`; ninguno → `logo`. Usa el primer sistema y hasta tres programas
  en orden; `totalProgramas` conserva el total.
- **Clase principal** para los textos: ensamble → solo diagnóstico → cualquier concepto `pieza` →
  mantenimiento → sistema → programa → `otro` (incluye mano de obra).
- **Etiquetas y falla:** `etiquetaDe` prefiere la etiqueta capturada; si falta, quita prefijos de instalación
  o activación en sistema/programa. Recorta a 24 caracteres con «…». La pieza usa esa etiqueta como nueva y
  `piezaAnterior` o un texto por defecto como anterior; `falla` viene del primer diagnóstico (si es nula,
  la ilustración marca la placa).
- **Chips:** sin mano de obra ni diagnóstico, únicos y hasta seis; en solo diagnóstico, vacíos.
  En ensamble: número de piezas, "Armado y pruebas" y etiquetas de sistema/programas.

Componentes en `recibo/ilustracion/`: SVG de 520 × 400 con imágenes WebP, guías, marcas, pastillas y efectos;
pantalla local de 300 × 180 en una capa HTML con `matrix3d`, escalada con `ResizeObserver`. Pieza compara
antes/nuevo; mantenimiento muestra limpieza y polvo; diagnóstico escanea y marca la falla en ámbar;
ensamble anima las seis piezas de `ORDEN_ENSAMBLE`, muestra la PC completa y después activa la pantalla.
Partículas deterministas. CSS y animaciones con prefijo `ilus-` en `globals.css`; `Activador` espera
`brtech:entrada-fin` (`siempre` en el panel). Con movimiento reducido o sin JavaScript se muestra el estado
final sin capas transitorias; al imprimir se oculta la ilustración.

**Imágenes y calibración** (`recibo/ilustracion/geometria.ts`):

1. Archivos de producción: `public/recibo/3d/*.webp` (18 actuales, con transparencia), servidos desde
   `/recibo/3d/`. Los PNG de `marketing/maquetas/recibo/3d/` son originales de trabajo, locales y fuera de git.
2. Mantener el formato cuadrado de 1254 × 1254 (`LADO_ORIGINAL`). Medir la caja del objeto visible sin
   márgenes transparentes: `[x0, y0, x1, y1]` en píxeles de la imagen original; registrarla en `CAJAS` y
   el nombre en `NombreImagen`. `encajar` conserva la proporción, centra esa caja en `destino` y transforma puntos.
3. Para una base, medir las esquinas de pantalla en orden superior izquierda, superior derecha, inferior
   derecha e inferior izquierda, y los puntos de zona de cada pieza, en esos mismos píxeles originales.
   Registrar en `BASES_3D` junto con `destino` y posiciones de tarjetas/pastilla (estas sí, en el lienzo).
   `encajar(...).punto` convierte al lienzo y `homografia` proyecta la pantalla local.
4. Para piezas sueltas, registrar el par nueva/anterior en `PIEZAS_3D`; para ensamble, `ENSAMBLE_3D`.
   Verificar archivo y zonas con `geometria.test.ts`, y combinaciones de escenas con `ilustracion.test.ts`.

### Propuesta (`/p/[slug]`, `src/ui/proyectos/propuesta.tsx`)
Es la **implementación de referencia** de §2: portada oscura con ondas (texto a la izquierda, foto fundida a la
derecha), cuerpo en lienzo `bg-section` con secciones numeradas `01…` (`Seccion`) y tarjetas `TARJETA`
(`rounded-2xl border-border bg-surface shadow-card`). Piezas oscuras: encabezado de cada grupo de módulos y de fase,
el total de la inversión (rejilla + resplandor + `shadow-glow`) y el footer. Violeta contenido, verde solo para
palomitas y estados. Si una pantalla nueva se parece a un documento, empieza copiando su estructura.

### Panel de captura (`/panel/...`)
- Fondo `bg-bg-section`, contenido en cards `bg-surface`.
- Filas de ítems dinámicas usando la **receta de Input**; total en vivo con la tipografía de "Monto grande".
- Acciones: "Guardar borrador" = botón secundario; "Publicar" = botón primario.
- Captura en reunión (levantamientos): secciones plegables con número/check de completitud,
  barra fija con progreso segmentado e indicador de guardado automático. Inputs `text-base
  sm:text-sm` (con 14 px iOS hace zoom al enfocar); opciones de catálogo como chips táctiles.

### Impresión / PDF
```css
@media print {
  /* ocultar nav, footer, botones y bloque "Conoce más" */
  .no-print { display: none !important; }
  /* forzar colores planos y quitar sombras */
}
```
Marca los elementos no imprimibles con `className="no-print"`.

---

## 6. Reglas

1. Un solo acento: `primary`. El verde/ámbar son **solo** semánticos (estado), no decorativos.
2. Cards siempre `bg-surface` + `border-border`; nunca cards sin borde sobre fondo blanco.
3. Radios: botón y pill `rounded-full`, input `rounded-lg`, contenedor `rounded-2xl`. Nada intermedio.
4. Texto: jerarquía `text-primary` → `text-secondary` → `text-muted`. No usar negro puro ni grises de Tailwind sueltos.
   Sobre oscuro: `text-white`, `text-white/85`, `text-white/75`, `text-white/55` (metadatos). El negro puro
   solo existe como fondo (`bg-deep`), nunca como color de texto.
5. Interacciones simples: `transition-all` (o `transition-colors`) con la duración por defecto. Duraciones
   propias solo en los primitivos de movimiento (vidrio, velo, navbar al hacer scroll, menú móvil).
6. Móvil primero: clase base = móvil, `sm:`/`md:`/`lg:` para escalar.
7. Copys en español, tono formal-cercano. Montos con separador de miles y símbolo `$` + `MXN` cuando haya ambigüedad.
8. Movimiento: todo efecto animado respeta `prefers-reduced-motion` (`motion-safe:` en CSS; los primitivos
   WebGL ya lo detectan). Los efectos WebGL se pausan fuera de pantalla.
