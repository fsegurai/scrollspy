---
label: What's New in 2.2.1
description: Release notes for @fsegurai/scrollspy 2.2.1 - passive scroll and resize listeners and dependency updates.
order: 1
tags: [ "help", "changelog", "release-notes" ]
keywords: [ "2.2.1", "passive", "scroll", "resize", "performance", "upgrade" ]
---

# What's New in 2.2.1

Released 2026-12-03. A patch release: the public API is unchanged, so upgrading from 2.2.0 needs no code changes.

## Changes

| Change | What it does | Read more |
|--------|--------------|-----------|
| Passive listeners | The window `scroll` listener, and the `resize` listener with `reflow: true`, are registered with `{ passive: true }`. The browser no longer waits for them before scrolling | [Active section detection](../features/active-section-detection.md) |

ScrollSpy never calls `preventDefault()` in these handlers, so behavior is identical; only the browser's scheduling
improves. With `trigger: 'intersection'` no window listeners are added, so nothing changes there.

## Dependencies and tooling

- `marked` updated to `18.4.0`; development dependencies updated (`@biomejs/biome` `2.6.10`, `@types/node`
  `26.6.11`, `portless` `0.19.0`, `terser` `5.51.4`, `vite` `8.4.1`).

## Upgrade checklist

- [ ] Bump `@fsegurai/scrollspy` to `^2.2.1`.

Coming from 2.1.0 or earlier? See the [2.2.0 notes](https://github.com/fsegurai/scrollspy/blob/main/CHANGELOG.md) for
element inputs, `contents`, `activeClass`, `onActivate`, `trigger: 'intersection'`, `aria-current`, and the nested
navigation fix.
