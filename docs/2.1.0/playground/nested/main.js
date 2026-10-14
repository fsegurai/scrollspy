import ScrollSpy from '@fsegurai/scrollspy';

new ScrollSpy('#toc', {
  // Add `nestedClass` to every ancestor <li> of the active item.
  nested: true,
  // Defaults to 'active-parent'; renamed here to show the option.
  nestedClass: 'is-open',
  // Activate a heading a little before it reaches the very top.
  offset: 16,
});

// In 2.1.0, `nestedClass` is only removed from items that are `active`, so a parent stays marked after the
// reader leaves its sub-sections. Clear stale parents whenever a new item becomes active.
document.addEventListener('gumshoeactivate', (event) => {
  document.querySelectorAll('#toc li.is-open').forEach((item) => {
    if (!item.contains(event.detail.nav)) item.classList.remove('is-open');
  });
});

// Preview only: the sample runs in a srcdoc iframe, where a plain "#id" link would leave the page.
document.querySelector('#toc').addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link) return;
  event.preventDefault();
  document.getElementById(link.getAttribute('href').slice(1))?.scrollIntoView({ behavior: 'smooth' });
});
