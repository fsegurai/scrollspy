import ScrollSpy from '@fsegurai/scrollspy';

// The constructor runs init(): it maps every a[href*="#"] inside #toc to the element with that id,
// marks the current section and starts listening to `scroll`.
const spy = new ScrollSpy('#toc');
console.log('ScrollSpy ready on', spy.nav.id);
