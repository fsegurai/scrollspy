---
label: Active Section Detection
description: How ScrollSpy decides which section is active and which nav item gets the active class.
order: 1
tags: [ "features", "detection", "scroll", "active" ]
keywords: [ "bottomThreshold", "activeClass", "aria-current", "requestAnimationFrame" ]
---

# Active Section Detection

Exactly one section is active at a time. Its nav item receives `activeClass` (default `active`) and its link gets
`aria-current="location"`.

## How a section is chosen

1. ScrollSpy computes each section's top offset by walking its `offsetParent` chain.
2. It computes the viewport position: `window.pageYOffset + offset`.
3. The active section is the **last** section whose top offset is less than or equal to that position.
4. If no section qualifies (you are above the first one), nothing is active.

## Bottom of the page

Short final sections often never reach the top of the viewport. When the page is scrolled to within
`bottomThreshold` pixels (default `100`) of the document bottom, the **last** section is activated.

| `bottomThreshold` | Behavior |
|-------------------|----------|
| `100` (default) | Last section activates within 100px of the bottom |
| any positive number | Same rule with your distance |
| `0` | Bottom rule disabled; only the offset comparison applies |

## Which element gets the active class

The class goes on the closest `<li>` ancestor of the matching link. If the link is not inside an `<li>`, the link
itself receives the class. Rename it with `activeClass`:

```ts
new ScrollSpy('#toc', { activeClass: 'is-active' });
```

## `aria-current`

The matching link itself (not its `<li>`) gets `aria-current="location"`, so assistive technology announces the current
section. The attribute is removed when the section stops being active and on `destroy()`. You can style it directly:

```css
#toc a[aria-current='location'] { font-weight: 600; }
```

## When detection runs

- Once during `init()`.
- On every `scroll` event, throttled with `requestAnimationFrame` (default `trigger: 'scroll'`).
- On `resize` when `reflow: true`.
- Both window listeners are registered as passive (since 2.2.1), so the browser never waits for them before scrolling.
- With `trigger: 'intersection'`, when a tracked section crosses the offset line or changes visibility, instead of on
  scroll. See [Intersection trigger](intersection-trigger.md).
- On every `detect()`, `setup()`, or `refresh()` call.

When the active section changes, every item with `activeClass` (and every `aria-current="location"` link) inside the nav is cleared before the new one is marked.

## Related

- [Scroll offset](scroll-offset.md)
- [Options reference](../api/options.md)
