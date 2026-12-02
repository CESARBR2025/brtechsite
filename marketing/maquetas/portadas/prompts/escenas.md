# Escenas para la portada clara (generadas con Codex)

Reglas para todas:
- Estilo de catálogo de Apple: foto de estudio limpia, luz suave, sombras cortas, sin ruido.
- **Sin marcas**: ni logos, ni nombres de negocios reales, ni texto legible de terceros.
- Sin manos ni personas, salvo que la escena lo pida.
- Las pantallas de sistema NO se generan: salen del HTML (`sistema/`) y se componen encima.
- Guardar en `marketing/maquetas/portadas/img/escenas/<nombre>.png`.

## 1. libreta — tarjeta amarilla "Cuéntanos cómo trabajas."

Vertical 2:3 (1024 × 1536). Vista cenital (desde arriba, 90°). Fondo plano de color sólido #FFE28A (amarillo mantequilla),
sin degradado ni textura, porque se funde con la tarjeta.

Una libreta abierta de hojas marfil con renglones finos, ligeramente girada (unos 6°). En las dos páginas, escrito a mano
con tinta negra y trazo seguro, un diagrama sencillo del flujo de un negocio: cuatro cajas redondeadas unidas por flechas
que dicen «Pedido», «Surtido», «Entrega» y «Cobro». Entre «Entrega» y «Cobro» una nota circulada con marcador rojo que dice
«¿aquí se atora?». Un par de palomitas y un subrayado. Que se vea como la libreta de alguien que escucha con atención.

Junto a la libreta: un bolígrafo negro mate (sin marca) y una taza blanca de café visto desde arriba, recortada por el
borde derecho. La libreta ocupa la mitad inferior de la imagen y se corta por el borde inferior (sangra hacia abajo);
la mitad superior queda libre, solo con el fondo amarillo. Sombras suaves y realistas.

## 2. mostrador — tarjeta azul "Tu sistema, trabajando en tu negocio real desde el primer día."

Vertical 2:3 (1024 × 1536). Foto de producto de estudio, vista frontal a la altura de los ojos (sin perspectiva lateral).
Fondo plano de color sólido #8ED3FA (azul cielo), sin degradado; el piso es del mismo color con una sombra suave.

En la mitad inferior: una tablet blanca tipo iPad en horizontal sobre un soporte de mostrador minimalista de aluminio,
**perfectamente de frente**, con la pantalla de un **verde croma puro #00FF00, plano y sin reflejos** (ahí se pone después la
captura real del sistema). A su lado, una pequeña impresora térmica de tickets blanca con un ticket en blanco saliendo
(sin texto) y un lector de códigos de barras negro. Objetos sin logos ni marcas. La tablet se corta un poco por el borde
inferior (sangra). La mitad superior queda libre, solo con el fondo azul.

## 3. restaurante — fondo del panel "Todas tus sucursales, una sola operación."

Horizontal 3:2 (1536 × 1024). Fotografía nocturna de un restaurante de cortes moderno en México: barra de madera oscura,
parrilla al fondo con brasas encendidas, luces cálidas colgantes, una terminal de punto de venta en la barra. Ambiente
cálido, premium, poca profundidad de campo. Sin personas reconocibles, **sin letreros, logos ni texto legible**.
Tonos: negro cálido, ámbar y naranja brasa.

## 4. sucursales — celular del panel de restaurantes

Vertical 9:19.5 aprox. (1024 × 1536 con el teléfono centrado). Un iPhone moderno de frente, sin perspectiva, marco oscuro,
fondo transparente o negro puro #000000. En la pantalla, una app oscura y elegante (fondo casi negro, acentos naranja
brasa #FF7A2F) que muestra el resumen del día de un restaurante con tres sucursales:
- Título: «Hoy» y debajo «Martes 1 de diciembre».
- Tarjeta grande: «Venta total» «$41,300».
- Lista de sucursales con su venta y un punto de estado: «Centro $18,450 · Abierta», «Norte $12,980 · Abierta»,
  «Plaza $9,870 · En cierre».
- Abajo, una barra con «Caja», «Cocina», «Cierre».
Texto en español, nítido y bien escrito. Sin logos ni nombre de negocio.

## 5. cocina — tarjeta "Restaurante multisucursal" de Trabajo reciente

Vertical 2:3 (1024 × 1536). Fondo plano de color sólido #5E220B (brasa), sin degradado.
Una tablet en horizontal, de frente, sin perspectiva, montada en un brazo metálico de cocina, mostrando una pantalla de
comandas de cocina: fondo oscuro, 4 tarjetas de pedido en columnas con encabezados «Mesa 4», «Mesa 7», «Para llevar 12»,
«Mesa 2», cada una con 2 o 3 platillos cortos («Arrachera», «Queso fundido», «Tacos de costilla», «Agua de horchata») y un
botón verde «Listo». Texto en español, nítido. La tablet ocupa la mitad inferior y se corta por el borde inferior.
Sin logos ni marcas.

## 6. testimonio — fondo de "Lo dicen ellos."

Horizontal 16:9 (1536 × 864). Fotografía nocturna, cálida y desenfocada, de la caja de un restaurante: en primer plano
fuera de foco una impresora de tickets con un ticket saliendo, al fondo luces cálidas y el salón. El lado izquierdo de la
imagen es más oscuro y limpio (ahí va el texto). Sin personas reconocibles, sin letreros ni logos.

## 7. Dispositivos con pantalla croma (a partir de las referencias de `img/dispositivos/referencias/`)

Para cada referencia, crea una versión **idéntica** del equipo (mismo modelo, marco, biseles, ángulo, proporciones,
posición y encuadre) donde **todo el contenido de las pantallas** se sustituye por un color plano, sin degradados, sin
reflejos, sin íconos, sin fondo de pantalla, sin barra de menús ni Dock:
- pantalla grande (iPad, monitor o MacBook): verde croma puro **#00FF00**;
- pantalla del iPhone: magenta croma puro **#FF00FF**.
Se conservan las piezas físicas que tapan la pantalla: Dynamic Island y muesca de cámara en negro.
**Fondo transparente** (PNG con canal alfa) con la sombra suave de contacto bajo el equipo; si no se puede, fondo blanco
puro #FFFFFF. Alta resolución (lado largo de al menos 1536 px). Sin logos ni texto.

Salidas en `img/dispositivos/`: `ipad-iphone-croma.png`, `monitor-croma.png`, `macbook-iphone-croma.png`.

## 8. sello — objeto para la tarjeta amarilla "Cuéntanos cómo trabajas." (sustituye a la libreta)

El teléfono se dibuja en HTML/CSS; aquí solo se genera **el objeto que va dentro de la pantalla**, como los AirPods con
el sobre de regalo de la tarjeta "Ponle tu sello." de la tienda de Apple (primera tarjeta amarilla de la referencia
`apple-ponle-tu-sello.png`).

- El símbolo del logo de BR TECH (solo el hexágono violeta con sus listones y el «</>» blanco al centro; sin las letras
  «BR TECH») convertido en **objeto 3D** premium, brillante, con la misma iluminación suave de estudio y el mismo acabado de
  producto que los AirPods. Respeta exactamente la forma y los colores del logo (violetas #7836E2 a #471FA3, centro casi
  negro, «</>» blanco). Toma como guía el hexágono 3D de `version-anterior.png`, que ya estaba bien logrado.
- Saliendo de un **sobre de regalo** color crema cuya solapa tiene **rayas diagonales naranja y amarillo**, igual que en la
  referencia de Apple: la solapa cruza en diagonal por delante de la parte baja del objeto y lo envuelve.
- Composición: vista frontal, el objeto ocupa unos 2/3 del ancho; el sobre llena la parte de abajo y se corta por el borde
  inferior de la imagen.
- **Fondo transparente** (PNG con alfa). Si no se puede, fondo blanco puro #FFFFFF (la pantalla del teléfono es blanca).
- Vertical 2:3, 1024 × 1536 o mayor. Sin teléfono, sin manos, sin texto adicional.

Salida: `img/sello/sello.png`.
