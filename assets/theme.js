document.addEventListener('DOMContentLoaded', function () {
  const header = document.querySelector('.site-header');
  const yearTarget = document.querySelector('[data-year]');
  const menuToggle = document.querySelector('[data-mobile-menu-toggle]');
  const nav = document.querySelector('.site-nav');
  const cartCount = document.querySelector('[data-cart-count]');

  if (yearTarget) {
    yearTarget.textContent = new Date().getFullYear();
  }

  if (header) {
    window.addEventListener('scroll', function () {
      header.classList.toggle('is-scrolled', window.scrollY > 10);
    });
  }

  function closeMenu() {
    if (!nav || !menuToggle) {
      return;
    }

    nav.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('nav-open');

    const menuLabel = document.querySelector('[data-mobile-menu-label]');
    if (menuLabel) {
      menuLabel.textContent = 'Open menu';
    }
  }

  function openMenu() {
    if (!nav || !menuToggle) {
      return;
    }

    nav.classList.add('is-open');
    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.classList.add('nav-open');

    const menuLabel = document.querySelector('[data-mobile-menu-label]');
    if (menuLabel) {
      menuLabel.textContent = 'Close menu';
    }
  }

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', function () {
      const isOpen = nav.classList.contains('is-open');
      if (isOpen) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        if (window.innerWidth <= 900) {
          closeMenu();
        }
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        closeMenu();
      }
    });

    document.addEventListener('click', function (event) {
      if (window.innerWidth <= 900 && nav.classList.contains('is-open')) {
        const clickedInsideNav = nav.contains(event.target);
        const clickedToggle = menuToggle.contains(event.target);
        if (!clickedInsideNav && !clickedToggle) {
          closeMenu();
        }
      }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 900) {
        closeMenu();
      }
    });
  }

  if (cartCount) {
    const countValue = parseInt(cartCount.textContent, 10);
    if (!isNaN(countValue) && countValue > 0) {
      cartCount.setAttribute('aria-label', countValue + ' items in cart');
    }
  }

  document.querySelectorAll('.site-nav a').forEach(function (link) {
    const href = link.getAttribute('href');
    if (!href) {
      return;
    }

    if (href === '/' && window.location.pathname === '/') {
      link.classList.add('is-active');
      return;
    }

    if (href !== '/' && window.location.pathname.indexOf(href) === 0) {
      link.classList.add('is-active');
    }
  });

  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function () {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
});
