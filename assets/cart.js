document.addEventListener('DOMContentLoaded', function () {
  const cartCount = document.querySelector('[data-cart-count]');
  if (cartCount) {
    cartCount.textContent = '0';
  }
});
