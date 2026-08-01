document.addEventListener('DOMContentLoaded', function () {
  const inputs = document.querySelectorAll('[data-predictive-search]');
  inputs.forEach(function (input) {
    input.addEventListener('input', function () {
      const value = input.value.trim();
      if (value.length > 2) {
        input.setAttribute('data-searching', 'true');
      } else {
        input.removeAttribute('data-searching');
      }
    });
  });
});
