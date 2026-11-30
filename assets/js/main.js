/* ============================================================
   INTERPLUS HN — interacciones
   ============================================================ */
(() => {
  'use strict';

  /* Configura aquí el número real (código de país + número, sin + ni espacios) */
  const WHATSAPP = '50400000000';

  document.documentElement.classList.add('js-reveal');

  const $  = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const waLink = (text) =>
    `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

  /* ---------- año + enlaces WhatsApp ---------- */
  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();

  $$('[data-wa]').forEach((el) => {
    const plan = el.dataset.plan;
    const msg = plan
      ? `¡Hola INTERPLUS! Me interesa el plan ${plan}. ¿Me pueden dar disponibilidad en mi colonia?`
      : '¡Hola INTERPLUS! Quiero información sobre internet de fibra y TV cable.';
    el.setAttribute('href', waLink(msg));
    el.setAttribute('target', '_blank');
    el.setAttribute('rel', 'noopener');
  });

  /* ---------- header + barra de progreso ---------- */
  const header = $('#header');
  const bar = $('#scrollBar');
  let ticking = false;

  const onScroll = () => {
    const y = window.scrollY;
    header?.classList.toggle('is-scrolled', y > 24);
    if (bar) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = `${max > 0 ? (y / max) * 100 : 0}%`;
    }
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  /* ---------- menú móvil ---------- */
  const toggle = $('#navToggle');
  const nav = $('#primaryNav');
  const closeNav = () => {
    document.body.classList.remove('nav-open');
    toggle?.setAttribute('aria-expanded', 'false');
    toggle?.setAttribute('aria-label', 'Abrir menú');
  };
  toggle?.addEventListener('click', () => {
    const open = document.body.classList.toggle('nav-open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  });
  $$('a', nav).forEach((a) => a.addEventListener('click', closeNav));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeNav();
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 900) closeNav();
  });

  /* ---------- brillo que sigue al cursor ---------- */
  const glow = $('.cursor-glow');
  if (glow && !reduceMotion && window.matchMedia('(hover: hover)').matches) {
    let gx = window.innerWidth / 2, gy = window.innerHeight / 2;
    let cx = gx, cy = gy;
    window.addEventListener('pointermove', (e) => { gx = e.clientX; gy = e.clientY; }, { passive: true });
    const loop = () => {
      cx += (gx - cx) * 0.08;
      cy += (gy - cy) * 0.08;
      glow.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      requestAnimationFrame(loop);
    };
    loop();
  }

  /* ---------- inclinación suave del visual del hero ---------- */
  const frame = $('#heroFrame');
  if (frame && !reduceMotion && window.matchMedia('(hover: hover)').matches) {
    const parent = frame.parentElement;
    parent.addEventListener('pointermove', (e) => {
      const r = parent.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      frame.style.setProperty('--ry', (px * 5).toFixed(2));
      frame.style.setProperty('--rx', (-py * 5).toFixed(2));
    });
    parent.addEventListener('pointerleave', () => {
      frame.style.setProperty('--ry', 0);
      frame.style.setProperty('--rx', 0);
    });
  }

  /* ---------- botones magnéticos ---------- */
  if (!reduceMotion && window.matchMedia('(hover: hover)').matches) {
    $$('.magnetic').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.16;
        const y = (e.clientY - r.top - r.height / 2) * 0.22;
        btn.style.transform = `translate(${x}px, ${y}px)`;
      });
      btn.addEventListener('pointerleave', () => { btn.style.transform = ''; });
    });
  }

  /* ---------- contadores + medidor de velocidad ---------- */
  const animateNumber = (el) => {
    const target = parseFloat(el.dataset.target || '0');
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const duration = 1600;
    const start = performance.now();
    const fmt = (v) =>
      decimals > 0
        ? v.toFixed(decimals)
        : Math.round(v).toLocaleString('es-HN');
    if (reduceMotion) { el.textContent = fmt(target); return; }
    const step = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(target * eased);
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = fmt(target);
    };
    requestAnimationFrame(step);
  };

  const speedValue = $('#speedValue');
  const speedFill = $('#speedFill');
  if (speedValue) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateNumber(speedValue);
        if (speedFill) requestAnimationFrame(() => { speedFill.style.width = '94%'; });
        io.disconnect();
      });
    }, { threshold: 0.4 });
    io.observe(speedValue);
    if (reduceMotion && speedFill) speedFill.style.width = '94%';
  }

  /* ---------- reveal ---------- */
  const revealEls = $$('[data-reveal]');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach((el) => io.observe(el));
  }

  /* ---------- contadores de la franja de datos ---------- */
  const counters = $$('.count');
  if (counters.length && !reduceMotion && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateNumber(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });
    counters.forEach((c) => io.observe(c));
  } else {
    counters.forEach((c) => {
      const d = parseInt(c.dataset.decimals || '0', 10);
      c.textContent = d
        ? parseFloat(c.dataset.target).toFixed(d)
        : parseInt(c.dataset.target, 10).toLocaleString('es-HN');
    });
  }

  /* ---------- recomendador de plan ---------- */
  const range = $('#deviceRange');
  const out = $('#deviceOut');
  const recPlan = $('#recPlan');
  const recLink = $('#recLink');
  const PLANS = [
    { max: 4,  name: 'Esencial 300', url: '#plan-esencial', price: 'L 649' },
    { max: 10, name: 'Ultra 600',    url: '#plan-ultra', price: 'L 899' },
    { max: 20, name: 'Total 1000',   url: '#plan-total', price: 'L 1,249' },
  ];

  const updateRange = () => {
    if (!range) return;
    const v = parseInt(range.value, 10);
    const pct = ((v - range.min) / (range.max - range.min)) * 100;
    range.style.setProperty('--fill', `${pct}%`);
    if (out) out.textContent = `${v} dispositivo${v === 1 ? '' : 's'}`;
    const plan = PLANS.find((p) => v <= p.max) || PLANS[PLANS.length - 1];
    if (recPlan) recPlan.textContent = plan.name;
    if (recLink) { recLink.textContent = `Ver ${plan.name} · ${plan.price} →`; recLink.setAttribute('href', plan.url); }
  };
  range?.addEventListener('input', updateRange);
  updateRange();

  /* ---------- verificador de cobertura ---------- */
  const ZONES = [
    'lomas del guijarro', 'colonia palmira', 'boulevard morazan', 'el trapiche',
    'las minitas', 'colonia kennedy', 'hato de enmedio', 'villa nueva', 'la vega',
    'el pedregal', 'loarque', 'residencial el sitio', 'comayaguela', 'tegucigalpa',
    'valle de angeles', 'toncontin', 'florencia', 'loma linda', 'morazan',
    'mall multi plaza', 'aguas claras', 'cerro grande', 'residencial maya',
    'altos de la concepcion', 'santa rosa', 'el picacho', 'la concepcion',
    'barrio el centro', 'colonia modelo',
  ];

  const normalize = (str) =>
    str.toLowerCase()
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
    if (raw.length < 3) {
      if (zoneResult) {
        zoneResult.className = 'zone-result no';
        zoneResult.textContent = 'Escribe al menos el nombre de tu colonia para poder verificarla.';
      }
      zoneInput?.focus();
      return;
    }
    const q = normalize(raw);
    const covered = ZONES.some((z) => z.includes(q) || q.includes(z));
    if (zoneResult) {
      if (covered) {
        zoneResult.className = 'zone-result ok';
        zoneResult.innerHTML = `¡Buenas noticias! Ya tenemos fibra en <strong>${raw.replace(/[<>]/g, '')}</strong>. ` +
          `Instalación disponible en 24–48 h. <a href="${waLink(`¡Hola! Verifiqué cobertura en ${raw} y quiero contratar.`)}" target="_blank" rel="noopener">Agendar por WhatsApp →</a>`;
      } else {
        zoneResult.className = 'zone-result no';
        zoneResult.innerHTML = `Todavía no tenemos red en <strong>${raw.replace(/[<>]/g, '')}</strong>, pero estamos creciendo cada mes. ` +
          `<a href="${waLink(`¡Hola! Quisiera que INTERPLUS llegue a ${raw}. ¿Cuándo estará disponible?`)}" target="_blank" rel="noopener">Avísame cuando llegue →</a>`;
      }
    }
  });

  /* ---------- acordeón FAQ (uno a la vez) ---------- */
  const faqs = $$('.faq-item');
  faqs.forEach((item) => {
    item.addEventListener('toggle', () => {
      if (item.open) faqs.forEach((other) => { if (other !== item) other.open = false; });
    });
  });

  /* ---------- formulario de contacto ---------- */
  const form = $('#leadForm');
  const success = $('#formSuccess');

  const setError = (name, msg) => {
    const input = $(`#${name}`);
    const errorEl = $(`[data-error-for="${name}"]`);
    input?.closest('.field')?.classList.toggle('invalid', Boolean(msg));
    if (errorEl) errorEl.textContent = msg || '';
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
      setError('zone', 'Indica tu colonia o zona.'); valid = false;
    } else setError('zone', '');

    if (!valid) {
      form.querySelector('.field.invalid input')?.focus();
      return;
    }

    const msg =
      `¡Hola INTERPLUS! Quiero contratar un plan.\n\n` +
      `• Nombre: ${name.value.trim()}\n` +
      `• Teléfono: ${phone.value.trim()}\n` +
      `• Colonia: ${zone.value.trim()}\n` +
      `• Plan: ${plan.value}\n\n` +
      `¿Me confirman cobertura y fecha de instalación?`;

    window.open(waLink(msg), '_blank', 'noopener');

    if (success) {
      success.textContent = `¡Listo, ${name.value.trim().split(' ')[0]}! Abrimos WhatsApp con tus datos. Si no se abrió, escríbenos al mismo número.`;
      success.classList.add('show');
    }
    form.reset();
  });

  /* ---------- resaltado de la sección activa ---------- */
  const navLinks = $$('.primary-nav a[href^="#"]');
  const navSections = navLinks
    .map((a) => ({ link: a, section: document.querySelector(a.getAttribute('href')) }))
    .filter((item) => item.section);

  if (navSections.length) {
    const setActiveNav = () => {
      const probe = window.scrollY + window.innerHeight * 0.34;
      let current = null;
      navSections.forEach(({ link, section }) => {
        const top = section.getBoundingClientRect().top + window.scrollY;
        const bottom = top + section.offsetHeight;
        if (top <= probe && bottom > window.scrollY + 140) current = link;
      });
      navLinks.forEach((a) => a.classList.toggle('is-active', a === current));
    };
    window.addEventListener('scroll', () => requestAnimationFrame(setActiveNav), { passive: true });
    setActiveNav();
  }
})();
