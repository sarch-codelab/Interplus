# INTERPLUS HN — Landing page

Landing page hecha a la medida para **INTERPLUS HN**: internet, televisión por cable, IPTV y su
Canal 50 en La Ceiba y el departamento de Atlántida. HTML semántico, CSS propio y JavaScript
vanilla, sin frameworks. Contenido basado en el sitio actual
[interplus.odoo.com](https://interplus.odoo.com/) (`/pricing`, `/canales`,
`/servicios-especiales`, `/our-services` y `/contactus`).

## Ver el sitio

```bash
python3 serve.py
# http://localhost:3000
```

`serve.py` envía `Cache-Control: no-store` para que la vista previa siempre cargue la última
versión. También se puede usar `python3 -m http.server 3000 --bind 0.0.0.0`.

No hay dependencias externas. Se puede publicar en Vercel, Netlify, cPanel o GitHub Pages
apuntando a la raíz del repositorio.

## Dirección de diseño

Editorial y corporativa, sin efectos de plantilla: fondo papel (`#F6F5F1`), tinta
(`#0D1B2A`) y el azul de la marca (`#0F5BD8`). Titulares en **Archivo**, texto en
**Instrument Sans** y etiquetas en **JetBrains Mono**, las tres autoalojadas. Sin degradados,
neones, marquesinas ni animaciones de cursor.

La sección de TV es una banda a sangre en tinta con fotografía de sala y un distintivo
Canal 50; el plan Residencial se invierte en tinta para marcar la recomendación. La cobertura
va sobre un azul muy claro y, en móvil, aparece una barra fija con el precio de entrada y
WhatsApp después de pasar el hero.

El logo del cliente se usa en dos escalas:

- **Cabecera:** recorte circular del globo (`assets/img/brand/globe.webp`) + logotipo
  tipográfico `INTERPLUS HN`, porque el logo completo pierde legibilidad por debajo de ~150 px.
- **Pie de página:** logo completo a 220 px (`assets/img/brand/logo-full.webp`), donde sí se lee.
- **Favicon / apple-touch-icon:** el mismo globo recortado.

## Estructura

```
index.html                  Contenido y secciones (con el CSS ya incrustado)
build.py                    Incrusta assets/css/styles.css en index.html
serve.py                    Servidor local de vista previa, sin caché
assets/css/styles.css       Fuente del sistema visual (editar aquí y ejecutar build.py)
assets/js/main.js           Menú, acordeón, verificador de cobertura y formulario → WhatsApp
assets/fonts/               Archivo, Instrument Sans y JetBrains Mono (woff2)
assets/img/                 hero-family, tv-room, technician y coverage-la-ceiba
assets/img/brand/           logo-full.webp, globe.webp, favicon.png, apple-touch-icon.png
```

El CSS se incorpora dentro de `index.html` para que la página no dependa de una petición
externa al `.css` (algunas vistas previas la cachean o la bloquean). Después de editar
`assets/css/styles.css`, ejecutar:

```bash
python3 build.py
```

El JS sigue en `assets/js/main.js`.

## Qué incluye

- Portada con foto de familia, titular local y franja de precios reales.
- Banda de datos: 100 % ceibeños, Canal 50, internet + TV, cobertura en Atlántida.
- **Planes reales**: Básico L 600, Residencial L 800 (destacado) y Empresarial L 1,250.
- Promoción del sitio: 3 meses de internet gratis y canales premium el primer mes.
- **TV**: Canal 50, IPTV propia, canales nacionales/deportes y programas cristianos.
- **Cobertura**: buscador por colonia o municipio, lista de Atlántida y mapa de La Ceiba.
- Servicio local, proceso en tres pasos, FAQ en acordeón y formulario que arma el mensaje
  de WhatsApp con nombre, teléfono, zona y plan.
- Menú móvil a pantalla completa, foco visible, `prefers-reduced-motion` y textos alt.
- Datos estructurados `InternetServiceProvider` (JSON-LD).

## Datos tomados del sitio actual

- **Contacto:** WhatsApp/teléfono **+504 9944-0637**; **Res. Toronjal, La Ceiba, Honduras**.
- **Planes:** Básico L 600, Residencial L 800, Empresarial L 1,250 al mes.
- **Servicios:** internet, TV cable, Canal 50 propio, IPTV y programas cristianos.
- **Cobertura:** cablería a nivel departamental (La Ceiba y Atlántida).
- El sitio no publica velocidades en Mbps ni un correo funcional, así que la página no inventa
  esas cifras y usa WhatsApp como canal principal.

## QA

- **axe-core:** 0 violaciones WCAG 2.0/2.1 A y AA en 320, 390, 768, 1440 y 1920 px.
- **Sin desbordamiento horizontal** entre 320 y 1920 px.
- Probados: menú móvil (abrir/cerrar con Escape y devolver foco), acordeón, verificador de
  cobertura (acierto y fallo), validación del formulario y mensaje de WhatsApp.
- Peso aproximado de la primera visita: **< 1 MB**; todo autoalojado, sin peticiones a terceros.

## Antes de publicar

1. **WhatsApp:** `assets/js/main.js` → `const WHATSAPP = '50499440637';` (país + número, sin `+`).
   Los enlaces del HTML toman ese valor automáticamente.
2. **Precios y textos de planes:** en `index.html`, sección `#internet`. Confirmar nombres,
   precios y que “instalación gratis” aplique al plan Residencial.
3. **Promoción:** “3 meses de internet gratis + canales premium el primer mes” viene de la home
   del sitio; confirmar vigencia y condiciones. Si cambia, editar el bloque `.promo`.
4. **Cobertura:** la lista de zonas está en `ZONES` (`assets/js/main.js`) y en el `<datalist>` de
   `#cobertura`. Es orientativa: confirmar colonias y municipios con el cliente.
5. **Fotografías:** las cuatro fotos son imágenes de apoyo generadas para este mockup. Si el
   cliente tiene fotos reales de instalaciones, oficina o clientes, reemplazarlas manteniendo
   los nombres de archivo (`assets/img/hero-family.jpg`, `tv-room.jpg`, `technician.jpg`,
   `coverage-la-ceiba.jpg`).
6. **CSS:** si se edita `assets/css/styles.css`, ejecutar `python3 build.py` antes de publicar;
   el HTML es el que lleva el CSS incrustado.
7. **Redes sociales:** se quitaron los enlaces de Instagram y Facebook para no dejar `#` en
   producción. Agregar las URLs reales en el pie si existen.
8. **Legal:** “Términos” y “Privacidad” enlazan a `interplus.odoo.com/terms` y `/privacy`.
   Cambiar por las páginas definitivas del dominio nuevo.
9. **OG / dominio:** `og:image` usa una ruta relativa. Al publicar, conviene cambiarla por una
   URL absoluta y añadir `url` al JSON-LD.
10. **Formulario:** no hay backend; abre WhatsApp con el mensaje preparado. Si se quiere correo o
   CRM, sustituir el `submit` de `main.js` por un `fetch` al endpoint correspondiente.
11. **Horarios:** el sitio no publica un horario de atención, por eso no se incluyó.

## Créditos

- Logo: archivo proporcionado por INTERPLUS HN; se generaron recortes y versiones para web.
- Fotografías: generadas a la medida como material provisional.
- Tipografías: Archivo, Instrument Sans y JetBrains Mono (SIL Open Font License).
