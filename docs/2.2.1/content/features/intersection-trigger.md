---
label: Intersection Trigger
description: Re-run detection from an IntersectionObserver on the tracked sections instead of window scroll listeners.
order: 8
tags: [ "features", "intersection-observer", "performance", "trigger" ]
keywords: [ "IntersectionObserver", "rootMargin", "scroll listener", "offset" ]
---

# Intersection Trigger

By default (`trigger: 'scroll'`), ScrollSpy listens to window `scroll` (and `resize` with `reflow: true`) and re-runs
detection on every event, throttled with `requestAnimationFrame`. Since 2.2.1 both listeners are registered with
`{ passive: true }`: they never call `preventDefault()`, so the browser does not wait for them before scrolling.

With `trigger: 'intersection'` (opt-in, since 2.2.0), no window listeners are added. An `IntersectionObserver` watches
the tracked sections and re-runs the same detection when a section crosses the `offset` line or changes visibility.

```ts
new ScrollSpy('#toc', { trigger: 'intersection', offset: 80 });
```

## How it maps the options

| Option | With `trigger: 'intersection'` |
|--------|--------------------------------|
| `offset` | Becomes the observer's top margin (`rootMargin: -<offset>px 0px 0px 0px`, negative values count as `0`). A function offset is read **once**, when the observer is created. |
| `bottomThreshold` | Applied only when an intersection change fires (see below). |
| `reflow` | Not used; no `resize` listener is added. |
| `observe`, `refresh()`, `setup()` | Re-observe the newly mapped sections. |

## Differences from the default

- **Function offsets are not re-read.** If the header height changes, call `destroy()` and create a new instance.
- **Bottom of the page.** The last section is activated near the bottom only when an intersection change fires, so a
  short scroll at the very bottom that moves no section across a boundary does not activate it.

## Fallback

Where `IntersectionObserver` is unavailable, ScrollSpy falls back to the scroll listeners, as if `trigger` were
`'scroll'`.

## Cleanup

`destroy()` disconnects the observer along with any other listeners.

## Related

- [Active section detection](active-section-detection.md)
- [Scroll offset](scroll-offset.md)
- [Options reference](../api/options.md)
