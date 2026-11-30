# INTERPLUS HN — Landing page

Landing page hecha a la medida para **INTERPLUS HN** (internet de fibra óptica y TV cable, Honduras).
Sin frameworks ni plantillas: HTML semántico, CSS propio y JavaScript vanilla. Ligera, responsive y lista
para publicar en cualquier hosting estático (Vercel, Netlify, cPanel, GitHub Pages).

## Ver el sitio

```bash
python3 -m http.server 3000 --bind 0.0.0.0
# http://localhost:3000
```

## Estructura

```
index.html                 Contenido y secciones
assets/css/styles.css      Sistema visual completo (tokens, componentes, responsive)
assets/js/main.js          Interacciones (menú, reveal, contadores, slider, cobertura, formulario)
assets/fonts/              Sora, Instrument Sans y JetBrains Mono autoalojadas (woff2)
assets/img/                Fotografías generadas a la medida + textura de tejido
assets/img/logo-mark.svg   Isotipo abstracto (señal + plus)
```

## Qué incluye

- **Hero** con visual de fibra, medidor de velocidad animado y tarjeta de datos flotante.
- **Planes** con recomendador interactivo (“¿cuántos dispositivos conectas?”).
- **TV Cable Plus** con empaquetado y precio.
- **Bento de experiencia** con imágenes y testimonio.
- **Cobertura** con verificador de colonias (Tegucigalpa / Comayagüela) y mapa con pines animados.
- **Proceso en 3 pasos**, testimonios, FAQ en acordeón y formulario que arma el mensaje de WhatsApp.
- Botón flotante de WhatsApp, menú móvil, animaciones con `prefers-reduced-motion`, foco visible y textos alt.
- Autoalojado: cero peticiones a terceros (fuentes incluidas). Pesa menos de 2 MB la primera visita.
- Datos estructurados `InternetServiceProvider` (JSON-LD) para buscadores.
- Auditado con axe-core: 0 violaciones WCAG 2 A/AA. Sin desbordamiento horizontal de 320 px a 1920 px.

## Antes de publicar (importante)

Estos valores son **de ejemplo** y debes reemplazarlos por los reales:

1. **WhatsApp:** `assets/js/main.js` → `const WHATSAPP = '50400000000';` (código de país + número, sin `+`).
   Los enlaces del HTML se actualizan solos a partir de esa constante.
2. **Teléfono y correo:** buscar `+504 0000-0000` y `hola@interplus.hn` en `index.html`.
3. **Precios y velocidades:** en `index.html`, sección `#planes` (y los precios del recomendador en
   `PLANS` dentro de `assets/js/main.js`).
4. **Cobertura:** `ZONES` en `assets/js/main.js` (lista de colonias) y las etiquetas de `#cobertura`.
5. **Métricas de la franja de datos:** 99.9 %, 12,000 hogares, 4 ms. Cámbialas por cifras verificables.
6. **Redes sociales y enlaces legales:** footer (`#` de Instagram, Facebook, términos, privacidad).
7. **Formulario:** hoy abre WhatsApp con los datos; si prefieres correo o CRM, cambia el `submit` en
   `main.js` por un `fetch` a tu endpoint.

## Créditos

Fotografías e imagen de textura generadas a la medida para este proyecto (libres de licencias de stock).
