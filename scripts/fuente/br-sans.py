"""Genera BR Sans, la fuente de BR TECH, a partir de Sora (SIL OFL 1.1).

Qué hace con la base:
  1. Saca un archivo fijo por peso de la fuente variable de Sora.
  2. Ajusta el espacio entre letras (ESPACIADO, en unidades de 1/1000 de em) al ritmo de Axiforma, y cierra
     un poco más el de la e, s, t y c (APRETAR).
  3. Le cambia el nombre a BR Sans y conserva el aviso de copyright de Sora y la licencia, como pide la OFL.
  4. Escribe .ttf (Android, escritorio, PDF) y .woff2 (web) en marketing/fuente/br-sans/.

Uso, desde la raíz del repo:
  python3 -m venv /tmp/venv-fuente && /tmp/venv-fuente/bin/pip install fonttools brotli
  /tmp/venv-fuente/bin/python scripts/fuente/br-sans.py

Los retoques de letras a mano (si se hacen) van sobre los .ttf de salida en un editor de fuentes, y este script deja de
ser la fuente de verdad: se anota en marketing/fuente/br-sans/LEEME.md.
"""

from pathlib import Path
import shutil
import unicodedata

from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

RAIZ = Path(__file__).resolve().parents[2]
BASE = RAIZ / "scripts/fuente/base/Sora[wght].ttf"
LICENCIA_BASE = RAIZ / "scripts/fuente/base/OFL-Sora.txt"
SALIDA = RAIZ / "marketing/fuente/br-sans"
# Copia de los .woff2 junto a la maqueta: abierta desde el disco, el navegador no carga fuentes de carpetas de arriba
MAQUETA = RAIZ / "marketing/maquetas/portadas/fuentes"

FAMILIA = "BR Sans"
FAMILIA_PS = "BRSans"
VERSION = "1.000"
# Unidades por em (1000) que se suman entre letras (negativo: más juntas). Medido el 2026-12-17 contra un renglón de
# referencia (AgendaPro, en Axiforma) a la misma altura de mayúsculas: la altura de x (0.74 de la mayúscula) y el grosor
# del Regular ya coincidían; lo que cambiaba era el espacio. Con ESPACIADO -6 y APRETAR 18 el renglón mide 50.53
# mayúsculas (Axiforma 50.44) y el hueco medio de «estética» 0.072 (Axiforma 0.070). Si en letra chica (13 px) se
# siente apretada, se compensa con letter-spacing en CSS, no aquí
ESPACIADO = -6
# Unidades que se le quitan a cada lado a estas minúsculas (y a sus acentuadas: é, ś, ç…). Con el espaciado parejo,
# «estética» seguía viéndose abierta: en Axiforma el hueco medio entre letras de esa palabra es 0.070 de la mayúscula
# y en Sora 0.097, mientras que en «Centros» Axiforma deja más aire que Sora. Lo abierto son estas cuatro letras
APRETAR = {"e": 18, "s": 18, "t": 18, "c": 18}
PESOS = {400: "Regular", 500: "Medium", 600: "SemiBold", 700: "Bold", 800: "ExtraBold"}

COPYRIGHT = (
    "Copyright 2019 The Sora Project Authors (https://github.com/sora-xor/sora-font). "
    "Modificaciones Copyright 2026 BR TECH Digital Systems."
)


def espaciar(fuente: TTFont, unidades: int) -> None:
    """Suma `unidades` al avance de cada glifo con ancho y corre su dibujo la mitad, para que el aire quede parejo.

    Las marcas (acentos que se colocan con GPOS) y los glifos de ancho cero se corren igual pero no ganan ancho:
    así la posición de un acento respecto a su letra no cambia. El kerning se queda como está.
    """
    glyf, hmtx = fuente["glyf"], fuente["hmtx"]
    clases = fuente["GDEF"].table.GlyphClassDef.classDefs if "GDEF" in fuente else {}
    mitad = unidades // 2
    simples, compuestos = [], []
    for nombre in fuente.getGlyphOrder():
        (compuestos if glyf[nombre].isComposite() else simples).append(nombre)
    # Primero los simples: los compuestos se arman con ellos y heredan el corrimiento
    for nombre in simples:
        g = glyf[nombre]
        if g.numberOfContours > 0:
            g.coordinates.translate((mitad, 0))
            g.recalcBounds(glyf)
    # Un componente sin transformar ya llega corrido. Uno volteado o escalado (la «}» es la «{» en espejo) llega
    # corrido por su matriz, no por `mitad`: se compensa en su desplazamiento para que todo quede corrido igual
    for nombre in compuestos:
        for c in glyf[nombre].components:
            if hasattr(c, "transform") and not hasattr(c, "firstPt"):
                (xx, xy), _ = c.transform
                c.x += round(mitad - mitad * xx)
                c.y += round(-mitad * xy)
    for nombre in compuestos:
        glyf[nombre].recalcBounds(glyf)
    for nombre in fuente.getGlyphOrder():
        avance, _ = hmtx[nombre]
        g = glyf[nombre]
        lsb = g.xMin if g.numberOfContours != 0 else 0
        if avance > 0 and clases.get(nombre) != 3:
            avance += unidades
        hmtx[nombre] = (avance, lsb)
    for tabla in ("hdmx", "LTSH", "VDMX"):  # dependen de los anchos viejos
        if tabla in fuente:
            del fuente[tabla]


def apretar(fuente: TTFont, letras: dict[str, int]) -> dict[str, int]:
    """Quita `k` unidades a cada lado de las minúsculas de `letras` y de sus acentuadas. Devuelve {glifo: k}.

    El dibujo se corre -k y el avance baja 2k. En los compuestos (é = e + acento) cada componente se compensa para que
    la letra entera se corra igual, y en GPOS se mueve el ancla de los acentos de esas letras base.
    """
    glyf, hmtx, cmap = fuente["glyf"], fuente["hmtx"], fuente.getBestCmap()
    corre: dict[str, int] = {}
    for cp, nombre in cmap.items():
        letra = chr(cp)
        base = unicodedata.normalize("NFD", letra)[0]
        if letra.islower() and base in letras:
            corre[nombre] = letras[base]
    for nombre, k in corre.items():
        g = glyf[nombre]
        if g.numberOfContours > 0:
            g.coordinates.translate((-k, 0))
            g.recalcBounds(glyf)
    # Cada glifo debe quedar corrido -corre[glifo] (o 0). Un componente llega corrido por su propio ajuste pasado por
    # su matriz; la diferencia se compensa en su desplazamiento
    for nombre in fuente.getGlyphOrder():
        g = glyf[nombre]
        if not g.isComposite():
            continue
        meta = -corre.get(nombre, 0)
        for c in g.components:
            if hasattr(c, "firstPt"):
                continue
            (xx, xy), _ = c.transform if hasattr(c, "transform") else ((1, 0), (0, 1))
            propio = -corre.get(c.glyphName, 0)
            c.x += round(meta - propio * xx)
            c.y += round(-propio * xy)
    for nombre in fuente.getGlyphOrder():
        g = glyf[nombre]
        if g.isComposite():
            g.recalcBounds(glyf)
        avance, _ = hmtx[nombre]
        hmtx[nombre] = (avance - 2 * corre.get(nombre, 0), g.xMin if g.numberOfContours != 0 else 0)
    # Anclas de acentos sobre estas letras (para secuencias letra + acento combinante)
    for lookup in fuente["GPOS"].table.LookupList.Lookup:
        for sub in lookup.SubTable:
            sub = getattr(sub, "ExtSubTable", sub)
            if getattr(sub, "LookupType", lookup.LookupType) != 4:
                continue
            for glifo, registro in zip(sub.BaseCoverage.glyphs, sub.BaseArray.BaseRecord):
                if glifo in corre:
                    for ancla in registro.BaseAnchor:
                        if ancla is not None:
                            ancla.XCoordinate -= corre[glifo]
    return corre


def nombrar(fuente: TTFont, peso: int, estilo: str) -> None:
    ribbi = estilo in ("Regular", "Bold")
    familia = FAMILIA if ribbi else f"{FAMILIA} {estilo}"
    subfamilia = estilo if ribbi else "Regular"
    ps = f"{FAMILIA_PS}-{estilo}"
    nombres = fuente["name"]
    licencia = nombres.getDebugName(13)
    url_licencia = nombres.getDebugName(14)
    nombres.names = []
    valores = {
        0: COPYRIGHT,
        1: familia,
        2: subfamilia,
        3: f"{VERSION};BRTECH;{ps}",
        4: f"{FAMILIA} {estilo}",
        5: f"Version {VERSION}; basada en Sora 2.000",
        6: ps,
        8: "BR TECH Digital Systems",
        11: "https://www.brtechds.com",
        13: licencia,
        14: url_licencia,
    }
    if not ribbi:
        valores[16] = FAMILIA
        valores[17] = estilo
    for id_, texto in valores.items():
        nombres.setName(texto, id_, 3, 1, 0x409)  # Windows, Unicode, inglés (EE. UU.)
        nombres.setName(texto, id_, 1, 0, 0)  # Mac, Roman, inglés

    os2, head = fuente["OS/2"], fuente["head"]
    os2.usWeightClass = peso
    os2.achVendID = "BRTC"
    os2.fsSelection &= ~((1 << 0) | (1 << 5) | (1 << 6))  # sin itálica, negrita ni regular
    os2.fsSelection |= (1 << 5) if estilo == "Bold" else (1 << 6) if estilo == "Regular" else 0
    head.macStyle = 1 if estilo == "Bold" else 0
    head.fontRevision = float(VERSION)


def generar() -> None:
    if SALIDA.exists():
        shutil.rmtree(SALIDA)
    (SALIDA / "ttf").mkdir(parents=True)
    (SALIDA / "woff2").mkdir()
    for peso, estilo in PESOS.items():
        fuente = TTFont(BASE)
        instantiateVariableFont(fuente, {"wght": peso}, inplace=True, updateFontNames=False)
        for tabla in ("STAT", "DSIG"):  # STAT describe la variable y la firma ya no vale
            if tabla in fuente:
                del fuente[tabla]
        espaciar(fuente, ESPACIADO)
        apretar(fuente, APRETAR)
        nombrar(fuente, peso, estilo)
        fuente["OS/2"].recalcAvgCharWidth(fuente)
        archivo = f"{FAMILIA_PS}-{estilo}"
        fuente.save(SALIDA / "ttf" / f"{archivo}.ttf")
        fuente.flavor = "woff2"
        fuente.save(SALIDA / "woff2" / f"{archivo}.woff2")
        print(f"{archivo}: listo")

    MAQUETA.mkdir(parents=True, exist_ok=True)
    for woff2 in (SALIDA / "woff2").glob("*.woff2"):
        shutil.copy2(woff2, MAQUETA / woff2.name)

    licencia = LICENCIA_BASE.read_text(encoding="utf-8")
    (SALIDA / "OFL.txt").write_text(
        "Copyright 2026 BR TECH Digital Systems, con modificaciones sobre:\n" + licencia, encoding="utf-8"
    )


if __name__ == "__main__":
    generar()
