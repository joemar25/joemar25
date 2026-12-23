# PORT-010 — Mouse drag scrolling and text interaction

The owner requested mobile-like scrolling with a held left mouse button, smooth movement, and restoration of the earlier text-selection restriction after observing highlighted article text. This is a scoped enhancement within PORT-010; other visual acceptance remains open. No commit, push or deployment.

## Implementation

- Existing behavior: native scrolling, smooth anchor navigation, neon cursor, editable form fields and explicit Contact copy buttons. Concurrent navigation changes restored selection; preserve those navigation changes while superseding their selection decision per the latest owner feedback.
- A root client component handles mouse-only vertical dragging after a six-pixel threshold. Frame-based easing follows movement and settles on release; reduced motion follows directly. Drag scrolling stops at document boundaries and cancels on blur, cancellation, pointer exit, wheel or keyboard input. Cleanup removes listeners and animation frames.
- Controls, links, editable regions, custom roles/tab stops, nested scroll containers, touch/pen, modifier gestures and scrollbars are excluded. A grabbing cursor appears during a drag; release clicks are suppressed after dragging, while keyboard activation remains available.
- Restored the existing selection/copy guard and CSS restriction. Inputs, textareas and editable regions keep native selection and clipboard editing. Explicit Contact copy buttons remain available.

## Verification and review

- Source review completed; rendered desktop/mobile review pending. Browser connection failed with the desktop app network-policy requirement; no rendered drag, theme, mobile, focus or motion acceptance is claimed.
- Separate design-critic source pass: preserves visual layout, keyboard navigation and native controls; reduced motion avoids easing. Identified and fixed a potential endless animation caused by rounded browser scroll positions, and ensured native wheel/keyboard input cancels easing. No numeric contrast or rendered polish claims.
- `node --test tests/drag-scroll.test.mjs`: 5 passed. Isolated event/animation tests exercise gesture direction/threshold, ignored native gestures, cancellation/cleanup, click suppression, reduced motion, boundary clamping and easing completion with rounded scroll positions.
- `npm test`: 47 passed. `npm run lint`, `npm run build`, `npm run typecheck` and `npm run docs:check` passed. `npm run build:check`: 14 manifests / 2,270 references passed. `git diff --check` passed with line-ending notices only.
- `npm run format:check` fails only on the existing unrelated `.impeccable/hook.cache.json`; changed maintained files pass formatting. Graphify status was stale, so source navigation was used. Production HTTP smoke was not rerun for this interaction-only change; prior navigation smoke remains separate evidence.

## Remaining acceptance

PORT-010 remains Partial. Next: PORT-010 rendered desktop/mobile drag and release behavior in both themes, controls/form editing and native touch scrolling, followed by its existing launch checks. No momentum fling is implemented; release settles the short easing distance.
