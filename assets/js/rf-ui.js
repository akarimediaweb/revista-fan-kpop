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

  // Interruptor de Modo Oscuro (Compacto en cabecera)
  const toggleBtns = document.querySelectorAll('.rf-dark-mode-toggle');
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
