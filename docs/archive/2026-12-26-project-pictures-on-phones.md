# Project pictures on phones

Design review, December 26, 2026. Scope: homepage, `/projects` and project pages.

| Finding                                                             | Fix                                                            |
| ------------------------------------------------------------------- | -------------------------------------------------------------- |
| Phone cards cut off the sides of the case-study pictures            | Cards now keep the 8:5 shape of the pictures at every width    |
| Text in the detailed pictures was too small on phones               | Phones get a two-column version through the new `narrow` field |
| The main system was third in the list                               | `order` places it first                                        |
| The portfolio project had no picture and the Django one was unclear | Added a homepage capture and a closer crop                     |
| The Django caption said the hosted copy was failing                 | Removed, because the hosted copy works again                   |

Checked with Chrome at 390, 768 and 1280 pixels on the production build, in one dark and one light theme: no missing pictures and no sideways overflow. Unit tests, lint, types, build and production smoke checks passed. Real phones, Firefox and Safari were not checked.
