# Animated link icons — PORT-010

The owner asked for animated destination icons when hovering the footer links,
with the same interaction on similar links.

`LinkPeek` in `components/link-peek.tsx` reuses the existing contact icons.
The icon pops out of its link on hover or keyboard focus, then plays its own
motion: GitHub's tail wags, LinkedIn's dot hops while its letter draws, the
envelope flap opens and the resume lines write themselves.

Applied to the footer, header Contact, GitHub links on Writing and project pages,
and Contact links on Home, About, articles and the 404 page. Contact page cards
animate their existing icons. No new dependency.

## Catch the icon

The owner then asked for something fun when a visitor reaches for the icon. With a
mouse, it dodges twice, then lets itself be caught, spins and can be clicked to
follow its link. It resets 2.2 seconds after the pointer leaves. Only one
icon can be out at a time: reaching for another link sends the first one home.
The text link is unaffected. Reduced motion skips the chase, so the icon is clickable at once.
Icons beside a label keep running away from it so they do not cover the text.

A striped, springy rope ties a dodging icon to its label so its origin stays clear.
It bows away from the label text. Icon motion loops while an icon is out, and each
catch leads into another round. The rope is drawn only during a chase.

## Design-critic review

Rendered in desktop Chrome at 1920px: footer, header and Contact cards, Writing,
Home, About and one project page. Vice was used throughout; Sage on About only.

- Fixed: icons covered nearby text on Writing, About and project pages. They now
  sit beside those links instead of above them.
- Keyboard focus shows the icon without movement. Reduced motion shows it without
  movement. Touch devices do not get the hover effect.
- Header Contact shows no icon while on `/contact`, matching its hidden arrow.

Pending: narrow/mobile layout (the browser window could not be resized), rendered
reduced motion, the resume icon, article and 404 links, and owner review of pacing.

## Verification

Docs, profile, lint, 47 tests, build, build trace and types passed. `format:check`
stops on the tool-generated `.impeccable/hook.cache.json` only. No commit made.
