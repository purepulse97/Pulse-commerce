document.addEventListener('DOMContentLoaded', function () {
  const slides = document.querySelectorAll('.slideshow .slide');
  if (!slides.length) {return;}

  let current = 0;
  setInterval(function () {
    slides[current].classList.remove('is-active');
    current = (current + 1) % slides.length;
    slides[current].classList.add('is-active');
  }, 5000);
});
