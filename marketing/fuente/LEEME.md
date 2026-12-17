# BR Sans

La fuente de BR TECH para el sitio, el panel, las apps y los PDF (decisión de César, 2026-12-17).

- **Base:** [Sora](https://github.com/sora-xor/sora-font) 2.000, de The Sora Project Authors, con licencia SIL OFL 1.1.
  BR Sans sigue con esa misma licencia (`br-sans/OFL.txt`): se puede usar, incrustar y distribuir sin pagar. No se
  vende sola y no puede llamarse «Sora».
- **Cambios sobre Sora:** el espacio entre letras, medido contra un renglón de Axiforma a la misma altura de mayúsculas
  (2026-12-17). La altura de las minúsculas y el grosor ya coincidían. Lo que cambia:
  - −6 unidades por em entre todas las letras;
  - −18 de cada lado en la e, s, t y c (y sus acentuadas), que en Sora quedaban abiertas («estética»).
  Con eso el renglón mide lo mismo que en Axiforma. Lleva su propio nombre y sus datos; el dibujo de las letras es el de Sora.
- **Pesos:** Regular 400, Medium 500, SemiBold 600, Bold 700, ExtraBold 800.
- **Archivos:** `br-sans/woff2/` para web (en Next, con `next/font/local`) y `br-sans/ttf/` para Android
  (`res/font/`), escritorio y PDF.
- **Números en tablas:** trae cifras tabulares. En CSS, `font-variant-numeric: tabular-nums`; en Compose,
  `fontFeatureSettings = "tnum"`.
- **Cómo se regenera:** `scripts/fuente/br-sans.py`; las instrucciones vienen al inicio del archivo. Borra y vuelve
  a escribir `br-sans/` y la copia de la maqueta. Si algún día se retocan letras a mano, desde ese momento la fuente
  de verdad son los archivos retocados, no el script: hay que anotarlo aquí.
