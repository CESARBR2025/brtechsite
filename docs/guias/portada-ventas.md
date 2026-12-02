# Guía: portada nueva que vende (maqueta clara → Next, prospectos y agenda)

La portada aprobada es `marketing/maquetas/portadas/clara.html` (HTML + CSS + JS sueltos). Esta guía la lleva a Next y
le agrega lo que le falta para vender: que cada contacto llegue al panel como **prospecto** y que el visitante pueda
**agendar una consulta** en los horarios reales de César.

Se trabaja **por fases**. Cada encargo indica qué fase hacer: no adelantes trabajo de otra fase.

## Decisiones cerradas (todas las fases)

- La portada nueva vive en su propio grupo de rutas `src/app/(portada)/` con su propio layout. `/` se **mueve** de
  `(marketing)` a `(portada)`. Servicios, Contacto, Proyectos y Privacidad siguen con el layout viejo por ahora.
- La maqueta oscura (`oscura.html`) no se usa. No se copia nada de la clase `.oscura`, del enlace `.version` ni del
  modo `?captura`.
- Tipografía: títulos `"Helvetica Neue"`, texto `-apple-system / SF Pro Text`, con **Inter** (`next/font/google`, no es
  dependencia nueva) como respaldo para Windows y Android. Inter se carga solo en el layout de `(portada)`.
- Estilos: **CSS Module** portado de la maqueta (`src/ui/portada/portada.module.css`), no Tailwind. Se copian valores
  tal cual (colores, radios, tamaños, animaciones); no se inventan tokens.
- Horario de consultas (zona `America/Mexico_City`, espacios de 30 min):
  lunes a viernes 16:30–19:00 (16:30, 17:00, 17:30, 18:00, 18:30) y sábado 9:00–13:00 (9:00 … 12:30).
- Promesa pública: «Te respondemos en menos de 24 horas hábiles». Se quita el horario fijo «L–V 9:00–18:00».
- Modalidad de la consulta: la elige el cliente, `videollamada` o `llamada`.
- Al cliente no se le manda correo (el remitente de Resend de pruebas solo entrega al dueño). César confirma por
  WhatsApp desde el panel. El aviso a César es por correo (Resend, `CONTACT_TO_EMAIL`).
- Nada de datos inventados: el testimonio de Parrilla Norteña sigue pendiente, así que **la sección «Lo dicen ellos» no
  se muestra** en producción hasta tener la cita real (el componente queda listo y se activa con datos).

---

## Fase 1 — Portada en Next

### Archivos

```
src/app/(portada)/layout.tsx         Nav, pie, globito "Habla con César", <Analitica />, Inter
src/app/(portada)/page.tsx           La portada (se mueve desde (marketing)/page.tsx: mismas metadatos y JSON-LD)
src/ui/portada/portada.module.css    CSS de clara.html portado
src/ui/portada/nav.tsx
src/ui/portada/pie.tsx
src/ui/portada/hero.tsx              header.portada + section.bajo
src/ui/portada/paneles.tsx           los 4 paneles de servicio (id="servicios")
src/ui/portada/trabajo-reciente.tsx  carrusel (id="trabajo") + tarjeta "¿Tu negocio es el siguiente?"
src/ui/portada/carrusel.tsx          "use client": flechas que avanzan una tarjeta y se apagan en los extremos
src/ui/portada/te-suena.tsx          "use client": autodiagnóstico
src/ui/portada/solo-en-brtech.tsx    mosaico de garantías (id="metodo")
src/ui/portada/testimonio.tsx        recibe `testimonio: Testimonio | null`; con null no renderiza nada
src/ui/portada/preguntas.tsx         acordeón con <details> (id="preguntas")
src/ui/portada/cierre.tsx            "Platiquemos de tu operación." (id="contacto")
src/ui/portada/especialista.tsx      "use client": globito que se asoma una vez al ver #trabajo
src/ui/portada/revela.tsx            "use client": <ActivadorRevela /> corre el IntersectionObserver de .revela/.panel
src/ui/portada/datos.ts              textos de paneles, tarjetas, garantías, preguntas y testimonio (null)
src/modules/prospectos/domain/dolores.ts   catálogo de dolores (ver abajo); lo usan la portada y, en la fase 2, el dominio
public/portada/...                   imágenes de la maqueta
```

Los componentes se escriben como **Server Components** salvo los marcados `"use client"`. El JS de la maqueta se reparte
así: flechas → `carrusel.tsx`; ¿Te suena? → `te-suena.tsx`; globito → `especialista.tsx`; aparición escalonada →
`revela.tsx`. Respeta `prefers-reduced-motion` igual que la maqueta.

### Catálogo de dolores (`src/modules/prospectos/domain/dolores.ts`)

Constantes puras, sin imports de infraestructura:

```ts
export const DOLORES = [
  { id: "corte-caja",  titulo: "El corte de caja no cuadra.", solucion: "…", mensaje: "…" },
  { id: "faltantes",   titulo: "Me entero de que se acabó algo cuando el cliente lo pide.", … },
  { id: "dispersion",  titulo: "Mi operación vive en WhatsApp, Excel y libretas.", … },
  { id: "dependencia", titulo: "Si yo no estoy, el negocio no avanza.", … },
  { id: "mermas",      titulo: "Se pierde producto y nadie responde por él.", … },
  { id: "ganancia",    titulo: "Vendo, pero no sé cuánto gano realmente.", … },
] as const
export type IdDolor = (typeof DOLORES)[number]["id"]
export const esIdDolor = (v: string): v is IdDolor => …
```

`solucion` y `mensaje` se copian **literalmente** de la maqueta (`data-mensaje` de cada `.dolor`).

### Imágenes

- Copia a `public/portada/` (mismas subcarpetas) solo las que usa `clara.html`:
  `brtech-horizontal-oscuro.svg`, `cesar.png`, `clientes/tio-beto.webp`, `dispositivos/{ipad-cierre,macbook-cocina,monitor-camionetas}.webp`,
  `primera-platica-v2.png`, `sello/sello.webp`, `sistema/{app-1,app-2,app-3,app-4,parrillasoft,web-8}.webp`, `sitio-portada.png`.
- Los tres PNG se convierten a WebP con `cwebp -q 82` (`cesar.webp`, `primera-platica.webp`, `sitio-portada.webp`); el
  PNG no se copia. Las de Parrilla Norteña ya están en `public/clientes/parrilla-nortena/`.
- Todas con `next/image` (ancho y alto reales, `sizes` acordes al CSS). La del primer panel lleva `priority`. El fondo
  `url(img/primera-platica-v2.png)` se vuelve `<Image fill>` dentro de su contenedor.

### Enlaces (la maqueta tiene `#` en varios)

| Dónde | Texto | Destino |
|---|---|---|
| Nav | Trabajo · Servicios · Método · Preguntas · Contacto | `#trabajo` `#servicios` `#metodo` `#preguntas` `#contacto` |
| Nav | Agendar consulta | `/agendar` |
| Hero | Contáctanos / Lo que hacemos | `#contacto` / `#servicios` |
| Panel ruta e inventarios | Más información / Ver el caso | `/servicios#inventarios` / `#trabajo` |
| Panel restaurantes | Más información / Ver el caso | `/servicios#restaurantes` / `/proyectos/parrilla-nortena` |
| Panel presencia digital | Más información | `/servicios#web` |
| Panel experiencia del cliente | Más información | `/servicios#web` |
| Tarjeta «¿Tu negocio es el siguiente?» | (toda la tarjeta) | `/agendar` |
| ¿Te suena? | Cuéntanoslo por WhatsApp | igual que la maqueta (mensaje armado con lo marcado) |
| ¿Te suena? | **nuevo**: «Prefiero agendar una consulta» (enlace secundario, estilo `.enlace` ›) | `/agendar?dolores=<ids separados por coma>`; sin marcados, `/agendar` |
| Reseñas | Ver nuestras reseñas en Google | `REDES.google` |
| Cierre | WhatsApp / Agenda una consulta / Mira el trabajo reciente | `WHATSAPP.url` / `/agendar` / `#trabajo` |
| Globito | Habla con César | WhatsApp con el mensaje de la maqueta |
| Pie | Aviso de privacidad | `/privacidad` |

Número, enlaces de WhatsApp y redes salen de `src/ui/marketing/datos-contacto.ts`, nunca escritos a mano.
Verifica que `/servicios` tenga anclas con `id` = `servicio.id` (`restaurantes`, `inventarios`, `web`) y `scroll-margin-top`
para que no las tape la barra; si no existen, agrégalas ahí (único cambio permitido en `/servicios`).
`/agendar` todavía no existe en esta fase; está bien que dé 404 hasta la fase 3.

### Textos que cambian respecto de la maqueta

- Cierre, subtítulo: «Elige cómo prefieres empezar. Te respondemos en menos de 24 horas hábiles.»
- Cierre, línea final: «Te respondemos en menos de 24 horas hábiles · San Juan del Río, Querétaro».
- Pregunta «¿En qué horario me atienden?» → respuesta: «Te respondemos por WhatsApp en menos de 24 horas hábiles. Las
  consultas se agendan en línea: entre semana por la tarde y los sábados por la mañana. Para operaciones críticas hay un
  plan con atención a emergencias.»
- Nota ¹ del pie: «… en horario de atención.» en lugar de «… en horario comercial.»
- `EMPRESA.horario` (`datos-contacto.ts`) → `"Lun — Vie, 16:30 — 19:00 · Sáb, 9:00 — 13:00"` y `openingHoursSpecification`
  de `src/ui/marketing/metadatos.ts` con esos dos bloques (L–V y sábado). En `src/ui/marketing/contacto/info.tsx` cambia
  «Te contestamos en horario laboral.» por «Te contestamos en menos de 24 horas hábiles.» y en
  `src/ui/marketing/faq/index.tsx` la respuesta de «¿En qué horario dan soporte?» por la misma de arriba.

### Analítica

Usa `evento()` de `src/ui/analitica` en cada acción, con `origen` que diga desde dónde:
`agendar-consulta` (nav-portada, tarjeta-siguiente, te-suena, cierre), `whatsapp` (te-suena con `marcados: n`, cierre,
especialista). El layout de `(portada)` incluye `<Analitica />` igual que el de `(marketing)`.

### Layout de `(portada)`

- `viewport.themeColor` = el color del fondo de la nav de la maqueta.
- Sin `BotonWhatsApp` ni `BarraMovil` del sitio viejo: aquí el globito cumple esa función.
- La nav es la de la maqueta (logotipo → `/`), con su comportamiento en móvil tal como está en el CSS.

### No tocar en la fase 1

- `src/ui/marketing/home/*` y demás componentes viejos: quedan sin uso, no se borran (se limpian después).
- Nada del panel ni de los módulos de servidor.

### Criterios de aceptación

- `npx tsc --noEmit`, `npm run lint`, `npm test` y `npm run build` pasan.
- `/` se ve como `clara.html` a 1440, 1024, 390 y 360 px de ancho (lo verifica Claude con capturas).
- Ninguna imagen sale de `marketing/`; ningún `href="#"` suelto.

---

## Fase 2 — Prospectos en el panel

Nuevo módulo `src/modules/prospectos/` con la arquitectura hexagonal de siempre. Un **prospecto** es alguien que
escribió o agendó y todavía no tiene levantamiento.

### Migración `src/modules/shared/infrastructure/db/migrations/1791331200000_prospectos.js` (no correrla)

```sql
CREATE SEQUENCE prospecto_folio_seq START 1;

CREATE TABLE prospecto (
  id                uuid PRIMARY KEY,
  folio             text NOT NULL UNIQUE,              -- "PR-0001"
  estado            text NOT NULL DEFAULT 'nuevo'
                      CHECK (estado IN ('nuevo', 'contactado', 'convertido', 'descartado')),
  origen            text NOT NULL CHECK (origen IN ('formulario', 'agenda')),
  nombre            text NOT NULL,
  negocio           text,
  telefono          text,                              -- solo dígitos
  correo            text,
  interes           text,                              -- clave de INTERESES
  dolores           text[] NOT NULL DEFAULT '{}',
  mensaje           text,
  cita_inicio       timestamptz,
  cita_modalidad    text CHECK (cita_modalidad IN ('videollamada', 'llamada')),
  levantamiento_id  uuid REFERENCES levantamiento(id) ON DELETE SET NULL,
  notas             text NOT NULL DEFAULT '',
  creado_en         timestamptz NOT NULL DEFAULT now(),
  actualizado_en    timestamptz NOT NULL DEFAULT now(),
  CHECK ((cita_inicio IS NULL) = (cita_modalidad IS NULL)),
  CHECK (telefono IS NOT NULL OR correo IS NOT NULL)
);

-- Dos personas no pueden quedarse con el mismo espacio
CREATE UNIQUE INDEX prospecto_cita_unica
  ON prospecto (cita_inicio) WHERE cita_inicio IS NOT NULL AND estado <> 'descartado';
CREATE INDEX prospecto_estado_creado_idx ON prospecto (estado, creado_en DESC);
```

Con `down` que borra tabla y secuencia. Mismo estilo que `1790208000000_levantamientos.js`.

### Dominio (`src/modules/prospectos/domain/`)

- `INTERESES` se mueve de `contacto/domain/mensaje-contacto.ts` a `src/modules/shared/domain/intereses.ts`
  (con `InteresContacto` y `esInteres`); `mensaje-contacto.ts` los reexporta para no romper imports.
- `prospecto.ts` — raíz de agregado `Prospecto`:
  - `static registrar(datos, deps: { id, folio, reloj })`. Reglas: `nombre` obligatorio (≤ 120); `negocio` opcional
    (≤ 120); `telefono` solo dígitos, 10 a 15; `correo` con el mismo patrón que contacto; **al menos uno** de teléfono o
    correo; `mensaje` ≤ 2000; `dolores` filtrados con `esIdDolor`, sin repetidos (un id inválido lanza `DatosInvalidos`);
    `interes` válido o null; `cita` opcional `{ inicio: Date, modalidad: "videollamada" | "llamada" }`.
    Errores con `DatosInvalidos` y mensajes en español para el visitante.
  - `marcarContactado(reloj)` (solo desde `nuevo`), `descartar(reloj)` (no si está `convertido`),
    `reabrir(reloj)` (de `descartado` a `nuevo`), `vincularLevantamiento(id, reloj)` (estado → `convertido`; no si está
    `descartado`), `actualizarNotas(texto, reloj)` (≤ 5000). Las transiciones no permitidas lanzan `OperacionNoPermitida`.
  - `static desdePersistencia(props)` e `instantanea()` como en `Levantamiento`.
- `estado-prospecto.ts`, `repositorio-prospectos.ts` (puerto):
  `guardar`, `obtener(id)`, `listar({ estados?, limite })`, `siguienteFolio()`,
  `citasOcupadas(desde: Date, hasta: Date): Promise<Date[]>` (excluye descartados),
  `contarCitasFuturasPorTelefono(telefono, ahora): Promise<number>`.
  Si `guardar` choca con `prospecto_cita_unica`, el adaptador lanza `OperacionNoPermitida("Ese horario se acaba de ocupar. Elige otro.")`.
- `puertos.ts`:
  - `CreadorLevantamientos.crearDesdeProspecto({ clienteNombre, clienteContacto, contactoNombre, fechaReunion, situacionActual }) → { id, folio }`
  - `NotificadorProspectos.consultaAgendada(dto)` (lo usa la fase 3; aquí solo se declara).

### Aplicación (`src/modules/prospectos/application/`)

- `RegistrarProspecto` — entrada con primitivas (`origen`, `nombre`, `telefono?`, `correo?`, `negocio?`, `interes?`,
  `dolores?: string[]`, `mensaje?`) → guarda y devuelve `{ id, folio }`. **No notifica.**
- `ConsultarProspectos` — `listar({ filtro: "activos" | "convertidos" | "descartados" })` (activos = nuevo + contactado;
  primero los que tienen cita futura, por fecha de cita; luego el resto por `creado_en` desc) y `obtenerDetalle(id)`.
  DTOs con primitivas (fechas en ISO) y los dolores ya traducidos a `{ id, titulo }`.
- `CambiarEstadoProspecto` — `contactado | descartado | reabrir`.
- `GuardarNotasProspecto`.
- `ConvertirEnLevantamiento(id)` — si ya tiene `levantamientoId`, lo devuelve sin crear otro. Si no:
  `clienteNombre` = negocio ?? nombre; `clienteContacto` = teléfono con formato `427 201 1625` (o el correo);
  `contactoNombre` = nombre; `fechaReunion` = cita ?? hoy; `situacionActual` = los títulos de los dolores, uno por
  línea con «- », más el mensaje en párrafo aparte. Vincula y guarda.

### Infraestructura (`src/modules/prospectos/infrastructure/`)

- `repositorio-prospectos-postgres.ts` + `mapa-prospecto.ts` (SQL parametrizado; folio con `nextval` y `PR-` + 4 dígitos).
- `creador-levantamientos.ts` — adaptador que usa **los casos de uso** del contenedor de levantamientos
  (`crearLevantamiento` con `contactoNombre`, luego `guardarLevantamiento` para poner `problema.situacionActual`),
  como hace `proyectos/infrastructure/fuente-levantamientos.ts`. Nada de SQL contra `levantamiento`.
- `notificador-prospectos-resend.ts` + `plantilla-correo-prospectos.ts` (lo usa la fase 3; HTML escapado como en
  `plantilla-correo-contacto.ts`).
- `acciones-prospectos.ts` (`"use server"`, cada una con `exigirSesionPanel()`), `tipos.ts`, `contenedor.ts`.

### El formulario de contacto también registra

`EnviarMensajeContacto` recibe un segundo puerto `RegistroProspectos` (`contacto/domain/registro-prospectos.ts`,
`registrar(m: MensajeContacto): Promise<{ id: string } | null>`). Adaptador en `contacto/infrastructure/registro-prospectos.ts`
que llama a `prospectos().registrarProspecto` con `origen: "formulario"`. Orden: primero registrar (si falla, se registra
el error con `console.error` y se sigue), luego el correo de siempre. Si hubo registro, el correo agrega el enlace
«Ver en el panel» a `${SITE_URL}/panel/prospectos/<id>`. Un fallo de base de datos nunca impide que llegue el correo.

### Panel

- `src/app/(panel)/panel/(app)/prospectos/page.tsx` — lista con pestañas Activos / Convertidos / Descartados
  (`?filtro=`). Cada fila: folio, nombre · negocio, origen («Formulario» / «Agenda»), cita si tiene
  (`lun 7 dic, 17:30 · Videollamada`, en `America/Mexico_City`), estado con `BadgeEstado`, fecha de alta. Estado vacío
  como el de levantamientos.
- `src/app/(panel)/panel/(app)/prospectos/[id]/page.tsx` — datos, lo que marcó (títulos de dolores), mensaje, cita, notas
  (textarea con guardar) y acciones:
  - **Escribir por WhatsApp** (solo con teléfono): `wa.me/52<telefono>` si son 10 dígitos (tal cual si ya trae lada) con
    texto: con cita, «Hola <nombre>, soy César de BR TECH. Te confirmo nuestra consulta por <videollamada|llamada> el
    <lunes 7 de diciembre> a las <17:30>. ¿Te queda bien?»; sin cita, «Hola <nombre>, soy César de BR TECH. Recibí tu
    mensaje y me gustaría platicar sobre tu negocio.»
  - Marcar como contactado · Descartar / Reabrir · **Abrir levantamiento** (redirige a `/panel/levantamientos/<id>`); si ya
    está convertido, enlace a su levantamiento.
- `src/ui/panel/shell-panel.tsx`: entrada «Prospectos» (ícono `Inbox`) antes de «Levantamientos», y su título en la barra.
- Estilo de las páginas existentes del panel (`levantamientos/page.tsx` como referencia).

### Pruebas

- `prospecto.test.ts`: validaciones (sin teléfono ni correo, teléfono corto, dolor inválido, repetidos) y transiciones.
- `casos-uso.test.ts` del módulo con dobles en memoria nuevos en `src/testing/dobles.ts`
  (`RepositorioProspectosEnMemoria`, `CreadorLevantamientosEnMemoria`, `NotificadorProspectosEnMemoria`):
  convertir arma bien `situacionActual` y es idempotente.
- Contacto: con el registro fallando, el correo se envía igual.
- `postgres.integration.test.ts` del módulo (con `RUN_DB_TESTS`), incluida la colisión de cita. No correrlo.

### Criterios de aceptación

- `npx tsc --noEmit`, `npm run lint`, `npm test` pasan.

---

## Fase 3 — Agenda de consultas

### Dominio: `src/modules/prospectos/domain/disponibilidad.ts` (puro)

```ts
export const ZONA_HORARIA = "America/Mexico_City"
export const DURACION_MINUTOS = 30
export const ANTICIPACION_MINIMA_HORAS = 3
export const DIAS_VENTANA = 14
// 0 = domingo … 6 = sábado
export const HORARIO: Partial<Record<number, { inicio: string; fin: string }[]>> = {
  1: [{ inicio: "16:30", fin: "19:00" }], 2: […], 3: […], 4: […], 5: […],
  6: [{ inicio: "09:00", fin: "13:00" }],
}
export function espaciosDisponibles(ahora: Date, ocupados: Date[]): { fecha: string /* YYYY-MM-DD local */; espacios: Date[] }[]
export function esEspacioValido(inicio: Date, ahora: Date): boolean
```

- La conversión hora local ↔ instante usa `Intl.DateTimeFormat` con `timeZone: ZONA_HORARIA` para obtener el desfase de
  esa fecha (no un `-6` fijo). Sin dependencias.
- Solo días con al menos un espacio libre; se omiten espacios antes de `ahora + 3 h` y ocupados.
- `esEspacioValido`: cae en el horario, alineado a :00/:30, dentro de la ventana y con la anticipación mínima.

### Aplicación

- `ConsultarDisponibilidad.ejecutar()` → `{ dias: { fecha, espacios: string[] /* ISO */ }[] }` usando `citasOcupadas`.
- `AgendarConsulta.ejecutar({ inicio /* ISO */, modalidad, nombre, telefono /* obligatorio aquí */, negocio?, correo?, mensaje?, dolores? })`:
  1. `esEspacioValido` o `DatosInvalidos("Ese horario ya no está disponible. Elige otro.")`.
  2. Si `contarCitasFuturasPorTelefono ≥ 2` → `OperacionNoPermitida("Ya tienes una consulta agendada. Si necesitas cambiarla, escríbenos por WhatsApp.")`.
  3. `Prospecto.registrar` con `origen: "agenda"` y la cita; `guardar` (la colisión de índice ya da el mensaje de ocupado).
  4. `notificador.consultaAgendada(...)`; si falla, se registra el error y **la cita queda agendada**.
  5. Devuelve `{ folio, inicio }`.
- El correo a César: asunto «Consulta agendada: <lun 7 dic, 17:30> · <Nombre>», con negocio, modalidad, teléfono, lo
  que marcó, mensaje, botón al panel y enlace de WhatsApp con el mensaje de confirmación del panel.

### Presentación

- `src/app/(portada)/agendar/page.tsx` — `dynamic = "force-dynamic"`; lee `searchParams.dolores` (filtrado con
  `esIdDolor`) y la disponibilidad; metadatos «Agenda tu consulta | BR TECH Digital Systems».
- `src/ui/portada/agenda/agenda-consulta.tsx` (`"use client"`), mismo lenguaje visual de la portada:
  - Título de sección con la gramática de la portada: «**Agenda tu consulta.** Treinta minutos, sin costo.»
  - Paso 1: días como pastillas («Lun 7 dic»). Paso 2: horas del día elegido («17:30»). Selección en morado.
  - Paso 3: nombre*, WhatsApp*, nombre del negocio, modalidad (Videollamada / Llamada), «¿Qué te gustaría resolver?»
    (opcional). Si llegó con dolores, se muestran como pastillas que se pueden quitar, bajo «Lo que marcaste».
    Campo trampa oculto `sitio_web` (si trae algo, la action responde éxito sin guardar). Enlace al aviso de privacidad.
  - Sin espacios en los próximos 14 días: mensaje y botón de WhatsApp.
  - Éxito: «Listo, <nombre>. Te esperamos el <lunes 7 de diciembre> a las <17:30>.» / «Te confirmamos por WhatsApp en
    menos de 24 horas hábiles.» + «Agregar a mi calendario» (URL de plantilla de Google Calendar con inicio y fin en UTC,
    título «Consulta con BR TECH», detalle con la modalidad) + «Volver al inicio».
  - Error de horario ocupado: vuelve a pedir la disponibilidad y deja al visitante en el paso 2 con el aviso.
- `src/modules/prospectos/infrastructure/acciones-agenda.ts` (`"use server"`, pública, sin sesión): traduce el
  `FormData` y devuelve `{ ok, error?, folio?, inicio? }`.
- Analítica: nuevo `NombreEvento` `"consulta-agendada"` en `src/ui/analitica/index.tsx`; se registra al éxito con
  `registrarEvento("consulta-agendada", { modalidad, dolores: n })`. `data-clarity-mask` en el formulario.
- Sitio viejo: todo enlace con evento `agendar-consulta` (navbar, barra móvil, CTA final, proyecto destacado) apunta a
  `/agendar` en lugar de `/contacto`.

### Pruebas

- `disponibilidad.test.ts`: lunes 16:30 local = 22:30Z; sábado 9:00 local = 15:00Z; domingo sin espacios; 18:30 es el
  último entre semana y 12:30 el último del sábado; respeta las 3 h; no ofrece ocupados; un instante a :15 no es válido.
- `AgendarConsulta`: espacio inválido, tope por teléfono, notificador que falla no impide la cita.

### Criterios de aceptación

- `npx tsc --noEmit`, `npm run lint`, `npm test` y `npm run build` pasan.

## No tocar (todas las fases)

- Git (nada de commit, push, checkout, reset, stash ni ramas). No correr migraciones ni pruebas con base de datos o red.
- No agregar dependencias. No tocar `marketing/maquetas/`.
