"""
Genera src/components/brand/generated/logo-official.ts a partir del PDF vectorial del logo.
Uso: python -I scripts/logo-from-pdf.py assets/marca/logo-creacion-urbana-vector.pdf
Requiere PyMuPDF. Separa isotipo, nombre ("CREACIÓN URBANA") y bajada, cada uno con origen (0,0).
"""
import json
import re
import sys
from pathlib import Path

import pymupdf

SCALE = 4  # unidades del PDF (pt) → unidades del viewBox
OUT = Path(__file__).resolve().parent.parent / "src/components/brand/generated/logo-official.ts"

svg = pymupdf.open(sys.argv[1])[0].get_svg_image(text_as_path=True)

num = r"-?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?"


def parse_matrix(t):
    a, b, c, d, e, f = (float(x) for x in re.findall(num, t))
    return a, b, c, d, e, f


def transform_path(d, m):
    """Aplica la matriz a un path con comandos absolutos (M L H V C Q Z). Devuelve (d, puntos)."""
    a, b, c, dd, e, f = m
    tokens = re.findall(rf"[A-Za-z]|{num}", d)
    out, pts = [], []
    i, cmd = 0, None
    cx = cy = 0.0
    arity = {"M": 2, "L": 2, "H": 1, "V": 1, "C": 6, "Q": 4, "Z": 0}

    def tp(x, y):
        X = (a * x + c * y + e) * SCALE
        Y = (b * x + dd * y + f) * SCALE
        pts.append((X, Y))
        return f"{X:.1f} {Y:.1f}"

    while i < len(tokens):
        t = tokens[i]
        if t.isalpha():
            if t not in arity:
                raise ValueError(f"comando no soportado: {t}")
            cmd = t
            i += 1
            if cmd == "Z":
                out.append("Z")
                continue
        n = arity[cmd]
        args = [float(x) for x in tokens[i : i + n]]
        i += n
        if cmd in "ML":
            cx, cy = args
            out.append(f"{cmd}{tp(cx, cy)}")
            if cmd == "M":
                cmd = "L"  # pares implícitos tras M son L
        elif cmd == "H":
            cx = args[0]
            out.append(f"L{tp(cx, cy)}")
        elif cmd == "V":
            cy = args[0]
            out.append(f"L{tp(cx, cy)}")
        elif cmd == "C":
            p = [tp(args[k], args[k + 1]) for k in (0, 2, 4)]
            cx, cy = args[4], args[5]
            out.append("C" + " ".join(p))
        elif cmd == "Q":
            p = [tp(args[k], args[k + 1]) for k in (0, 2)]
            cx, cy = args[2], args[3]
            out.append("Q" + " ".join(p))
    return "".join(out), pts


glyphs = {m.group(1): m.group(2) for m in re.finditer(r'<path id="(font_[\d_]+)" d="([^"]*)"', svg)}

iso, word, tag = [], [], []
# Formas del isotipo (y la llavecita de la puerta): paths con transform y relleno claro (no los fondos).
for m in re.finditer(r'<path transform="(matrix\([^)]*\))" d="([^"]*)" fill="(#[0-9a-f]+)"', svg):
    if m.group(3).lower() in ("#ffefef", "#fff0f0") or "fill-rule" in m.group(0):
        iso.append(transform_path(m.group(2), parse_matrix(m.group(1))))
for m in re.finditer(r'<use data-text="[^"]*" xlink:href="#(font_(\d+)_\d+)" transform="(matrix\([^)]*\))"', svg):
    d = glyphs.get(m.group(1), "")
    if not d:
        continue
    part = word if m.group(2) == "8" else tag
    part.append(transform_path(d, parse_matrix(m.group(3))))


def build(parts, pad=0.0):
    pts = [p for _, ps in parts for p in ps]
    x0, y0 = min(p[0] for p in pts) - pad, min(p[1] for p in pts) - pad
    x1, y1 = max(p[0] for p in pts) + pad, max(p[1] for p in pts) + pad

    def shift(d):
        vals = iter(re.findall(num, d))
        out, k = [], 0

        def repl(mo):
            nonlocal k
            v = float(mo.group(0))
            r = v - (x0 if k % 2 == 0 else y0)
            k += 1
            return f"{r:.1f}"

        return re.sub(num, repl, d)

    d = "".join(shift(d) for d, _ in parts)
    return {"d": d, "width": round(x1 - x0, 1), "height": round(y1 - y0, 1)}


print(f"iso: {len(iso)} formas · nombre: {len(word)} glifos · bajada: {len(tag)} glifos")
if not (iso and word and tag):
    sys.exit("No se encontraron todas las partes del logo.")

parts = {
    "LOGO_ISO": build(iso),
    "LOGO_WORD": build(word),
    "LOGO_TAG": build(tag),
    "LOGO_FULL": build(iso + word + tag),
}
lines = [
    "// Logo oficial (PDF vectorial de la marca, tipografía Montserrat Bold), separado en isotipo,",
    "// nombre y bajada. Cada parte tiene su propio origen (0,0). Generado por scripts/logo-from-pdf.py: no editar a mano.",
]
lines += [f"export const {k} = {json.dumps(v)} as const;" for k, v in parts.items()]
OUT.write_text("\n".join(lines) + "\n", encoding="utf8")
for k, v in parts.items():
    print(k, v["width"], "x", v["height"], len(v["d"]), "chars")
