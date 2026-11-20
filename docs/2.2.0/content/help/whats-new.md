---
label: What's New in 2.2.0
description: Release notes for @fsegurai/scrollspy 2.2.0 - element inputs, new options, aria-current, and the nested navigation fix.
order: 1
tags: [ "help", "changelog", "release-notes" ]
keywords: [ "2.2.0", "activeClass", "contents", "onActivate", "trigger", "aria-current", "upgrade" ]
---

# What's New in 2.2.0

Released 2026-11-19. A minor release: every addition is opt-in and the 2.x selector API is unchanged, so upgrading from
2.1.0 needs no code changes.

## New features

| Feature | What it does | Read more |
|---------|--------------|-----------|
| Element inputs | The constructor and the `nav` option accept the navigation `Element` as well as a selector | [Element references](../features/element-references.md) |
| `contents` | An `Element[]` of sections to track; fragments are matched against their `id`s instead of `document.getElementById` | [Element references](../features/element-references.md) |
| `activeClass` | Renames the class added to the active nav item (default `'active'`) | [Active section detection](../features/active-section-detection.md) |
| `onActivate` | `(content, navItem) => void` callback on every activation, even with `events: false` | [Custom events](../features/custom-events.md) |
| `trigger: 'intersection'` | Re-runs detection from an `IntersectionObserver` instead of window scroll/resize listeners; `offset` becomes the top margin | [Intersection trigger](../features/intersection-trigger.md) |
| `aria-current` | The active link gets `aria-current="location"`, removed on deactivation and on `destroy()` | [Active section detection](../features/active-section-detection.md) |

```ts
const spy = new ScrollSpy(tocElement, {
  contents: headings,
  trigger: 'intersection',
  activeClass: 'is-active',
  onActivate: (content, navItem) => navItem.scrollIntoView({ block: 'nearest' }),
});
```

## Fixes

- **Nested navigation.** With `nested: true`, `deactivateAll()` now clears `nestedClass` from every parent item, so
  parents no longer keep `active-parent` after the active section moves elsewhere. Workarounds that removed stale
  parent classes in a `gumshoedeactivate` or `gumshoeactivate` listener can be deleted.

## Dependencies and tooling

- `marked` updated to `18.2.1`; development dependencies updated (`@biomejs/biome` `2.6.8`, `jsdom` `31.0.1`,
  `vite` `8.3.8`, and others).
- `biome.json` migrated to the Biome 2.6 schema with the same lint scope.

## Upgrade checklist

- [ ] Bump `@fsegurai/scrollspy` to `^2.2.0`.
- [ ] Optional: delete any stale-`nestedClass` cleanup listener.
- [ ] Optional: if your CSS targets the link with a custom attribute for the current section, consider
  `a[aria-current='location']` instead.

See the full [changelog](https://github.com/fsegurai/scrollspy/blob/main/CHANGELOG.md).
