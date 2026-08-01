document.addEventListener('DOMContentLoaded', function () {
  const toggle = document.querySelector('[data-cart-toggle]');
  const drawer = document.querySelector('.cart-drawer');
  const closeButton = document.querySelector('[data-cart-close]');
  const overlay = document.querySelector('[data-cart-overlay]');

  if (!toggle || !drawer) {
    return;
  }

  const setOpen = function (isOpen) {
    drawer.classList.toggle('is-open', isOpen);
    document.body.classList.toggle('drawer-open', isOpen);
    if (toggle) {
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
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
  });
});
