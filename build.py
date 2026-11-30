#!/usr/bin/env python3
"""Incorpora assets/css/styles.css dentro de index.html.

El CSS se sirve inline para que la landing no dependa de una petición
externa al archivo .css (útil en vistas previas que cachean o bloquean
hojas de estilo). Después de editar styles.css, ejecutar:

    python3 build.py
"""
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parent
html_path = ROOT / "index.html"
css_path = ROOT / "assets" / "css" / "styles.css"

html = html_path.read_text(encoding="utf-8")
css = css_path.read_text(encoding="utf-8")

# Las fuentes viven en assets/fonts; al pasar el CSS al HTML hay que
# ajustar las rutas relativas que tenía el archivo .css.
css = css.replace("../fonts/", "assets/fonts/")

if "</style" in css.lower():
    raise SystemExit("El CSS contiene '</style>' y no se puede incrustar.")

html, n = re.subn(
    r"/\* BUILD:CSS \*/.*?/\* /BUILD:CSS \*/",
    lambda _: "/* BUILD:CSS */\n" + css + "\n/* /BUILD:CSS */",
    html,
    flags=re.S,
)
if n != 1:
    raise SystemExit("No se encontró el bloque /* BUILD:CSS */ en index.html.")

html_path.write_text(html, encoding="utf-8")
print(f"index.html actualizado ({len(css):,} caracteres de CSS incrustados).")
