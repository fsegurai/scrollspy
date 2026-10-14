import ScrollSpy from '@fsegurai/scrollspy';

const status = document.getElementById('status');

// Both events are dispatched on `document` (option `events`, true by default).
// `detail.target` is the section, `detail.nav` the element that got `active`.
document.addEventListener('gumshoedeactivate', (event) => {
  console.log('deactivate', event.detail.target.id);
});
document.addEventListener('gumshoeactivate', (event) => {
  console.log('activate', event.detail.target.id);
  status.textContent = `Active: ${event.detail.target.id}`;
});

// Create the instance after the listeners so the first activation is logged too.
const spy = new ScrollSpy('#toc');

// Dynamic content: after adding a link and its section, refresh() rebuilds the map and re-detects.
// (The `observe: true` option does the same automatically with a MutationObserver.)
let count = 3;
document.getElementById('add').addEventListener('click', () => {
  count += 1;
  const id = `chapter-${count}`;
  document.querySelector('#toc ul').insertAdjacentHTML('beforeend', `<li><a href="#${id}">Chapter ${count}</a></li>`);
  document
    .getElementById('chapters')
    .insertAdjacentHTML('beforeend', `<section id="${id}"><h2>Chapter ${count}</h2><p>Added at runtime.</p></section>`);
  spy.refresh();
  console.log('added', id);
});

// destroy() removes listeners and classes; init() starts again on the same instance.
let running = true;
document.getElementById('toggle').addEventListener('click', (event) => {
  if (running) {
    spy.destroy();
    status.textContent = 'Active: none (destroyed)';
  } else {
    spy.init();
  }
  running = !running;
  event.target.textContent = running ? 'Destroy' : 'Init';
  console.log(running ? 'init()' : 'destroy()');
});

// Preview only: the sample runs in a srcdoc iframe, where a plain "#id" link would leave the page.
document.getElementById('toc').addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link) return;
  event.preventDefault();
  document.getElementById(link.getAttribute('href').slice(1))?.scrollIntoView({ behavior: 'smooth' });
});
