document.addEventListener('DOMContentLoaded', function () {
  const toggle = document.querySelector('[data-cart-toggle]');
  const drawer = document.querySelector('.cart-drawer');
  const closeButton = document.querySelector('[data-cart-close]');
  const overlay = document.querySelector('[data-cart-overlay]');

  if (!toggle || !drawer) {
    return;
  }

  let lastFocusedElement = null;

  const setOpen = function (isOpen) {
    drawer.classList.toggle('is-open', isOpen);
    document.body.classList.toggle('drawer-open', isOpen);
    drawer.setAttribute('aria-hidden', isOpen ? 'false' : 'true');

    if (toggle) {
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    }

    if (isOpen) {
      // save focus and move focus into drawer for accessibility
      lastFocusedElement = document.activeElement;
      // focus the close button if present, otherwise first focusable
      const focusTarget = closeButton || drawer.querySelector('button, a, [tabindex]:not([tabindex="-1"])');
      if (focusTarget) {
        focusTarget.focus();
      } else {
        drawer.setAttribute('tabindex', '-1');
        drawer.focus();
      }
    } else {
      // restore focus
      if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
        lastFocusedElement.focus();
      }
    }
  };

  toggle.addEventListener('click', function (event) {
    event.preventDefault();
    setOpen(!drawer.classList.contains('is-open'));
  });

  if (closeButton) {
    closeButton.addEventListener('click', function () {
      setOpen(false);
    });
  }

  if (overlay) {
    overlay.addEventListener('click', function () {
      setOpen(false);
    });
  }

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && drawer.classList.contains('is-open')) {
      setOpen(false);
    }

    // basic focus trap: keep focus inside drawer when open
    if (event.key === 'Tab' && drawer.classList.contains('is-open')) {
      const focusable = drawer.querySelectorAll('a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])');
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
});
