/* ==========================================================================
   REFORMAS MIRANDA MAICA — Interactive Mobile UX & WhatsApp Deep-Link Builder
   Numero ufficiale: +34 660 23 60 62
   ========================================================================== */

const WHATSAPP_PHONE = '34660236062';

document.addEventListener('DOMContentLoaded', () => {
  // 1. Configuratore Rapido Messaggio WhatsApp (2-Tap Mobile Flow)
  const issueChips = document.querySelectorAll('[data-issue]');
  const barrioChips = document.querySelectorAll('[data-barrio]');
  const previewTextEl = document.getElementById('wa-preview-text');
  const builderSendBtn = document.getElementById('wa-builder-send');

  let selectedIssue = 'Tengo una fuga o avería de fontanería';
  let selectedBarrio = 'Valencia Capital';

  function updateWhatsAppBuilder() {
    if (!previewTextEl || !builderSendBtn) return;

    const barrioText = selectedBarrio === 'Valencia Capital'
      ? 'en Valencia Capital'
      : `en la zona de ${selectedBarrio} (Valencia)`;

    const message = `Hola Reformas Miranda Maica, os escribo desde la web. ${selectedIssue} ${barrioText}. Os adjunto una foto/vídeo para que lo podáis ver:`;

    previewTextEl.textContent = `"${message}"`;
    const encoded = encodeURIComponent(message);
    builderSendBtn.href = `https://wa.me/${WHATSAPP_PHONE}?text=${encoded}`;
  }

  issueChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      issueChips.forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      selectedIssue = chip.getAttribute('data-issue');
      updateWhatsAppBuilder();
    });
  });

  barrioChips.forEach((chip) => {
    chip.addEventListener('click', () => {
      barrioChips.forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      selectedBarrio = chip.getAttribute('data-barrio');
      updateWhatsAppBuilder();
    });
  });

  updateWhatsAppBuilder();

  // 2. FAQ Accordion Accessibile
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const btn = item.querySelector('.faq-question');
    if (!btn) return;

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      // Chiudi gli altri per mantenere la schermata mobile ordinata
      faqItems.forEach((other) => {
        other.classList.remove('open');
        const otherBtn = other.querySelector('.faq-question');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
});
