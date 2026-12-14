document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.rf-liquid-header, .rf-site-header');
  if (header) {
    const onScroll = () => {
      if (window.scrollY > 12) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Eliminar cualquier botón flotante de modo oscuro del DOM
  const floatingToggles = document.querySelectorAll('.rf-floating-dark-toggle, .floating-dark-mode, [data-rf-floating-dark-mode], .rf-dark-mode-floating, #rf-floating-dark-toggle');
  floatingToggles.forEach(el => el.remove());

  // Conectar botones de cambio de tema ([data-rf-theme-toggle] y .rf-dark-mode-toggle por retrocompatibilidad)
  const toggleBtns = document.querySelectorAll('[data-rf-theme-toggle], .rf-dark-mode-toggle');
  if (toggleBtns.length > 0) {
    toggleBtns.forEach((toggleBtn) => {
      toggleBtn.addEventListener('click', () => {
        const isDarkNow = document.body.classList.toggle('dark-mode');
        document.documentElement.classList.toggle('dark-mode', isDarkNow);
        try {
          localStorage.setItem('rf_dark_mode', isDarkNow ? 'true' : 'false');
        } catch (e) {}
      });
    });
  }

  document.querySelectorAll('[data-rf-share]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const url = window.location.href;
      const labelEl = btn.querySelector('[data-rf-share-label]');
      try {
        await navigator.clipboard.writeText(url);
        btn.classList.add('is-copied');
        if (labelEl) labelEl.textContent = '¡Enlace copiado!';
        setTimeout(() => {
          btn.classList.remove('is-copied');
          if (labelEl) labelEl.textContent = 'Compartir';
        }, 2200);
      } catch (e) {
        const input = document.createElement('input');
        input.value = url;
        document.body.appendChild(input);
        input.select();
        document.execCommand('copy');
        document.body.removeChild(input);
        btn.classList.add('is-copied');
        if (labelEl) labelEl.textContent = '¡Enlace copiado!';
        setTimeout(() => {
          btn.classList.remove('is-copied');
          if (labelEl) labelEl.textContent = 'Compartir';
        }, 2200);
      }
    });
  });
});
