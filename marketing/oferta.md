# Qué vende la portada (decisión de César, 2026-12-17)

**La portada vende una cita, no software.** El producto de la página es una **revisión de 30 minutos con nuestro equipo**,
sin costo, por videollamada o llamada. Lo demás (diagnóstico, propuesta, cierre) se hace en persona.

**Siempre «nosotros», nunca un nombre** (César, 2026-12-17): la página habla como equipo («nuestro equipo», «te
escribimos»), sin el nombre ni la foto del fundador. Se ve más profesional. Vale para la portada, `/agendar` y
los textos públicos; los contratos y datos legales sí llevan el nombre.

- Gancho: la tarjeta para agendar vive **en la portada** (como el registro de AgendaPro): giro (opcional), día y hora,
  y luego nombre, WhatsApp y modalidad. Usa la agenda real que ya existe (`/agendar`, `AgendarConsulta`).
- Cada sección termina en **«Agendar mi revisión»**, que lleva a la tarjeta. WhatsApp es el segundo camino
  («Prefiero escribir», el botón flotante «¿Dudas? Escríbenos» y el cierre).
- Se mide con un solo número: **citas agendadas** (evento `consulta-agendada`).

## Orden de la página (maqueta `maquetas/portadas/clara-ligera.html`)

1. **Portada.** Eslogan, «una revisión de 30 minutos con nuestro equipo», giros, la prueba de producto y Parrilla Norteña. A la derecha, la tarjeta.
2. **¿Te suena?** (soluciones). Lo que se marca viaja a la tarjeta como «Llevas a la plática» (`?dolores=`).
3. **Trabajo** (funciones con capturas reales). Parrilla Norteña y Tío Beto.
4. **Confianza.** Una opinión y tres cifras.
5. **Tu revisión.** Con quién platicas (el equipo, sin foto ni nombre) y qué te llevas: cuentas cómo trabajas, te decimos qué se puede
   resolver y recibes la propuesta en 48 h. Absorbe «Cómo trabajamos» y «Nosotros».
6. **Preguntas**, primero las de la cita.
7. **Cierre**: agenda (principal), WhatsApp y mapa.

La versión anterior quedó en `maquetas/portadas/clara-ligera-v1.html`.

## Pendiente antes de publicar (lo naranja de la maqueta)

- **Opinión de Parrilla Norteña**: cita, nombre y cargo, con su permiso. El permiso del logo no cubre la cita.
- **Tres cifras reales**: sucursales en operación, ventas registradas y calificación de Google con número de reseñas.
  Si alguna no se puede respaldar, se cambia por otra verdadera; nunca se inventa.
- Aprobar el texto de la tarjeta del equipo en «Tu revisión».
- En Next: el **giro** es un dato nuevo (hoy `AgendarConsulta` no lo recibe). Va como campo opcional del prospecto o
  dentro del mensaje; se decide en la guía de la fase.
- En Next todavía hablan en primera persona: `src/ui/portada/especialista.tsx` («Habla con César» y su foto) y la
  descripción de `src/app/(portada)/agendar/page.tsx` («con César»). Se cambian a «nosotros» al portar la maqueta.

## Tipografía: BR Sans (César, 2026-12-17)

Axiforma gustó, pero es de paga, así que se hizo **una fuente nuestra, BR Sans**, sobre **Sora** (SIL OFL), la que César
eligió en `maquetas/fuente/comparar.html`. No se calcó Axiforma: sus trazos tienen derechos. Detalle, licencia y cómo se
regenera: `fuente/LEEME.md`.

- La portada ya usa BR Sans. Para comparar con otra base, `clara-ligera.html?fuente=Sora` (o Lexend, Manrope, etc.).
- **Es la fuente oficial de todo el sitio** (César, 2026-12-17); las reglas están en `DESIGNS.md` → «Tipografía → BR Sans».
- Pendiente: la fase que cambia Poppins, Clash Display e Inter por BR Sans en Next, y llevarla a las apps Android (`res/font/`).
- Opcional: retocar a mano unas letras («a», «g», «ñ», «$») para una personalidad más propia.
