# Guía: plataforma del equipo (Windows / macOS) en tickets

## Objetivo

En la captura del ticket (`/panel`) se elige además si el equipo es **Windows** o **macOS**. Si es macOS y la pantalla
de la ilustración está en modo `"sistema"` (se instaló sistema sin programas), en lugar de los 3 recuadros vacíos bajo
"<sistema> listo" se dibuja el **logo de la manzana en negro**.

## Decisiones cerradas

- Nuevo tipo de dominio en `src/modules/tickets/domain/clasificacion.ts`:
  ```ts
  export const PLATAFORMAS_EQUIPO = ["windows", "macos"] as const
  export type PlataformaEquipo = (typeof PLATAFORMAS_EQUIPO)[number]
  export const ETIQUETA_PLATAFORMA: Record<PlataformaEquipo, string> = { windows: "Windows", macos: "macOS" }
  export const esPlataformaEquipo = (v: string): v is PlataformaEquipo => ...
  ```
- Es independiente de la categoría (una iMac es "todo en uno" + macOS; una Mac mini es "PC" + macOS). Sin
  restricciones cruzadas con piezas ni clases.
- Valor por defecto: `"windows"` (tickets existentes y nuevos).
- Columna nueva `service_ticket.equipo_plataforma text NOT NULL DEFAULT 'windows' CHECK (equipo_plataforma IN ('windows','macos'))`.

## Pasos en orden

1. **Migración** `src/modules/shared/infrastructure/db/migrations/1791244800000_ticket-plataforma.js`, mismo estilo que
   `1791158400000_ticket-clasificacion.js` (`pgm.sql`, con `down` que hace `DROP COLUMN`). Además en `up`, clasificar
   los existentes: `UPDATE service_ticket SET equipo_plataforma = 'macos' WHERE equipo_tipo ~* '(mac|imac|macbook)'`.
   No correrla.
2. **Dominio** (`domain/ticket.ts`): `DatosEquipo.plataforma: PlataformaEquipo`; prop `equipoPlataforma`; validarla
   como la categoría (`DatosInvalidos("La plataforma del equipo no es válida")`) al crear y en
   `actualizarEquipoYConceptos`; el getter `equipo` devuelve también `plataforma`. Revisar `restaurar`/snapshot si existen.
3. **Aplicación**: `entrada.ts` → `equipo.plataforma?: string` (opcional; si falta, `"windows"`); `ensamblado.ts` →
   `parsearPlataforma(valor: string | undefined)`; usarlo en `crear-ticket.ts` y `actualizar-ticket.ts`.
   `dtos.ts` → `equipo.plataforma` en el DTO que lleva `equipo`, y `derivarEscena` recibe la plataforma.
4. **Escena** (`application/escena-servicio.ts`): `derivarEscena(categoria, items, plataforma: PlataformaEquipo = "windows")`
   y `EscenaServicio.plataforma: PlataformaEquipo`. No cambia ninguna otra regla.
5. **Infraestructura**: `mapa-ticket.ts` (fila `equipo_plataforma`, con caída a `"windows"` si no es válida) y
   `repositorio-tickets-postgres.ts` (SELECT, INSERT y `ON CONFLICT ... DO UPDATE`, igual que `equipo_categoria`).
   Actualizar los dobles en memoria de `src/testing/dobles.ts` si hace falta.
6. **Formulario** (`src/ui/tickets/formulario-ticket.tsx`): en la sección "Equipo", debajo del fieldset "Tipo de
   equipo *", otro fieldset "Sistema del equipo" con dos botones-pastilla `Windows` / `macOS` con el mismo estilo y
   `aria-pressed` que los de categoría. Estado inicial `inicial?.equipo.plataforma ?? "windows"`. Se envía en
   `datos.equipo.plataforma` y se pasa a `derivarEscena(categoria, conceptos, plataforma)` para la vista previa.
7. **Plantillas rápidas** (`src/ui/tickets/plantillas-concepto.ts`): campo opcional
   `plataformas?: readonly PlataformaEquipo[]` (ausente = ambas). "Windows 11" → `plataformas: ["windows"]`. Nueva
   plantilla después de ella: `{ nombre: "macOS", concepto: "Instalación de macOS", clase: "sistema", pieza: null,
   categorias: CATEGORIAS_EQUIPO, plataformas: ["macos"] }`. El filtro del formulario respeta ambos campos.
8. **Ilustración** (`src/ui/tickets/recibo/ilustracion/escena-pantalla.tsx`): en la rama `modo === "sistema"`, si
   `escena.plataforma === "macos"`, en lugar de los 3 `rect` dibujar, dentro del mismo `<g className="ilus-etq">` con
   el mismo `animationDelay`, la manzana centrada en `cx`, con su parte superior en `cy + 10` y alto ≈ `34 * k`:
   ```tsx
   <svg x={cx - tamManzana / 2} y={cy + 10} width={tamManzana} height={tamManzana} viewBox="0 0 24 24" aria-hidden="true">
     <path d={MANZANA} fill="#000" stroke="rgba(241,235,255,.45)" strokeWidth=".5" />
   </svg>
   ```
   El trazo claro fino es para que el negro se lea sobre la pantalla oscura. Constante del path (24×24):
   ```ts
   const MANZANA = "M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"
   ```
   Windows y los demás modos no cambian.
9. **Panel**: ninguna otra pantalla cambia.

## Pruebas

- `escena-servicio.test.ts`: la plataforma por defecto es `"windows"` y se propaga `"macos"`.
- `ticket.test.ts`: plataforma inválida lanza `DatosInvalidos`; se guarda y actualiza.
- `mapa-ticket.test.ts`: fila con `equipo_plataforma` inválida cae a `"windows"`.
- `plantillas-concepto.test.ts` / `formulario-ticket.test.ts` si cubren el filtro: "Windows 11" no aparece con macOS
  y "macOS" no aparece con Windows.
- Ajustar `postgres.integration.test.ts` si construye filas a mano (no correrlo).

## Criterios de aceptación

- `npx tsc --noEmit`, `npm run lint` y `npm test` pasan.
- Ticket de macOS con solo "Instalación de macOS" → la vista previa muestra "<sistema> listo" y la manzana negra; con
  Windows siguen los 3 recuadros.

## No tocar

- Git (nada de commit, checkout, etc.). No correr migraciones ni pruebas con base de datos.
- Ningún otro archivo de la ilustración, ni `geometria.ts`, ni tokens de diseño. Sin dependencias nuevas.

## Al terminar

Resumen: archivos cambiados, decisiones no cubiertas por la guía y pruebas corridas con su resultado.
