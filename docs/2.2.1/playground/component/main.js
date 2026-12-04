import ScrollSpy from '@fsegurai/scrollspy';

// A component would hold these references itself; querying them here stands in for that.
const nav = document.querySelector('nav.toc');
const sections = Array.from(document.querySelectorAll('main section'));

const status = document.createElement('p');
status.className = 'status';
nav.append(status);

const spy = new ScrollSpy(nav, {
  // Only these elements are tracked; fragments are matched against their ids.
  contents: sections,
  // Re-run detection from an IntersectionObserver instead of window scroll listeners.
  trigger: 'intersection',
  // With the intersection trigger, the offset becomes the observer's top margin.
  offset: 16,
  // Custom class instead of the default 'active'.
  activeClass: 'is-active',
  // Runs on every activation, even with `events: false`.
  events: false,
  onActivate: (content, navItem) => {
    status.textContent = `Active: ${navItem.textContent} (#${content.id})`;
  },
});

// Call spy.destroy() when the component unmounts.
window.addEventListener('pagehide', () => spy.destroy());
