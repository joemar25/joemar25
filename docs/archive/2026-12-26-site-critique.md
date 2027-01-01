# Site critique

Design review, December 26, 2026. Scope: homepage, projects, project pages, about, contact, writing, play and plain view.

| Finding | Fix |
| --- | --- |
| Labels as small as 8px | No visible page text under 11px |
| Some links were only 15 to 20px tall | Footer links are 44px tall and text links at least 24px |
| Dark logos disappeared on the dark theme's About page | They now have the light backing already used on the homepage |
| About repeated its tools heading and pointed to small projects | One tools section, and links to the four main systems |
| The AI habits list had no bullets | Bullets and spacing added |
| A shared link had no preview picture | Added `app/opengraph-image.png` |
| Missing pages used the homepage's tab title | They now say "Page not found" |
| `/projects` skipped a heading level | Added a heading for screen readers |
| Large gap before project facts, and no contact link at the end | Gap removed and a contact link added |
| Three contribution lines described the source file instead of the work | Rewritten in plain words |

An automated audit in Chrome at 390 and 1280 pixels, one theme per width, found no remaining low contrast, text under 11px or links under 24px on the nine pages checked. Text inside pictures was not measured. Real phones, Firefox, Safari and a screen reader were not checked.

Follow-up the same day: the five simple case-study pictures also have phone versions with larger text, on cards and project pages. Checked in Chrome at 390 and 1280 pixels; each width loads its own version.

The owner then approved an unnamed Field Inspection App case study. Its page and the mobile filter were checked the same way at 390 and 1280 pixels, with no missing pictures or sideways overflow.

Later, the owner noted that the site looked AI-made. Slogans, all-caps section labels, the generic skill grid and the principles list were removed. The headline and introduction now describe the actual courier and field work.

On 2027-01-01 the owner found the new headline corny, so the home page now leads with the name and role. Project pictures also gained a loading placeholder. It was checked in Chrome at 390 and 1280 px with delayed, cached and failed images, and it stays still when reduced motion is on.

The owner then asked for the page to say what a client gets, without repeating the name, in a humble tone. The headline is now the offer, the name and role appear once in the introduction, a short “Working with me” list was added, and repeated text was removed from About and the share picture. Reviewed in Chrome at 390 and 1280 px.
