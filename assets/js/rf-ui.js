document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.rf-liquid-header');
  if (header) {
    const onScroll = () => {
      if (window.scrollY > 14) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  const menuToggle = document.querySelector('[data-rf-menu-toggle]');
  const drawer = document.querySelector('[data-rf-drawer]');
  if (menuToggle && drawer) {
    menuToggle.addEventListener('click', () => {
      const isOpen = drawer.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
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

  document.querySelectorAll('.rf-hero-carousel').forEach((carousel) => {
    const track = carousel.querySelector('.rf-hero-slides');
    const prevBtn = carousel.querySelector('[data-rf-prev]');
    const nextBtn = carousel.querySelector('[data-rf-next]');
    if (!track) return;

    const slideWidth = () => track.clientWidth;

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        track.scrollBy({ left: -slideWidth(), behavior: 'smooth' });
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (track.scrollLeft + slideWidth() >= track.scrollWidth - 10) {
          track.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          track.scrollBy({ left: slideWidth(), behavior: 'smooth' });
        }
      });
    }

    let autoTimer = setInterval(() => {
      if (track.scrollLeft + slideWidth() >= track.scrollWidth - 10) {
        track.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        track.scrollBy({ left: slideWidth(), behavior: 'smooth' });
      }
    }, 6500);

    carousel.addEventListener('mouseenter', () => clearInterval(autoTimer));
    carousel.addEventListener('mouseleave', () => {
      autoTimer = setInterval(() => {
        if (track.scrollLeft + slideWidth() >= track.scrollWidth - 10) {
          track.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          track.scrollBy({ left: slideWidth(), behavior: 'smooth' });
        }
      }, 6500);
    });
  });
});
