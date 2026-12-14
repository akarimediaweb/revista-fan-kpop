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

  // 5. Interruptor flotante de Modo Oscuro
  if (!document.querySelector('.rf-dark-mode-toggle')) {
    const toggleBtn = document.createElement('button');
    toggleBtn.className = 'rf-dark-mode-toggle';
    toggleBtn.setAttribute('aria-label', 'Cambiar modo oscuro / claro');
    toggleBtn.innerHTML = `
      <svg class="rf-sun-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
      <svg class="rf-moon-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
    `;
    document.body.appendChild(toggleBtn);

    const updateDarkModeState = (isDark) => {
      if (isDark) {
        document.documentElement.classList.add('dark-mode');
        document.body.classList.add('dark-mode');
      } else {
        document.documentElement.classList.remove('dark-mode');
        document.body.classList.remove('dark-mode');
      }
    };

    toggleBtn.addEventListener('click', () => {
      const isDarkNow = document.body.classList.toggle('dark-mode');
      document.documentElement.classList.toggle('dark-mode', isDarkNow);
      try {
        localStorage.setItem('rf_dark_mode', isDarkNow ? 'true' : 'false');
      } catch (e) {}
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
