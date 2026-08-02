// assets/theme.js
// Minimal theme JS for header interactions: mobile nav, cart toggle, announcement close, predictive search hook.
document.addEventListener('DOMContentLoaded', function () {
  // Mobile nav
  const mobileToggle = document.querySelector('[data-mobile-toggle]');
  const mobileClose = document.querySelector('[data-mobile-close]');
  const mobileNav = document.getElementById('MobileNav');

  function openMobileNav() {
    if (!mobileNav) return;
    mobileNav.removeAttribute('aria-hidden');
    mobileToggle && mobileToggle.setAttribute('aria-expanded', 'true');
    document.documentElement.style.overflow = 'hidden';
    const closeBtn = mobileNav.querySelector('.mobile-nav__close');
    closeBtn && closeBtn.focus();
  }
  function closeMobileNav() {
    if (!mobileNav) return;
    mobileNav.setAttribute('aria-hidden', 'true');
    mobileToggle && mobileToggle.setAttribute('aria-expanded', 'false');
    document.documentElement.style.overflow = '';
    mobileToggle && mobileToggle.focus();
  }
  if (mobileToggle) mobileToggle.addEventListener('click', function () { openMobileNav(); });
  if (mobileClose) mobileClose.addEventListener('click', function () { closeMobileNav(); });

  // Announcement close
  const annClose = document.querySelector('[data-announcement-close]');
  if (annClose) annClose.addEventListener('click', function () {
    const bar = document.getElementById('HeaderAnnouncement');
    if (bar) bar.style.display = 'none';
    try { localStorage.setItem('pulse_announcement_closed', '1'); } catch (e) {}
  });
  // If previously closed, hide
  try {
    if (localStorage.getItem('pulse_announcement_closed') === '1') {
      const bar = document.getElementById('HeaderAnnouncement'); if (bar) bar.style.display = 'none';
    }
  } catch (e) {}

  // Cart toggle stub
  const cartToggle = document.querySelector('[data-cart-toggle]');
  const cartDrawer = document.getElementById('CartDrawer');
  function openCart() {
    if (!cartDrawer) return;
    cartDrawer.removeAttribute('aria-hidden');
    cartToggle && cartToggle.setAttribute('aria-expanded', 'true');
    document.documentElement.style.overflow = 'hidden';
    const btn = cartDrawer.querySelector('[data-cart-close]'); if (btn) btn.focus();
  }
  function closeCart() {
    if (!cartDrawer) return;
    cartDrawer.setAttribute('aria-hidden', 'true');
    cartToggle && cartToggle.setAttribute('aria-expanded', 'false');
    document.documentElement.style.overflow = '';
    cartToggle && cartToggle.focus();
  }
  if (cartToggle) cartToggle.addEventListener('click', function () {
    const expanded = this.getAttribute('aria-expanded') === 'true'; if (!expanded) openCart(); else closeCart();
  });

  // Predictive search hook - placeholder: external script should attach to data-predictive-input/data-predictive-results
  // You can initialize a predictive search module here that listens for input events on inputs with [data-predictive-input]
});
