import ScrollSpy from '@fsegurai/scrollspy';

// The constructor runs init(): it maps every a[href*="#"] inside #toc to the element with that id,
// marks the current section and starts listening to `scroll`.
const spy = new ScrollSpy('#toc');
console.log('ScrollSpy ready on', spy.nav.id);

// Preview only: the sample runs in a srcdoc iframe, where a plain "#id" link would leave the page.
// Scroll to the section instead; ScrollSpy picks up the new position on the next scroll event.
document.querySelector('#toc').addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link) return;
  event.preventDefault();
  document.getElementById(link.getAttribute('href').slice(1))?.scrollIntoView({ behavior: 'smooth' });
});
