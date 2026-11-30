# INTERPLUS HN — Landing page

Landing page hecha a la medida para **INTERPLUS HN**: internet, televisión por cable, IPTV y su Canal 50
en La Ceiba y el departamento de Atlántida. Sin frameworks ni plantillas: HTML semántico, CSS propio y
JavaScript vanilla. Ligera, responsive y lista para publicar en cualquier hosting estático (Vercel,
Netlify, cPanel, GitHub Pages).

**Contenido basado en el sitio actual [interplus.odoo.com](https://interplus.odoo.com/):**
`/pricing`, `/canales`, `/servicios-especiales`, `/our-services` y `/contactus`.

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

- **Hero** con visual de fibra, tarjeta de señal en vivo (Canal 50) y promo de temporada.
- **Planes reales**: Básico L 600, Residencial L 800 y Empresarial L 1,250, con recomendador interactivo.
- **TV cable e IPTV** con los servicios reales: Canal 50 propio, IPTV, canales nacionales y programas cristianos.
- **Bento de experiencia** con imágenes y testimonio.
- **Cobertura** con verificador de colonias y municipios de La Ceiba / Atlántida, y mapa con pines animados.
- **Proceso en 3 pasos**, testimonios, FAQ en acordeón y formulario que arma el mensaje de WhatsApp.
- Botón flotante de WhatsApp, menú móvil, animaciones con `prefers-reduced-motion`, foco visible y textos alt.
- Autoalojado: cero peticiones a terceros (fuentes incluidas). Menos de 2 MB en la primera visita.
- Datos estructurados `InternetServiceProvider` (JSON-LD) para buscadores.
- Auditado con axe-core: 0 violaciones WCAG 2 A/AA. Sin desbordamiento horizontal de 320 px a 1920 px.

## Datos tomados del sitio actual

- **Contacto:** WhatsApp/teléfono **+504 9944-0637** y dirección **Res. Toronjal, La Ceiba, Honduras**.
- **Planes:** Básico L 600, Residencial L 800, Empresarial L 1,250 (mensuales).
- **Servicios:** internet, señal televisiva, Canal 50 propio, IPTV, programas cristianos.
- **Cobertura:** cablería a nivel departamental (La Ceiba y Atlántida).

El sitio no publica velocidades en Mbps ni un correo funcional (muestra `info@sucompañía.example.com`),
así que la página evita cifras de velocidad y usa el WhatsApp como canal principal.

## Antes de publicar (importante)

Estos puntos conviene verificarlos con el cliente:

1. **WhatsApp:** `assets/js/main.js` → `const WHATSAPP = '50499440637';` (código de país + número, sin `+`).
   Los enlaces del HTML se actualizan solos a partir de esa constante.
2. **Teléfono y dirección:** ya están los del sitio; revisar que sigan vigentes.
3. **Precios y nombre de los planes:** en `index.html`, sección `#planes` y `PLANS` en `assets/js/main.js`.
4. **Cobertura:** lista `ZONES` en `assets/js/main.js` y etiquetas de `#cobertura`. Confirmar las colonias
   y municipios donde ya hay red.
5. **Promoción:** “3 meses de internet gratis + canales premium el primer mes” proviene de la home del sitio.
   Confirmar vigencia y condiciones antes de publicar.
6. **Testimonios y cifras:** los nombres, colonias y citas son de ejemplo; reemplázalos por clientes reales.
7. **Redes sociales y enlaces legales:** footer (Instagram, Facebook, términos, privacidad) están en `#`.
8. **Formulario:** hoy abre WhatsApp con los datos; si prefieres correo o CRM, cambia el `submit` en
   `main.js` por un `fetch` a tu endpoint.

## Créditos

Fotografías e imagen de textura generadas a la medida para este proyecto (libres de licencias de stock).
