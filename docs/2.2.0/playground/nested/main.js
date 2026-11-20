import ScrollSpy from '@fsegurai/scrollspy';

new ScrollSpy('#toc', {
  // Add `nestedClass` to every ancestor <li> of the active item.
  nested: true,
  // Defaults to 'active-parent'; renamed here to show the option.
  nestedClass: 'is-open',
  // Activate a heading a little before it reaches the very top.
  offset: 16,
});

// Since 2.2.0, moving to another section also clears `nestedClass` from parents that no longer contain the
// active item, so no cleanup listener is needed.
