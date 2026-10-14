import ScrollSpy from '@fsegurai/scrollspy';

const header = document.getElementById('site-header');

new ScrollSpy('#toc', {
  // A function is called on every detection, so it follows the real header height.
  // A plain number (e.g. 64) works too when the header never changes.
  offset: () => header.offsetHeight + 8,
  // Re-detect on window resize as well, since the header may wrap on narrow screens.
  reflow: true,
});

// Preview only: the sample runs in a srcdoc iframe, where a plain "#id" link would leave the page.
document.querySelector('#toc').addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link) return;
  event.preventDefault();
  document.getElementById(link.getAttribute('href').slice(1))?.scrollIntoView({ behavior: 'smooth' });
});
