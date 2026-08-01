document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.product-form').forEach(function (form) {
    const button = form.querySelector('button[type="submit"]');
    if (!button) {return;}

    form.addEventListener('submit', function () {
      button.textContent = 'Adding...';
    });
  });
});
