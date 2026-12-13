(() => {
  const form = document.querySelector('#recommendation-form');
  const input = document.querySelector('#movie-input');
  const clearButton = document.querySelector('#clear-search');
  const loadingLayer = document.querySelector('#loading-layer');
  const toast = document.querySelector('#toast');
  let toastTimer;

  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('visible'), 2600);
  };

  const syncClearButton = () => {
    if (!clearButton || !input) return;
    clearButton.hidden = input.value.trim().length === 0;
  };

  const scrollToId = (id) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      if (id === 'search' && input) window.setTimeout(() => input.focus(), 350);
    }
  };

  document.querySelectorAll('[data-scroll-to]').forEach((control) => {
    control.addEventListener('click', (event) => {
      event.preventDefault();
      scrollToId(control.dataset.scrollTo);
    });
  });

  document.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      document.querySelectorAll('.nav-link').forEach((item) => item.classList.remove('active'));
      link.classList.add('active');
    });
  });

  document.querySelectorAll('.category-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.category-chip').forEach((item) => item.classList.remove('active'));
      chip.classList.add('active');
      const category = chip.dataset.category;
      if (category && category !== 'All') showToast(`${category} mood selected — search a title to match it.`);
    });
  });

  document.querySelectorAll('[data-toast]').forEach((control) => {
    control.addEventListener('click', () => showToast(control.dataset.toast));
  });

  if (input) {
    input.addEventListener('input', syncClearButton);
    input.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        input.value = '';
        syncClearButton();
      }
    });
  }

  if (clearButton) {
    clearButton.addEventListener('click', () => {
      input.value = '';
      syncClearButton();
      input.focus();
    });
  }

  if (form) {
    form.addEventListener('submit', (event) => {
      if (!input || input.value.trim().length === 0) {
        event.preventDefault();
        showToast('Enter a movie title to find your matches.');
        input?.focus();
        return;
      }

      loadingLayer?.classList.add('visible');
      loadingLayer?.setAttribute('aria-hidden', 'false');
      const button = form.querySelector('button[type="submit"]');
      if (button) {
        button.disabled = true;
        button.setAttribute('aria-busy', 'true');
      }
    });
  }

  document.querySelectorAll('.similarity-track span').forEach((bar) => {
    const value = Number.parseFloat(getComputedStyle(bar).getPropertyValue('--match'));
    if (Number.isFinite(value)) bar.style.width = `${Math.max(0, Math.min(value, 100))}%`;
  });

  syncClearButton();
})();
