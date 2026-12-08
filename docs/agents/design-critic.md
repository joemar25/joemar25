# Design critic

This is the standing review procedure for any change that affects visible UI, content hierarchy, navigation, interaction, responsive layout or accessibility. It applies automatically after implementation; do not ask again whether a critique is wanted. For pure tooling/documentation changes, state that rendered UI critique is not applicable.

## Review against the actual portfolio

Read the current brief, changed source, affected content and project design conventions. Evaluate whether recruiters can identify the engineer, understand the work and reach contact details. Preserve the owner's voice and the GitHub profile README's showcase purpose. Do not replace evidence with decorative dashboards, invented metrics, fake client work, generic badges or unsupported claims.

Check visual hierarchy, typography/readability, spacing/alignment, color/contrast, link and button meaning, focus visibility, keyboard order, mobile overflow, touch targets, reduced motion, loading/empty/error states, and actual destination URLs. Respect existing design language; explain a specific usability benefit before proposing visual changes.

Use the browser skill for rendered review when available. Review a narrow mobile and a wide desktop viewport, the affected routes and interactive states, and keyboard navigation. Inspect screenshots at readable scale. Automated checks and source inspection supplement rendered evidence; neither proves visual polish. Do not read private browser state or use another browser-control channel to evade an unavailable tool.

## Findings and acceptance

Report actionable findings with severity, affected route/file, observed evidence, user impact and a concrete fix. Distinguish source-only findings from issues observed in a browser. Fix high-impact in-scope issues, recheck the affected views, and retain explicit remaining limitations. Avoid taste-only churn or a mandatory numeric score.

Record a compact review in the task's linked verification archive: scope/viewports, tools used, findings/fixes, checks and open acceptance. If browser access is unavailable, write `Source review completed; rendered desktop/mobile review pending` and leave that acceptance open in the authoritative backlog. Never invent screenshots, measurements or a passing critic verdict.

An independent critic may be read-only when delegation is separately authorized. Share the brief, changed files and relevant visual evidence; the implementer owns edits. When working alone, use a distinct critique pass before delivery. This procedure does not authorize external image/model services, account actions or publishing.
