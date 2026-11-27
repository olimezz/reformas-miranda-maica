/* ==========================================================================
   REFORMAS MIRANDA MAICA — Interacciones Editoriales y CRO Móvil
   Contacto directo: +34 660 23 60 62 (Valencia Capital)
   ========================================================================== */

const STUDIO_WHATSAPP = '34660236062';

document.addEventListener('DOMContentLoaded', () => {
  // 1. Menú móvil minimalista
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileLinks = document.querySelectorAll('.mobile-nav-list a');

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    mobileLinks.forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. Acordeón de Preguntas Frecuentes (FAQ de obra)
  const faqRows = document.querySelectorAll('.faq-row');
  faqRows.forEach((row) => {
    const trigger = row.querySelector('.faq-trigger');
    if (!trigger) return;

    trigger.addEventListener('click', () => {
      const wasOpen = row.classList.contains('is-open');

      faqRows.forEach((r) => {
        r.classList.remove('is-open');
        const t = r.querySelector('.faq-trigger');
        if (t) t.setAttribute('aria-expanded', 'false');
      });

      if (!wasOpen) {
        row.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // 3. Configurador de Solicitud de Visita Técnica / Presupuesto por WhatsApp
  const typeBtns = document.querySelectorAll('[data-project-type]');
  const zoneSelect = document.getElementById('project-zone');
  const detailInput = document.getElementById('project-detail');
  const previewEl = document.getElementById('project-msg-preview');
  const sendLink = document.getElementById('project-wa-submit');

  let currentType = 'Reforma integral de vivienda';

  function buildSolicitudMessage() {
    if (!previewEl || !sendLink) return;

    const zone = zoneSelect && zoneSelect.value ? zoneSelect.value : 'Valencia Capital';
    const detail = detailInput && detailInput.value.trim()
      ? ` Detalles adicionales: ${detailInput.value.trim()}.`
      : '';

    const text = `Hola Reformas Miranda Maica. Me gustaría solicitar información y valorar una visita técnica para: ${currentType} en ${zone}.${detail}`;

    previewEl.textContent = text;
    sendLink.href = `https://wa.me/${STUDIO_WHATSAPP}?text=${encodeURIComponent(text)}`;
  }

  typeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      typeBtns.forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      currentType = btn.getAttribute('data-project-type');
      buildSolicitudMessage();
    });
  });

  if (zoneSelect) {
    zoneSelect.addEventListener('change', buildSolicitudMessage);
  }

  if (detailInput) {
    detailInput.addEventListener('input', buildSolicitudMessage);
  }

  buildSolicitudMessage();
});
