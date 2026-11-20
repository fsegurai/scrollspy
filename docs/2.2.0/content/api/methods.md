---
label: Methods
description: Public methods and properties of the ScrollSpy class.
order: 2
tags: [ "api", "methods", "reference" ]
keywords: [ "init", "refresh", "destroy", "detect", "setup" ]
---

# Methods

## Constructor

```ts
constructor(nav: Element | string, options?: ScrollSpyOptions)
```

Merges `options` over the defaults and calls `init()`. `nav` is the navigation element or a selector for it.

## Common methods

| Method | Signature | Description |
|--------|-----------|-------------|
| `init` | `init(): void` | Resolves the nav (queries it when `nav` is a selector); if found, maps contents, detects, attaches listeners, and starts the observer when `observe` is `true`. Returns early if the nav is missing. |
| `refresh` | `refresh(): void` | Rebuilds the nav-to-section map and re-detects. Use after DOM updates. |
| `setup` | `setup(): void` | Same as `refresh()`. |
| `detect` | `detect(): void` | Recomputes the active section and updates classes and events if it changed. |
| `destroy` | `destroy(): void` | Clears the current state, the active classes and `aria-current`, removes listeners, and disconnects the mutation and intersection observers. |

## Property

| Name | Type | Description |
|------|------|-------------|
| `nav` | `HTMLElement \| null` (read-only getter) | The resolved nav element, or `null` if not found. |

## Lower-level methods

These are public and used internally. Prefer the common methods above.

| Method | Signature | Description |
|--------|-----------|-------------|
| `getContents` | `getContents(): void` | Rebuilds the internal list of sections and the nav map. Looks targets up in `contents` when that option is set. |
| `getPositions` | `getPositions(): ContentPosition[]` | Returns each section with its top offset. |
| `getOffsetTop` | `getOffsetTop(element: Element): number` | Sums `offsetTop` along the `offsetParent` chain. |
| `getViewportPosition` | `getViewportPosition(): number` | Scroll position plus the effective offset. |
| `getCurrentActive` | `getCurrentActive(positions: ContentPosition[], position: number): Element[]` | Returns the active section (zero or one element). |
| `isNewActive` | `isNewActive(active: Element[]): boolean` | `true` when the first element differs from the current one. |
| `deactivateAll` | `deactivateAll(): void` | Removes `activeClass` and `aria-current="location"` inside the nav, and `nestedClass` from every element when `nested` is `true`. |
| `activate` | `activate(active: Element[]): void` | Emits deactivate for the previous section, marks the new one (`activeClass`, `aria-current`), emits activate, and calls `onActivate`. |
| `getNavItem` | `getNavItem(content: Element): Element \| null` | Returns the closest `<li>` of the mapped link, or the link itself. |
| `addNestedNavigation` | `addNestedNavigation(item: Element): void` | Adds `nestedClass` to ancestor `<li>` elements when `nested` is `true`. |
| `emitEvent` | `emitEvent(type: string, content: Element, nav: Element): void` | Dispatches `gumshoe${type}` on `document` when `events` is `true`. |
| `setupListeners` | `setupListeners(): void` | Adds the throttled `scroll` (and `resize` with `reflow`) listeners, or creates the `IntersectionObserver` when `trigger` is `'intersection'`. |
| `destroyListeners` | `destroyListeners(): void` | Removes listeners added by `setupListeners()` and disconnects its `IntersectionObserver`. |
| `observeChanges` | `observeChanges(): void` | Starts the `MutationObserver` used by `observe`. |
