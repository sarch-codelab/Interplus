#!/usr/bin/env python3
"""Servidor local para la landing (sin caché).

Uso:
    python3 serve.py
    # http://localhost:3000

Envía Cache-Control: no-store para que la vista previa siempre tome la
última versión de index.html, el CSS incrustado, el JS y las imágenes.
"""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

PORT = 3000


class Handler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        super().end_headers()


if __name__ == "__main__":
    print(f"Landing INTERPLUS en http://0.0.0.0:{PORT} (sin caché)")
    ThreadingHTTPServer(("0.0.0.0", PORT), Handler).serve_forever()
