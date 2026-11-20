---
label: Custom Events
description: React to section changes with the gumshoeactivate and gumshoedeactivate events.
order: 5
tags: [ "features", "events" ]
keywords: [ "gumshoeactivate", "gumshoedeactivate", "CustomEvent" ]
---

# Custom Events

When the active section changes, ScrollSpy dispatches `CustomEvent`s on `document`.

| Event | When |
|-------|------|
| `gumshoedeactivate` | For the previously active section, first |
| `gumshoeactivate` | For the newly active section, after its nav item is marked |

```ts
document.addEventListener('gumshoeactivate', (event) => {
  const { target, nav } = event.detail;
  console.log('Active section:', target.id, nav);
});
```

`detail` has `target`, `content` (alias of `target`), and `nav` (the element that received `activeClass`: the
closest `<li>` or the link). TypeScript knows the event types through a `DocumentEventMap` augmentation.

Disable events with `events: false`; classes are still applied.

## `onActivate` callback

To react without a `document` listener (for example, inside a component that owns several instances), pass
`onActivate`. It receives the section and its nav item each time a section becomes active, and it runs whether or not
`events` is enabled.

```ts
new ScrollSpy(tocElement, {
  events: false,
  onActivate: (content, navItem) => {
    navItem.scrollIntoView({ block: 'nearest' });
  },
});
```

There is no deactivation callback; use `gumshoedeactivate` when you need one.

## Related

- [Events reference](../api/events.md)
