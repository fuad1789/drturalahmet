/* ==========================================================================
   BLOOM — runtime
   Config apply + renderers + before/after drag slider + FAQ + sticky CTA
   ========================================================================== */

(() => {
  'use strict';

  const CFG = window.KOSMETOLOQ_CONFIG || {};

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const getByPath = (obj, path) => path.split('.').reduce((o, k) => (o == null ? o : o[k]), obj);

  const waUrl = (msg) => {
    const num = CFG.contact?.whatsappNumber || '';
    const text = encodeURIComponent(msg || CFG.contact?.whatsappMessage || '');
    return `https://wa.me/${num}?text=${text}`;
  };
  const telUrl  = () => `tel:${(CFG.contact?.phoneTel || '').replace(/\s/g, '')}`;
  const mailUrl = () => `mailto:${CFG.contact?.email || ''}`;

  /* ---------------- Apply config ----------------- */
  function applyConfig() {
    $$('[data-cfg-text]').forEach((el) => {
      const val = getByPath(CFG, el.dataset.cfgText);
      if (val != null) el.textContent = val;
    });
    $$('[data-cfg-html]').forEach((el) => {
      const val = getByPath(CFG, el.dataset.cfgHtml);
      if (val != null) el.innerHTML = val;
    });
    $$('[data-cfg-attr]').forEach((el) => {
      el.dataset.cfgAttr.split(';').forEach((pair) => {
        const [attr, path] = pair.split(':').map((s) => s.trim());
        if (!attr || !path) return;
        let val;
        if (path === '__tel__') val = telUrl();
        else if (path === '__mail__') val = mailUrl();
        else val = getByPath(CFG, path);
        if (val != null) el.setAttribute(attr, val);
      });
    });
    $$('[data-cfg-wa]').forEach((el) => {
      const msgPath = el.dataset.cfgWa;
      const msg = msgPath ? getByPath(CFG, msgPath) : null;
      el.setAttribute('href', waUrl(msg));
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener');
    });
  }

  /* ---------------- Renderers ----------------- */

  function renderNavLinks(el) {
    const links = CFG.nav?.links || [];
    el.innerHTML = links.map((l) => `<li><a href="${l.href}">${l.label}</a></li>`).join('');
  }

  function renderNavLinksMobile(el) {
    const links = CFG.nav?.links || [];
    el.innerHTML = links.map((l) => `<li><a href="${l.href}">${l.label}</a></li>`).join('');
  }

  // Hero title — split by \n, mark titleAccent word italic
  function renderHeroTitle(el) {
    const t = CFG.hero?.title || '';
    const accent = CFG.hero?.titleAccent;
    const lines = t.split('\n');
    el.innerHTML = lines.map((line) => {
      let html = line;
      if (accent && line.includes(accent)) {
        html = line.replace(accent, `<em>${accent}</em>`);
      }
      return `<span>${html}</span>`;
    }).join('');
  }

  function renderHeroStats(el) {
    const stats = CFG.hero?.stats || [];
    el.innerHTML = stats.map((s) => `
      <li class="hero__stat">
        <span class="hero__stat-n">${s.n}</span>
        <span class="hero__stat-label">${s.label}</span>
      </li>
    `).join('');
  }

  function renderTrustBrands(el) {
    const items = CFG.trust?.brands || [];
    el.innerHTML = items.map((b) => `<li>${b}</li>`).join('');
  }

  function renderServices(el) {
    const items = CFG.services?.items || [];
    const firstLetter = (name) => {
      const clean = String(name || '').replace(/<[^>]+>/g, '').trim();
      return clean.charAt(0).toUpperCase();
    };

    el.innerHTML = items.map((s, i) => {
      const accentClass = s.accent ? ` card--${s.accent}` : '';
      const num = String(i + 1).padStart(2, '0');
      let tag = '';
      if (s.tag) {
        const cls = s.tag === 'Pulsuz' ? 'card__tag card__tag--free'
                 : 'card__tag card__tag--accent';
        tag = `<span class="${cls}">${s.tag}</span>`;
      }
      return `
        <li class="card reveal${accentClass}">
          <span class="card__watermark" aria-hidden="true">${firstLetter(s.name)}</span>
          <div class="card__top">
            <span class="card__num">${num}</span>
            ${tag}
          </div>
          <div class="card__body">
            <h3 class="card__name">${s.name}</h3>
            <p class="card__text">${s.body}</p>
          </div>
          <div class="card__foot">
            <span class="card__price">${s.price}</span>
            <span class="card__unit">${s.unit || ''}</span>
          </div>
        </li>
      `;
    }).join('');
  }

  function renderGalleryMini(el) {
    const items = CFG.gallery?.items || [];
    const labels = CFG.gallery?.labels || { before: 'Əvvəl', after: 'Sonra' };

    el.innerHTML = items.map((g) => {
      // Combined image mode (single file with before+after inside)
      if (g.image) {
        return `
          <article class="ba-mini reveal">
            <div class="ba-mini__frame">
              <span class="ba-mini__chip">${labels.before} · ${labels.after}</span>
              <img src="${g.image}" alt="${g.name}" loading="lazy" />
            </div>
            <div class="ba-mini__info">
              <span class="ba-mini__name">${g.name}</span>
              <span class="ba-mini__meta">${g.meta}</span>
            </div>
          </article>
        `;
      }
      // Separate before/after mode (fallback)
      return `
        <article class="ba-mini reveal">
          <div class="ba-mini__pair">
            <div class="ba-mini__half ba-mini__half--before">
              <span class="ba-mini__half-label">${labels.before}</span>
              <img src="${g.before}" alt="${g.name} — əvvəl" loading="lazy" />
            </div>
            <div class="ba-mini__half ba-mini__half--after">
              <span class="ba-mini__half-label">${labels.after}</span>
              <img src="${g.after}" alt="${g.name} — sonra" loading="lazy" />
            </div>
          </div>
          <div class="ba-mini__info">
            <span class="ba-mini__name">${g.name}</span>
            <span class="ba-mini__meta">${g.meta}</span>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderAboutParagraphs(el) {
    const paras = CFG.about?.paragraphs || [];
    el.innerHTML = paras.map((p) => `<p>${p}</p>`).join('');
  }

  function renderAboutFacts(el) {
    const facts = CFG.about?.facts || [];
    el.innerHTML = facts.map((f) => `<dt>${f.label}</dt><dd>${f.value}</dd>`).join('');
  }

  function renderFaq(el) {
    const items = CFG.faq?.items || [];
    el.innerHTML = items.map((f, i) => `
      <details class="faq-item reveal"${i === 0 ? ' open' : ''}>
        <summary class="faq-item__q">
          <span>${f.q}</span>
          <span class="faq-item__icon" aria-hidden="true">+</span>
        </summary>
        <div class="faq-item__a">${f.a}</div>
      </details>
    `).join('');
  }

  function renderSocials(el) {
    const s = CFG.contact?.socials || {};
    const items = [
      s.instagram  ? { label: 'Instagram',   url: s.instagram  } : null,
      s.tiktok     ? { label: 'TikTok',      url: s.tiktok     } : null,
      s.googleMaps ? { label: 'Google Maps', url: s.googleMaps } : null,
      { label: 'WhatsApp', url: waUrl(), ext: true },
    ].filter(Boolean);
    el.innerHTML = items.map((it) => {
      const extra = it.ext ? ' target="_blank" rel="noopener"' : '';
      return `<li><a href="${it.url}"${extra}>${it.label}</a></li>`;
    }).join('');
  }

  function applyTheme() {
    const theme = CFG.theme || {};
    const root = document.documentElement;
    Object.entries(theme).forEach(([k, v]) => {
      if (v) root.style.setProperty(`--${k}`, v);
    });
  }

  function renderAll() {
    $$('[data-render]').forEach((el) => {
      switch (el.dataset.render) {
        case 'navLinks':          renderNavLinks(el); break;
        case 'navLinksMobile':    renderNavLinksMobile(el); break;
        case 'heroTitle':         renderHeroTitle(el); break;
        case 'heroStats':         renderHeroStats(el); break;
        case 'trustBrands':       renderTrustBrands(el); break;
        case 'services':          renderServices(el); break;
        case 'galleryMini':       renderGalleryMini(el); break;
        case 'aboutParagraphs':   renderAboutParagraphs(el); break;
        case 'aboutFacts':        renderAboutFacts(el); break;
        case 'faq':               renderFaq(el); break;
        case 'socials':           renderSocials(el); break;
      }
    });
  }

  /* ---------------- Face map — tap/hover interactions ----------- */
  function initFaceMap() {
    const root = $('#faceMap');
    if (!root) return;
    const zones = $$('.face-zone', root);
    if (!zones.length) return;

    const isTouch = matchMedia('(hover: none)').matches || ('ontouchstart' in window);

    // On touch devices, clicks toggle active state (one at a time)
    if (isTouch) {
      zones.forEach((zone) => {
        const dot = $('.face-zone__dot', zone);
        if (!dot) return;
        dot.addEventListener('click', (e) => {
          e.preventDefault();
          const wasActive = zone.classList.contains('is-active');
          zones.forEach((z) => z.classList.remove('is-active'));
          if (!wasActive) zone.classList.add('is-active');
        });
      });

      // Close when tapping outside face map
      document.addEventListener('click', (e) => {
        if (!root.contains(e.target)) {
          zones.forEach((z) => z.classList.remove('is-active'));
        }
      });
    } else {
      // Desktop: clicks also toggle (keyboard accessible). Hover handled by CSS.
      zones.forEach((zone) => {
        const dot = $('.face-zone__dot', zone);
        if (!dot) return;
        dot.addEventListener('focus', () => {
          zones.forEach((z) => z.classList.remove('is-active'));
          zone.classList.add('is-active');
        });
        dot.addEventListener('blur', () => {
          zone.classList.remove('is-active');
        });
      });
    }

    // Escape key closes all tooltips
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        zones.forEach((z) => z.classList.remove('is-active'));
        if (document.activeElement?.classList?.contains('face-zone__dot')) {
          document.activeElement.blur();
        }
      }
    });
  }

  /* ---------------- Before/After drag slider ----------------- */
  function initBaSlider() {
    const slider = $('#baSlider');
    if (!slider) return;
    const before = $('#baBefore', slider);
    const handle = $('#baHandle', slider);
    if (!before || !handle) return;

    let dragging = false;
    let rect = null;

    const setPosition = (clientX) => {
      if (!rect) rect = slider.getBoundingClientRect();
      const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
      const pct = (x / rect.width) * 100;
      const clipRight = 100 - pct;
      before.style.setProperty('--clip-right', `${clipRight}%`);
      handle.style.left = `${pct}%`;
    };

    const onDown = (e) => {
      dragging = true;
      rect = slider.getBoundingClientRect();
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      setPosition(clientX);
      e.preventDefault();
    };
    const onMove = (e) => {
      if (!dragging) return;
      const clientX = e.touches ? e.touches[0].clientX : e.clientX;
      setPosition(clientX);
    };
    const onUp = () => { dragging = false; rect = null; };

    slider.addEventListener('mousedown', onDown);
    slider.addEventListener('touchstart', onDown, { passive: false });
    window.addEventListener('mousemove', onMove);
    window.addEventListener('touchmove', onMove, { passive: true });
    window.addEventListener('mouseup', onUp);
    window.addEventListener('touchend', onUp);
    window.addEventListener('resize', () => { rect = null; });

    // Initial position hint - subtle auto-wiggle
    setTimeout(() => {
      let pct = 50;
      const wiggle = setInterval(() => {
        pct = pct === 50 ? 40 : 50;
        before.style.setProperty('--clip-right', `${100 - pct}%`);
        handle.style.left = `${pct}%`;
      }, 700);
      setTimeout(() => {
        clearInterval(wiggle);
        before.style.setProperty('--clip-right', '50%');
        handle.style.left = '50%';
      }, 2000);
    }, 700);
  }

  /* ---------------- Nav scroll + mobile menu ----------------- */
  function initNavScroll() {
    const nav = $('#nav');
    if (!nav) return;

    const onScroll = () => {
      nav.classList.toggle('is-scrolled', window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const burger = $('#navBurger', nav);
    if (burger) {
      burger.addEventListener('click', () => {
        const open = nav.classList.toggle('is-open');
        burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    }

    // Close mobile menu on link click
    $$('.nav__menu a', nav).forEach((a) => {
      a.addEventListener('click', () => {
        nav.classList.remove('is-open');
        if (burger) burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ---------------- Sticky CTA ----------------- */
  function initStickyCta() {
    const cta = $('#stickyCta');
    if (!cta) return;
    const hero = $('.hero');
    const threshold = hero ? hero.offsetHeight * 0.7 : 500;
    const onScroll = () => {
      cta.classList.toggle('is-visible', window.scrollY > threshold);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------------- Scroll reveal ----------------- */
  function initReveal() {
    const reveals = $$('.reveal');
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            io.unobserve(e.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
      reveals.forEach((el) => io.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add('is-visible'));
    }

    $$('.service-grid .card').forEach((el, i) => {
      el.style.transitionDelay = `${i * 70}ms`;
    });
    $$('.ba-grid .ba-mini').forEach((el, i) => {
      el.style.transitionDelay = `${i * 90}ms`;
    });
    $$('.faq__list .faq-item').forEach((el, i) => {
      el.style.transitionDelay = `${i * 50}ms`;
    });
  }

  /* ---------------- Smooth scroll ----------------- */
  function initSmoothScroll() {
    $$('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', (e) => {
        const id = link.getAttribute('href');
        if (!id || id === '#') return;
        const target = $(id);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
  }

  function boot() {
    applyTheme();
    renderAll();
    applyConfig();
    initNavScroll();
    initStickyCta();
    initReveal();
    initSmoothScroll();
    initBaSlider();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
