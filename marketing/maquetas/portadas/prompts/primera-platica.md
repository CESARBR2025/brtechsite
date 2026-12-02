# Imagen para la tarjeta amarilla "Cuéntanos cómo trabajas."

**Adjunta en ChatGPT:**
1. `public/LOGO-EMPRESA/logo-brtech-new.png` (el logo; solo se usa el hexágono)
2. La captura de referencia de Apple (el iPhone con los AirPods y el sobre de regalo)

**Prompt (cópialo tal cual):**

> Crea una imagen de producto con el mismo estilo que la referencia de Apple que te adjunto: un iPhone moderno de frente, sin
> perspectiva, marco de acero plateado, Dynamic Island y un botón circular blanco con una "X" en la esquina superior derecha de la
> pantalla. La pantalla es blanca y limpia.
>
> En lugar de los AirPods, al centro de la pantalla va el símbolo del logo que te adjunto (solo el hexágono violeta con los listones y
> el "</>" al centro, sin las letras "BR TECH"), convertido en un objeto 3D brillante, con el mismo acabado premium y la misma
> iluminación suave de estudio que los AirPods de la referencia. Que se vea flotando ligeramente, saliendo de un sobre de regalo color
> crema con una solapa de rayas diagonales naranja y amarillo, igual que en la referencia. El hexágono debe respetar exactamente la
> forma y los colores del logo (violetas #7836E2 a #471FA3, centro casi negro, "</>" blanco).
>
> Fondo transparente (PNG). El teléfono completo, centrado, sin sombra en el piso, sin texto adicional, sin manos. Formato vertical
> 2:3, alta resolución (al menos 1000 × 1500 px). Estilo fotográfico de catálogo de Apple, limpio y minimalista.

**Si el fondo no sale transparente:** pide el fondo de color sólido `#FFE28A` (el amarillo de la tarjeta).

**Guárdala como:** `marketing/maquetas/portadas/img/primera-platica.png`. La tarjeta la toma sola al recargar.

---

## Versión 3 (corrección tras la v2, pendiente de generar)

Problemas de la v2 frente a la referencia de Apple:
1. Mucho espacio blanco entre la Dynamic Island y el logo: el contenido va muy abajo.
2. El logo es demasiado grande (llena la pantalla).
3. La solapa de rayas no envuelve el logo: solo roza su esquina.

Mientras tanto la tarjeta recompone la v2 con CSS (`.regalo-v2`): tapa la pantalla y sube el contenido reducido al 82 %.

**Prompt v3 (adjuntar referencia de Apple, v2 y logo):**

> Corrige la imagen 2 para que copie la composición de la referencia de Apple (imagen 1): el objeto empieza justo debajo de la Dynamic
> Island, a poca distancia, en el tercio superior de la pantalla. El hexágono es más chico: ocupa el 55–60 % del ancho de la pantalla,
> igual que el estuche de AirPods. El sobre crema sube y ocupa todo el ancho de la pantalla, y su solapa de rayas diagonales naranja y
> amarillo sube en diagonal de abajo a la izquierda hacia arriba a la derecha y TAPA la mitad inferior del hexágono, envolviéndolo como
> envuelve al estuche. Mismo teléfono, misma "X", misma luz. Fondo transparente, 1024 × 1536. Guardar como
> marketing/maquetas/portadas/img/primera-platica-v3.png.
