# Guía: datos de pago con número de tarjeta

## Objetivo

Hoy el recibo (`/t/[slug]`, sección "Cómo pagar") solo muestra datos de pago si hay una CLABE válida en el entorno.
Se quiere poder configurar **un número de tarjeta de débito (16 dígitos)** en su lugar. Con eso, la sección pasa de
"Cómo pagar / Pedir datos de pago" a "Paga por transferencia" con la tarjeta del banco.

## Decisiones cerradas

- Variable nueva opcional `PAGO_TARJETA` en `src/modules/shared/infrastructure/config/env.ts` (junto a `PAGO_CLABE`) y
  en `.env.example` (vacía, sin valores reales: **el repo es público**).
- Dominio: `src/modules/tickets/domain/tarjeta.ts` con `esTarjetaValida(texto: string): boolean` — exactamente 16
  dígitos y Luhn válido. Pruebas en `tarjeta.test.ts` (válida, Luhn incorrecto, largo incorrecto, con letras). Usa
  números de prueba inventados (p. ej. `4111111111111111`), nunca reales.
- `DatosPagoDTO` (`application/dtos.ts`) cambia a:
  ```ts
  export interface DatosPagoDTO {
    banco: string
    titular: string
    cuenta: { tipo: "clabe" | "tarjeta"; numero: string }
  }
  ```
- `obtenerDatosPago` (`infrastructure/datos-pago-env.ts`): lee `PAGO_CLABE` y `PAGO_TARJETA`. Se quitan espacios
  internos de la tarjeta (`replace(/\s/g, "")`) antes de validar. Si hay CLABE válida se usa la CLABE; si no, la
  tarjeta válida; si ninguna, `null`. Un valor presente pero inválido se registra con `console.error` sin incluir el
  número (como ya se hace con la CLABE) y se ignora. Banco y titular siguen siendo obligatorios.
- `tarjeta-banco.tsx`: según `cuenta.tipo`:
  - CLABE: igual que hoy (etiqueta "CLABE interbancaria", agrupación 3-3-11-1, botón copiar "CLABE").
  - Tarjeta: etiqueta "Tarjeta de débito", número agrupado de 4 en 4 (`4111 1111 1111 1111`), botón copiar con
    `etiqueta="Número de tarjeta"` y `aviso="Número copiado"`; se copia sin espacios.
- `como-pagar.tsx`: texto bajo el título según tipo: CLABE → "Copia los datos y transfiere desde tu banco." (igual);
  tarjeta → "Copia el número y transfiere o deposita desde tu banco." Lo demás igual.

## Pruebas

- Actualizar `datos-pago-env.test.ts`: CLABE sola, tarjeta sola, ambas (gana CLABE), tarjeta inválida → `null` con
  error que no contiene el número, tarjeta con espacios se normaliza.
- Actualizar `recibo.test.ts` (y cualquier otro que construya `DatosPagoDTO`) a la forma nueva; si renderiza la
  tarjeta, cubrir ambos tipos.

## No tocar

- Git. `.env.local` (lo edita Claude). Sin dependencias nuevas. Nada fuera de estos archivos y sus pruebas.

## Verificación y cierre

`npx tsc --noEmit`, `npx eslint src`, `npm test`. Termina con: archivos cambiados, decisiones no cubiertas por la
guía y pruebas corridas con su resultado.
