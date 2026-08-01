document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('[data-quick-add]').forEach(function (button) {
    button.addEventListener('click', function () {
      button.classList.add('is-loading');
      button.textContent = 'Added';
    });
  });
});
