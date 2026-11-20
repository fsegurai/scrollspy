# Feature: arkodex-consumer-improvements

Objective: make `@fsegurai/scrollspy` simpler and better to use from Arkodex (and similar docs sites). Status: done, uncommitted (2026-11-19).
Source: Arkodex consumer audit, 2026-11-18 · Locator: `odd/tasks/arkodex-consumer-improvements.md` · Engram mirror: `odd/arkodex-consumer-improvements/tasks` (create when scheduled).

## Specs

Arkodex paths are relative to the Arkodex repository root. Library paths are relative to `packages/scrollspy/src/`.

### S1 (proposal) — ScrollSpy 2.2: element inputs, ARIA, callbacks, IntersectionObserver
- Friction: the constructor takes only a selector string (`index.ts:24`, resolved with `document.querySelector`, line 71) and contents by selector (`content: '[data-gumshoe]'`); the active state is a hard-coded `active` class (`index.ts:239,263`) with no `aria-current`; updates run on window `scroll`/`resize` listeners (`index.ts:336,340`). Arkodex's TOC loader (`projects/kit/docs/services/table-of-contents-loader/table-of-contents-loader.service.ts`) must give the TOC a global id, look it up with `getElementById` (line 69) and wait a double `requestAnimationFrame` (lines 35-36); it is `providedIn: 'root'` (line 15), so two TOCs on one page collide.
- Proposal: accept `navElement: Element | string` and `{ contents?: Element[] }`; set `aria-current="location"` on the active link; `activeClass` and `onActivate(content, navItem)` options; use `IntersectionObserver` instead of scroll/resize listeners (keep `offset` / `bottomThreshold` semantics through `rootMargin`). Keep the 2.x string API working.
- Arkodex simplification: the TOC component creates its own instance from its element reference (no global id, no `getElementById`, no double rAF, no root singleton); `aria-current` comes for free.
- Value/effort: medium / low.

## Tasks
- [x] T1 — S1 — inline — done 2026-11-19 (RED 9+7 fail → GREEN 62 pass, 100% coverage) — no commit (user commits manually)

## Log
- L1 (2026-11-18) — User request, verbatim: "for libraries improvements, add notes to their respective repos for later implementation". These specs come from the Arkodex consumer audit of the same date.
- L2 (2026-11-18) — Arkodex currently pins the published `@fsegurai/scrollspy` `^2.1.0` (installed 2.1.0). Claims checked against `packages/scrollspy/src` on `development`.
- L3 (2026-11-19) — User request, verbatim: "let's start working on the improvements requested by Arkodex and Arkenda for better integration with these libraries *except ngx-shared-docs and axiom)". T1 implemented in `packages/scrollspy/src/{index,types}.ts`, 10 specs in `spec/index.test.ts`, README options table + "Element References" section, CHANGELOG Unreleased. Checks: `bun run test` 52 pass, `tsc --noEmit` OK, `biome check` clean, `build:packages` OK, coverage 96.97% lines. Open: replacing scroll/resize listeners with IntersectionObserver changes runtime behavior for all 2.x users, and `bottomThreshold` / function `offset` have no exact `rootMargin` equivalent — needs a user decision. Follow-up seen (pre-existing, not changed): with `nested: true`, `deactivateAll()` only clears `nestedClass` from elements that carry the active class, so parent `li`s keep `active-parent` after the active section moves.
- L4 (2026-11-19) — User decision, verbatim: "opt-in - fix any issues and continue". Added `trigger: 'scroll' | 'intersection'` (default `'scroll'`; falls back to scroll without `IntersectionObserver`; `offset` → `rootMargin` top, function read once; `bottomThreshold` applied only when an intersection fires — documented). Fixed the nested follow-up: `deactivateAll()` clears `nestedClass` from every nav element when `nested` is on. Checks: `bun run test` 62 pass, `tsc --noEmit` OK, `biome check` clean, `build:packages` OK, `src/index.ts` coverage 100%.
- L5 (2026-11-19) — User request, verbatim: "bump projects and libraries to the new versions, update changelog and readmes and create docs for this new version release - don't commit nor publish anything". Prepared release 2.2.0 (minor): root and `packages/scrollspy` `package.json` 2.1.0 → 2.2.0, `bun.lock` workspace entry refreshed; CHANGELOG `[Unreleased]` cut to `[2.2.0] - 2026-11-19` (empty Unreleased kept, compare links updated); README feature bullets and TOC entries for the new options; `docs/2.2.0/` created from 2.1.0 (new `help/whats-new.md`, `features/element-references.md`, `features/intersection-trigger.md`, updated options/types/methods/events and affected feature/guide/help pages, playground `component` sample, nested sample workaround removed), manifest regenerated. Checks: `bun run test` 62 pass, `bun run build` OK, `biome check` clean, manifest `--validate` 30 valid / 0 warnings. Nothing committed, tagged or published.
