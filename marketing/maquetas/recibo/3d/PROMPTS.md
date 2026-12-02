# 3D test: Mari's laptop with its new SSD

Generate in ChatGPT (images). Save each file in **this folder** with the exact name.
The mockup `expediente.html` loads them on its own: in the panel, choose **Estilo: 3D**.

| File | What it is |
|---|---|
| `laptop.png` | Base laptop |
| `ssd.png` | New SSD (the part that goes in) |
| `hdd.png` | Old mechanical disk (the part that comes out) |

## How to keep them consistent

1. Generate `laptop.png` first, in a new conversation.
2. For `ssd.png` and `hdd.png`, **attach the laptop image** and start the prompt with:
   *"Match exactly the style, lighting, camera angle, materials and render quality of the attached image."*
3. Ask for a **transparent background** in all three. If one comes out with a background, ask:
   *"Same image with a fully transparent background, PNG."*
4. Nothing with brands, logos or text (no HP, Kingston, ADATA, etc.).

## Base style (paste it at the end of all three)

```
Stylized semi-realistic 3D render, soft clay-like materials with subtle metallic details,
premium product-illustration look (between Pixar and Apple product renders), slightly rounded
and friendly proportions. Studio lighting: soft white key light from top-left, gentle violet
rim light (#7836E2) from behind-right. Camera: 3/4 view, 30° elevation, 35° rotation.
No text, no logos, no brand names. Transparent background, centered with generous margin,
2048×2048 PNG.
```

## 1. laptop.png

```
A modern thin laptop, open at about 110°, light silver aluminum body, keyboard and trackpad
visible, the screen is dark glossy and turned off with only a faint soft reflection
(the screen must stay empty: content will be added later).
```

## 2. ssd.png

```
A 2.5-inch SSD drive floating and slightly tilted, matte graphite body with a thin softly
glowing violet edge, small connector visible on one side, clean and brand new.
```

## 3. hdd.png

```
An old 3.5-inch mechanical hard drive, worn grey metal with light dust and small scuffs,
slightly desaturated colors, it looks tired and used. Same camera angle as the SSD.
```

## If something comes out wrong

- **Different angle between images:** "Rotate the camera to match the attached image exactly."
- **Too much violet:** "Reduce the violet light to a subtle rim; the object's own materials must dominate."
- **Too realistic and cold:** "Make it softer and friendlier, more stylized, slightly rounded edges."

## Full set (generated with Codex, 2026-11-06)

Four parallel batches with `laptop.png`, `ssd.png` and `hdd.png` attached as style references.
The prompts for each batch are the same as above plus the description of each part.

| Type | Files |
|---|---|
| Equipment | `laptop.png`, `pc.png`, `pc-vacia.png` (same shot without parts, for the build), `aio.png` |
| Parts (new / old) | `ssd.png`/`hdd.png`, `ram.png`/`ram-vieja.png`, `bateria.png`/`bateria-vieja.png`, `ventilador.png`/`ventilador-sucio.png`, `fuente.png`/`fuente-vieja.png` |
| Build | `placa.png`, `procesador.png`, `video.png`, `nvme.png` (+ `ram.png` and `fuente.png`) |

If an image is regenerated, measure its box again (transparency → `CAJAS` in `expediente.html`) and,
if it's equipment, its screen corners and zone points.
