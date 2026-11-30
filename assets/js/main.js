/* ============================================================
   INTERPLUS HN — interacciones
   ============================================================ */
(() => {
  'use strict';

  const WHATSAPP = '50499440637';

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  const waLink = (text) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

  /* ---------- año ---------- */
  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- enlaces de WhatsApp ---------- */
  $$('[data-wa]').forEach((el) => {
    const plan = el.dataset.plan;
    const msg = plan
      ? `¡Hola INTERPLUS! Me interesa: ${plan}. ¿Me pueden confirmar cobertura y condiciones?`
      : '¡Hola INTERPLUS! Quiero información sobre internet, TV cable e IPTV.';
    el.setAttribute('href', waLink(msg));
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener');
  });

  /* ---------- cabecera al hacer scroll ---------- */
  const header = $('#header');
  const onScroll = () => {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- menú móvil ---------- */
  const menuBtn = $('#menuBtn');
  const nav = $('#nav');

  const closeMenu = () => {
    document.body.classList.remove('menu-open');
    if (menuBtn) {
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.setAttribute('aria-label', 'Abrir menú');
    }
  };

  if (menuBtn && nav) {
    menuBtn.addEventListener('click', () => {
      const open = document.body.classList.toggle('menu-open');
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
      if (open) requestAnimationFrame(() => $('a', nav)?.focus());
    });
    $$('a', nav).forEach((link) => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && document.body.classList.contains('menu-open')) {
        closeMenu();
        menuBtn.focus();
      }
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 900) closeMenu();
    });
  }

  /* ---------- acordeón de preguntas ---------- */
  const faqs = $$('.faq-item');
  faqs.forEach((item) => {
    item.addEventListener('toggle', () => {
      if (item.open) faqs.forEach((other) => { if (other !== item) other.open = false; });
    });
  });

  /* ---------- verificador de cobertura ---------- */
  const ZONES = [
    'la ceiba', 'la ceiba centro', 'barrio el imani', 'colonia satuye',
    'colonia 19 de septiembre', 'barrio la isla', 'residencial toronjal',
    'colonia las colinas', 'barrio solares nuevos', 'colonia zacate',
    'barrio el centro', 'barrio la gloria', 'colonia maria auxiliadora',
    'el porvenir', 'esparta', 'la masica', 'san francisco', 'tela',
    'arizona', 'jutiapa', 'sambo creek', 'corozal', 'atlantida',
    'res toronjal', 'toronjal', 'col satuye', 'la ceiba atlantida',
  ];

  const normalize = (value) =>
    value.toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();

  const zoneForm = $('#zoneForm');
  const zoneInput = $('#zoneInput');
  const zoneResult = $('#zoneResult');

  zoneForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const raw = (zoneInput?.value || '').trim();
    const clean = raw.replace(/[<>]/g, '');

    if (raw.length < 3) {
      if (zoneResult) {
        zoneResult.className = 'zone-result no';
        zoneResult.textContent = 'Escribe tu colonia o municipio para verificarlo.';
      }
      zoneInput?.focus();
      return;
    }

    const q = normalize(raw);
    const covered = ZONES.some((zone) => zone.includes(q) || q.includes(zone));

    if (zoneResult) {
      if (covered) {
        zoneResult.className = 'zone-result ok';
        zoneResult.innerHTML = `Tenemos cobertura en <strong>${clean}</strong>. Coordinamos la instalación al contratar. ` +
          `<a href="${waLink(`¡Hola! Verifiqué cobertura en ${raw} y quiero contratar.`)}" target="_blank" rel="noopener">Continuar por WhatsApp →</a>`;
      } else {
        zoneResult.className = 'zone-result no';
        zoneResult.innerHTML = `Aún no tenemos red confirmada en <strong>${clean}</strong>. Escríbenos y verificamos tu zona. ` +
          `<a href="${waLink(`¡Hola! Quiero saber si hay cobertura en ${raw}.`)}" target="_blank" rel="noopener">Consultar →</a>`;
      }
    }
  });

  /* ---------- barra móvil de contacto ---------- */
  const contactSection = $('#contacto');
  const mobileBar = $('#mobileBar');

  if (mobileBar) {
    let barThreshold = 600;
    const setBarThreshold = () => {
      const hero = document.querySelector('.hero');
      barThreshold = (hero ? hero.offsetHeight : 700) - 60;
    };
    const syncBar = () => {
      document.body.classList.toggle('bar-on', window.scrollY > barThreshold);
    };
    setBarThreshold();
    syncBar();
    window.addEventListener('scroll', syncBar, { passive: true });
    window.addEventListener('resize', () => { setBarThreshold(); syncBar(); });
  }

  if (contactSection && mobileBar && 'IntersectionObserver' in window) {
    const barObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        document.body.classList.toggle('contact-visible', entry.isIntersecting);
      });
    }, { rootMargin: '0px 0px -30% 0px', threshold: 0 });
    barObserver.observe(contactSection);
  }

  /* ---------- formulario de contacto ---------- */
  const form = $('#leadForm');
  const success = $('#formSuccess');

  const setError = (name, message) => {
    const input = $(`#${name}`);
    const errorEl = $(`[data-error-for="${name}"]`);
    input?.closest('.field')?.classList.toggle('invalid', Boolean(message));
    input?.setAttribute('aria-invalid', message ? 'true' : 'false');
    if (errorEl) errorEl.textContent = message || '';
  };

  form?.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = $('#name');
    const phone = $('#phone');
    const zone = $('#zone');
    const plan = $('#plan');
    let valid = true;

    if (!name.value.trim() || name.value.trim().length < 2) {
      setError('name', 'Escribe tu nombre.'); valid = false;
    } else setError('name', '');

    const digits = phone.value.replace(/\D/g, '');
    if (digits.length < 8) {
      setError('phone', 'Ingresa un número válido de 8 dígitos.'); valid = false;
    } else setError('phone', '');

    if (!zone.value.trim() || zone.value.trim().length < 3) {
      setError('zone', 'Indica tu colonia o municipio.'); valid = false;
    } else setError('zone', '');

    if (!valid) {
      form.querySelector('.field.invalid input')?.focus();
      return;
    }

    const msg =
      '¡Hola INTERPLUS! Quiero contratar un plan.\n\n' +
      `• Nombre: ${name.value.trim()}\n` +
      `• Teléfono: ${phone.value.trim()}\n` +
      `• Zona: ${zone.value.trim()}\n` +
      `• Plan: ${plan.value}\n\n` +
      '¿Me confirman cobertura y fecha de instalación?';

    window.open(waLink(msg), '_blank', 'noopener');

    if (success) {
      success.textContent = `Listo, ${name.value.trim().split(' ')[0]}. Abrimos WhatsApp con tus datos; si no se abrió, escríbenos al +504 9944-0637.`;
      success.classList.add('show');
    }
    form.reset();
  });
})();
