document.addEventListener('DOMContentLoaded', function () {
  const popovers = document.querySelectorAll('.popover');

  popovers.forEach(function (popover) {
    const trigger = popover.querySelector('[data-popover-trigger]');
    const content = popover.querySelector('.popover-content');

    if (!trigger || !content) {
      return;
    }

    trigger.addEventListener('click', function (event) {
      event.preventDefault();
      const isOpen = popover.classList.toggle('is-active');
      trigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    popover.addEventListener('mouseleave', function () {
      popover.classList.remove('is-active');
      trigger.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('click', function (event) {
    popovers.forEach(function (popover) {
      const trigger = popover.querySelector('[data-popover-trigger]');
      const content = popover.querySelector('.popover-content');
      if (!trigger || !content) {
        return;
      }

      if (!popover.contains(event.target)) {
        popover.classList.remove('is-active');
        trigger.setAttribute('aria-expanded', 'false');
      }
    });
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') {
      popovers.forEach(function (popover) {
        popover.classList.remove('is-active');
        const trigger = popover.querySelector('[data-popover-trigger]');
        if (trigger) {
          trigger.setAttribute('aria-expanded', 'false');
        }
      });
    }
  });
});
