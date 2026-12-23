# Playful wordmark — PORT-010

The owner asked for something fun when visitors hover the name. The header and
footer wordmarks now share `components/wordmark.tsx`. On mouse hover the dot
tumbles over the letters and back in a loop; each letter squashes and flashes the
accent color as the dot takes off. Leaving returns
everything to place. The link still goes home, keeps one accessible name and does
not animate for touch, keyboard or reduced motion.

## Design-critic review

Reviewed in desktop Chrome in Vice and Sage at frozen moments of the loop, plus the return
to rest. Fixed: the dot blended into a letter flashing the same color on landing.
Pending: mobile layout, rendered reduced motion and owner review of pacing.
