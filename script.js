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
        ${s.img ? `<span class="hero__stat-circle"><img src="${s.img}" alt="${s.alt || ''}" loading="lazy" /></span>` : ''}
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
      // Instagram reel / post — custom cover card (opens Instagram in new tab)
      if (g.url) {
        const cover = g.cover || '';
        return `
          <a class="ba-mini ba-mini--reel reveal"
             href="${g.url}"
             target="_blank"
             rel="noopener"
             aria-label="Instagram-da izlə">
            <div class="ba-mini__reel">
              <img src="${cover}" alt="Instagram reel" loading="lazy" />
              <span class="ba-mini__play" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
                  <path d="M8 5v14l11-7z"/>
                </svg>
              </span>
              <span class="ba-mini__ig-badge" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8">
                  <rect x="3" y="3" width="18" height="18" rx="5" ry="5"/>
                  <circle cx="12" cy="12" r="4"/>
                  <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none"/>
                </svg>
                Instagram
              </span>
            </div>
          </a>
        `;
      }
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

  /* ---------------- Before/After slider — intent-aware drag ----------------
     touch-action: pan-y lets the browser handle vertical scroll; we only
     engage the drag once horizontal intent is clear (dx > dy + threshold). */
  function initBaSlider() {
    const slider = $('#baSlider');
    if (!slider) return;
    const before = $('#baBefore', slider);
    const handle = $('#baHandle', slider);
    if (!before || !handle) return;

    const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

    let pct = 50;
    const setPct = (p) => {
      pct = clamp(p, 0, 100);
      before.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
      before.style.webkitClipPath = `inset(0 ${100 - pct}% 0 0)`;
      handle.style.left = `${pct}%`;
      slider.setAttribute('aria-valuenow', String(Math.round(pct)));
    };
    setPct(50);

    const pctFromEvent = (e) => {
      const rect = slider.getBoundingClientRect();
      const x = clamp(e.clientX - rect.left, 0, rect.width);
      return (x / rect.width) * 100;
    };

    const H_THRESHOLD = 5;  // horizontal px before we engage drag
    const V_THRESHOLD = 8;  // vertical px before we release to browser scroll

    let downPos = null;
    let dragging = false;
    let moved = false;
    let abandoned = false;

    slider.addEventListener('pointerdown', (e) => {
      // Only primary button for mouse
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      downPos = { x: e.clientX, y: e.clientY, id: e.pointerId };
      dragging = false;
      moved = false;
      abandoned = false;
    });

    slider.addEventListener('pointermove', (e) => {
      if (!downPos || abandoned) return;
      const dx = e.clientX - downPos.x;
      const dy = e.clientY - downPos.y;
      const adx = Math.abs(dx);
      const ady = Math.abs(dy);

      if (!dragging) {
        // Vertical intent first → release so browser can scroll
        if (ady > V_THRESHOLD && ady > adx) {
          abandoned = true;
          return;
        }
        // Horizontal intent → engage drag + capture pointer
        if (adx > H_THRESHOLD && adx >= ady) {
          dragging = true;
          moved = true;
          try { slider.setPointerCapture(e.pointerId); } catch (_) {}
          slider.classList.add('is-dragging');
        }
      }

      if (dragging) {
        setPct(pctFromEvent(e));
        // Only preventDefault while actively dragging
        if (e.cancelable) e.preventDefault();
      }
    });

    const endPointer = (e) => {
      if (!downPos) return;
      if (dragging) {
        try { slider.releasePointerCapture(e.pointerId); } catch (_) {}
      }
      dragging = false;
      moved = false;
      abandoned = false;
      downPos = null;
      slider.classList.remove('is-dragging');
    };
    slider.addEventListener('pointerup', endPointer);
    slider.addEventListener('pointercancel', endPointer);
    slider.addEventListener('lostpointercapture', endPointer);

    // Keyboard accessibility
    slider.addEventListener('keydown', (e) => {
      const step = e.shiftKey ? 10 : 2;
      if (e.key === 'ArrowLeft')       { setPct(pct - step); e.preventDefault(); }
      else if (e.key === 'ArrowRight') { setPct(pct + step); e.preventDefault(); }
      else if (e.key === 'Home')       { setPct(0);          e.preventDefault(); }
      else if (e.key === 'End')        { setPct(100);        e.preventDefault(); }
    });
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

    const html = document.documentElement;
    const setLocked = (locked) => {
      html.classList.toggle('nav-locked', locked);
    };

    const burger = $('#navBurger', nav);
    if (burger) {
      burger.addEventListener('click', () => {
        const open = nav.classList.toggle('is-open');
        burger.setAttribute('aria-expanded', open ? 'true' : 'false');
        setLocked(open);
      });
    }

    // Close mobile menu on link click
    $$('.nav__menu a', nav).forEach((a) => {
      a.addEventListener('click', () => {
        nav.classList.remove('is-open');
        if (burger) burger.setAttribute('aria-expanded', 'false');
        setLocked(false);
      });
    });

    // Close mobile menu on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        if (burger) burger.setAttribute('aria-expanded', 'false');
        setLocked(false);
      }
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

  /* ---------------- Move before/after slider to hero on mobile ----- */
  function initMobileHeroSlider() {
    const slider  = $('.ba-featured');
    const hero    = $('.hero');
    const results = $('.results');
    const heroMedia = $('.hero__media');
    if (!slider || !hero || !results) return;

    const mq = matchMedia('(max-width: 640px)');

    const apply = () => {
      const isMobile = mq.matches;
      if (isMobile && slider.parentElement !== hero) {
        // Move slider into hero, just before the hidden portrait figure
        hero.insertBefore(slider, heroMedia || null);
        hero.classList.add('hero--has-slider');
      } else if (!isMobile && slider.parentElement !== results) {
        // Return slider to results, after the section head
        const head = results.querySelector('.section-head');
        if (head) head.insertAdjacentElement('afterend', slider);
        else results.insertBefore(slider, results.firstChild);
        hero.classList.remove('hero--has-slider');
      }
    };

    apply();

    // Debounced resize handler
    let t;
    const onResize = () => {
      clearTimeout(t);
      t = setTimeout(apply, 120);
    };
    if (mq.addEventListener) mq.addEventListener('change', onResize);
    else mq.addListener(onResize);
    window.addEventListener('resize', onResize);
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
    initMobileHeroSlider();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
