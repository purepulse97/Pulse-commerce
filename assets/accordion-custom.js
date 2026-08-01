document.addEventListener('DOMContentLoaded', function () {
  const accordionItems = document.querySelectorAll('.accordion-item');

  accordionItems.forEach(function (item) {
    const trigger = item.querySelector('[data-accordion-trigger], .accordion-trigger');
    const content = item.querySelector('[data-accordion-content], .accordion-content');

    if (!trigger || !content) {
      return;
    }

    const targetSelector = trigger.getAttribute('data-accordion-target') || trigger.getAttribute('data-accordion-trigger');
    let target = targetSelector ? document.querySelector(targetSelector) : content;

    if (!target) {
      target = content;
    }

    trigger.addEventListener('click', function (event) {
      event.preventDefault();

      const shouldOpen = !item.classList.contains('is-open');

      accordionItems.forEach(function (otherItem) {
        if (otherItem !== item) {
          otherItem.classList.remove('is-open');
          const otherTrigger = otherItem.querySelector('[data-accordion-trigger], .accordion-trigger');
          if (otherTrigger) {
            otherTrigger.setAttribute('aria-expanded', 'false');
          }
        }
      });

      item.classList.toggle('is-open', shouldOpen);
      trigger.setAttribute('aria-expanded', shouldOpen ? 'true' : 'false');
      if (target) {
        target.style.maxHeight = shouldOpen ? target.scrollHeight + 'px' : '0px';
      }
    });

    if (item.classList.contains('is-open')) {
      trigger.setAttribute('aria-expanded', 'true');
    }
  });
});
