---
label: Element References
description: Pass the nav element and the sections to track instead of selectors, for components and multiple instances.
order: 7
tags: [ "features", "components", "elements", "shadow-dom" ]
keywords: [ "nav", "contents", "Element", "component", "shadow root", "multiple instances" ]
---

# Element References

Since 2.2.0, ScrollSpy accepts element references as well as selectors. A component can create its own instance from
the elements it renders: no global id is needed, and several tables of contents can live on one page.

| Input | Selector form (2.x) | Element form (2.2.0+) |
|-------|---------------------|-----------------------|
| Navigation | `new ScrollSpy('#toc')` | `new ScrollSpy(tocElement)` |
| Sections | looked up with `document.getElementById(fragment)` | `contents: Element[]`, matched by `id` |

```ts
import ScrollSpy from '@fsegurai/scrollspy';

const spy = new ScrollSpy(tocElement, {
  contents: headings, // Element[]: only these are tracked
  activeClass: 'is-active',
  onActivate: (content, navItem) => navItem.scrollIntoView({ block: 'nearest' }),
});

// When the component is destroyed:
spy.destroy();
```

## The `nav` input

The constructor's first argument (and the `nav` option, which overrides it) is either a selector or an `Element`.
A selector is queried with `document.querySelector`; an element is used as is. If it resolves to nothing, `init()`
returns early and `spy.nav` is `null`.

## The `contents` option

When `contents` is set, each nav fragment is matched against the `id` of an element in that array instead of
`document.getElementById`. This makes targets inside a shadow root, or detached from `document`, trackable.

- Elements without an `id`, or whose `id` no link points to, are ignored.
- Links whose fragment matches no element in the array are ignored.
- `refresh()` re-reads the nav but still matches against the same array; create a new instance when the set of
  sections changes.

## Related

- [Fragment mapping](fragment-mapping.md)
- [Intersection trigger](intersection-trigger.md)
- [SPA integration](../guides/spa-integration.md)
- [Options reference](../api/options.md)
