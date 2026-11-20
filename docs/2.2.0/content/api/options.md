---
label: Options
description: All ScrollSpyOptions fields with types, defaults, and behavior.
order: 1
tags: [ "api", "options", "configuration" ]
keywords: [ "ScrollSpyOptions", "offset", "nested", "observe", "fragmentAttribute", "activeClass", "contents", "trigger", "onActivate" ]
---

# Options

Pass options as the second constructor argument. All fields are optional.

```ts
new ScrollSpy('#toc', { offset: 80, nested: true });
```

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `nav` | `string \| Element` | the constructor's first argument | The nav container, or a selector for it. If set in options, it overrides the constructor argument. |
| `content` | `string` | `'[data-gumshoe]'` | Declared for compatibility. The core lookup does **not** use it; sections are resolved from nav fragments. |
| `nested` | `boolean` | `false` | Add `nestedClass` to ancestor `<li>` elements of the active item. |
| `nestedClass` | `string` | `'active-parent'` | Class used when `nested` is `true`. |
| `offset` | `number \| (() => number)` | `0` | Pixels from the viewport top where a section becomes active. Functions are called on each detection (once, at creation, with `trigger: 'intersection'`). |
| `bottomThreshold` | `number` | `100` | Within this many pixels of the document bottom, the last section is activated. `0` disables it. |
| `reflow` | `boolean` | `false` | Also re-detect on window `resize`. |
| `events` | `boolean` | `true` | Dispatch `gumshoeactivate` / `gumshoedeactivate` on `document`. |
| `observe` | `boolean` | `false` | Watch the nav and section parents with a `MutationObserver` and call `refresh()` on changes. |
| `fragmentAttribute` | `string \| null \| ((item: Element) => string \| null)` | `null` | Attribute name or function that returns the target `id` for a nav item. `null` reads the `href` hash. |
| `navItemSelector` | `string` | `'a[href*="#"]'` | Selector for nav items inside the nav container. |
| `activeClass` | `string` | `'active'` | Class added to the active nav item (the closest `<li>`, or the link itself). |
| `trigger` | `'scroll' \| 'intersection'` | `'scroll'` | What re-runs detection. `'intersection'` observes the tracked sections with an `IntersectionObserver` (top margin = `offset`) instead of window `scroll`/`resize` listeners. Falls back to `'scroll'` where `IntersectionObserver` is unavailable. |
| `contents` | `Element[] \| null` | `null` | Sections to track. Nav fragments are matched against these elements' `id`s instead of `document.getElementById`, so targets in a shadow root or outside the document work. |
| `onActivate` | `((content: Element, navItem: Element) => void) \| null` | `null` | Called each time a section becomes active, with its nav item. Runs even when `events` is `false`. |

The active link always gets `aria-current="location"`; it is not configurable.

## Related

- [Features](../features/README.md)
- [Types](types.md)
- [Element references](../features/element-references.md)
- [Intersection trigger](../features/intersection-trigger.md)
