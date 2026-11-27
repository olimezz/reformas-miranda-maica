/* ==========================================================================
   REFORMAS MIRANDA MAICA — Motion, Interactive Showcase & CRO Engine
   Contacto oficial: +34 660 23 60 62 · Valencia Capital
   ========================================================================== */

const MIRANDA_WHATSAPP = '34660236062';

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Menú Móvil Ágil
  const btnMenu = document.getElementById('btn-menu-mobile');
  const menuPanel = document.getElementById('mobile-menu-panel');
  const mobileNavLinks = document.querySelectorAll('.mobile-menu-links a');

  if (btnMenu && menuPanel) {
    btnMenu.addEventListener('click', () => {
      const open = menuPanel.classList.toggle('is-open');
      btnMenu.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    mobileNavLinks.forEach((link) => {
      link.addEventListener('click', () => {
        menuPanel.classList.remove('is-open');
        btnMenu.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. Scroll Reveal con IntersectionObserver
  const revealElements = document.querySelectorAll('.reveal');
  if (prefersReducedMotion) {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  } else if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
    );
    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
  }

  // 3. Parallax Sutil en Imagen Escénica del Hero
  const heroImg = document.getElementById('hero-parallax-img');
  if (heroImg && !prefersReducedMotion) {
    let ticking = false;
    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          window.requestAnimationFrame(() => {
            const scrolled = window.scrollY;
            if (scrolled < 900) {
              const yOffset = Math.min(scrolled * 0.08, 42);
              heroImg.style.transform = `translateY(${yOffset}px) scale(1.03)`;
            }
            ticking = false;
          });
          ticking = true;
        }
      },
      { passive: true }
    );
  }

  // 4. Showcase Interactivo de Especialidades (Tabs Fluidos)
  const segmentBtns = document.querySelectorAll('.segment-btn');
  const showcasePanels = document.querySelectorAll('.showcase-panel');

  segmentBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      if (!targetId) return;

      segmentBtns.forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');

      showcasePanels.forEach((panel) => {
        if (panel.id === targetId) {
          panel.classList.add('is-active');
          requestAnimationFrame(() => {
            requestAnimationFrame(() => {
              panel.classList.add('is-visible');
            });
          });
        } else {
          panel.classList.remove('is-visible');
          panel.classList.remove('is-active');
        }
      });
    });
  });

  // 5. Ritmo Progresivo en "Cómo lo hacemos" al hacer Scroll
  const processCards = document.querySelectorAll('.process-card');
  if (processCards.length > 0 && 'IntersectionObserver' in window) {
    const stepObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            processCards.forEach((c) => c.classList.remove('is-active-step'));
            entry.target.classList.add('is-active-step');
          }
        });
      },
      { threshold: 0.55 }
    );
    processCards.forEach((card) => stepObserver.observe(card));
  }

  // 6. Comparador Interactivo Antes / Después
  const baRange = document.getElementById('ba-range');
  const baBeforeLayer = document.getElementById('ba-before-layer');
  const baDivider = document.getElementById('ba-divider');

  if (baRange && baBeforeLayer && baDivider) {
    const updateComparator = (val) => {
      const pct = Math.max(5, Math.min(95, Number(val)));
      baBeforeLayer.style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
      baDivider.style.left = `${pct}%`;
    };

    baRange.addEventListener('input', (e) => {
      updateComparator(e.target.value);
    });
    updateComparator(baRange.value || 50);
  }

  // 7. Acordeón Suave de Preguntas Frecuentes (FAQ)
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const btn = item.querySelector('.faq-btn');
    if (!btn) return;

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('is-open');

      faqItems.forEach((other) => {
        other.classList.remove('is-open');
        const otherBtn = other.querySelector('.faq-btn');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // 8. Formulario de Presupuesto Ágil con Feedback Visual Inmediato
  const typeChipBtns = document.querySelectorAll('.type-chip-btn');
  const quoteForm = document.getElementById('quote-form');
  const feedbackBox = document.getElementById('form-feedback');
  let selectedType = 'Reforma integral';

  typeChipBtns.forEach((chip) => {
    chip.addEventListener('click', () => {
      typeChipBtns.forEach((c) => c.classList.remove('is-active'));
      chip.classList.add('is-active');
      selectedType = chip.getAttribute('data-value') || 'Reforma integral';
    });
  });

  if (quoteForm) {
    quoteForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = (document.getElementById('client-name')?.value || '').trim();
      const phone = (document.getElementById('client-phone')?.value || '').trim();
      const zone = (document.getElementById('client-zone')?.value || '').trim();
      const notes = (document.getElementById('client-notes')?.value || '').trim();

      const parts = [
        `Hola Reformas Miranda Maica, soy ${name || 'un cliente de Valencia'}.`,
        `Solicito presupuesto / visita técnica para: *${selectedType}*.`,
        zone ? `Zona en Valencia: ${zone}.` : 'Ubicación: Valencia Capital.',
        phone ? `Mi teléfono de contacto: ${phone}.` : '',
        notes ? `Detalles: ${notes}` : ''
      ].filter(Boolean);

      const finalMessage = parts.join(' ');
      const waUrl = `https://wa.me/${MIRANDA_WHATSAPP}?text=${encodeURIComponent(finalMessage)}`;

      if (feedbackBox) {
        feedbackBox.classList.add('is-shown');
      }

      setTimeout(() => {
        window.open(waUrl, '_blank', 'noopener');
      }, 320);
    });
  }
});
