# Verification of the Lovable pages (19 Dec 2026)

Branch `lovable-revamp`, checked locally before any push. Live site = `main` at dipeshgurav.com.

## What ships

- 11 pages built from Lovable: `/`, `/about` and 9 case studies (Maestro, EvaluateUs, LevelUp,
  TaskGPT, YourHour, JEGO, EarlyFoods, Repos Pay, Aatmnirbhar).
- Parked (Dipesh, 19 Dec 2026): Job Desk, Pattern Desk, Job App Assistant. Not built, not linked
  from any page, not in the sitemap or llms.txt. `/case-job-desk`, `/case-pattern-desk`,
  `/case-job-app-assistant` and `/build-log` redirect to `/` (302, so it can be undone).
- The 16 TaskGPT product pages are unchanged and linked 17 times from the TaskGPT case study.

## Match with Lovable

Page heights at 1440px against the Lovable preview: 11 of 13 pages identical. The two
differences are intended: TaskGPT is ~765px taller (the 17 product links) and LevelUp 30px
shorter (one line, from the punctuation fixes). Same heading count on every page. Lovable's
preview went to sleep before the homepage, About and smaller widths could be measured there; the
local pages are built from the same code.

## Checks run

| Check | Result |
|---|---|
| axe-core 4, WCAG 2.2 AA tags, 11 pages at 1440 and 390 | clean |
| Script errors on load, 11 pages | none |
| Broken images, sideways scroll (1440, 1024, 390) | none |
| Fonts loaded | Caveat, Courier Prime, Reenie Beanie on every page, as on Lovable |
| Safari engine (WebKit) vs Chrome, 11 pages at 1440 and 390 | heights within 0 to 32px, same fonts, no errors |
| Client-side navigation from the homepage to all 9 case studies | no reloads, no 404 |
| "Next case study" chain | Maestro, EvaluateUs, LevelUp, TaskGPT, YourHour, JEGO, EarlyFoods, Repos Pay, Aatmnirbhar, back to Maestro |
| Motion button | pauses every animation; stays off after reload |
| Reduced motion | nothing animates |
| `/about#contact` | lands on the contact block |
| Every local link and file in every page; every sitemap URL | 200 (only `/_vercel/insights/script.js` 404s locally; Vercel serves it) |
| Head tags (title, description, canonical, og, JSON-LD) | today's values on every page |
| Retired-claims and em dash sweep (CLAUDE.md section 4) | no hits outside the allowed exceptions |

## Speed (Lighthouse 12, mobile, median of 3, local server with gzip like Vercel)

| Page | Lovable as downloaded | After our changes | Live today |
|---|---|---|---|
| `/` | 79 | 86 | 95 |
| `/about` | 73 | 73 | 98 |
| `/case-maestro` | 79 | 79 | 98 |
| `/case-taskgpt-full` | | 76 | |

Accessibility 100 and SEO 100 on all. What changed: fonts self-hosted and preloaded (first text
1.8 to 2.4 s, was 2.6 to 3.0 s), About's layout shift gone (0.13 to 0), main script 597 KB to
387 KB (parked pages out; case text moved into each page's own file). What remains: one ~0.7 s
task on a mid-range phone while React starts the page, on every page. That is the cost of shipping
the Lovable app and cannot be removed without replacing its code.

Paintings were measured on every page at seven screen sizes up to 3840x2160: each one is shown
whole on large screens and drawn wider than the screen on phones, so none was cropped or shrunk.

## Shared footer, phone header, Patrick Hand (19 Dec 2026)

- axe-core (WCAG 2.2 AA tags): the 11 pages at 1440 and 390 wide, clean; the header with the phone
  menu open, clean.
- Footer text contrast against the painting's worst 2% of pixels: 4.86:1 or better on the homepage,
  About and case studies at 320, 390, 1440 and 2560 wide (the same numbers on every page).
- Header: Menu button below 400px (opens, closes on Escape with focus back on the button, on a tap
  outside and on a link); one line with "DG" and no arrows from 400 to 760px; full name and arrows above.
- No sideways scroll at 320 or 390; Aatmnirbhar's title fits 320 in Patrick Hand.
- Safari's engine: same fonts and page heights as Chrome; the TaskGPT and LevelUp height differences
  (up to 113px on a 62,000px page) are the same on the live site before this change.

## About edits, phone image viewer, story tweaks (19 Dec 2026)

- axe-core: the 11 pages at 1440 and 390 wide, clean; the header with the phone menu open, clean.
- Footer text contrast: 4.85:1 or better on the homepage, About and Maestro at 320 and 390 wide, with
  Case Studies above Menu on phones and no football.
- Phone image viewer (iPhone 13 profile, Chrome and WebKit): fills the screen (390 by 664), close button
  44px round at the top right; double-tap zooms 2.5 times at the tap and back; one finger pans when zoomed,
  kept inside the picture; pinch zooms up to 5 times. Closing returns focus to the image button (on the
  live site before this change it went to the page body). Wider screens keep the framed dialog.
- Story popup on a phone: closing it by a tap outside now fades it where it was (it used to jump to the
  top left at full strength and slide back).
- About: no beliefs section, no Aatmnirbhar section or Notable line (the site footer still lists the
  Aatmnirbhar case study), the new founding-designer and state-of-mind lines, 79 skills.
- No sideways scroll at 320 or 390; Safari's engine as in the previous round.

## Back to top, footer Home, About skills (19 Dec 2026)

- "Back to top" on the homepage, About and Maestro, at 1440 and 390 wide: lands at the very top with
  the header in view; the next Tab goes to the name.
- Home first in the Menu column, marked current only on the homepage; on phones the Menu links are in
  two columns. Footer text 4.81:1 or better at 320, 390 and 1440.
- About: ten skills shown, "Show all 74 skills and tools" opens the rest (aria-expanded), all 74 in the
  HTML. axe clean on all 22, no sideways scroll, Safari's engine with the same fonts.

## Footer order, story card (20 Dec 2026)

- Case Studies before Menu on the homepage, About and Maestro at 320, 390, 760, 800, 1000, 1024, 1440
  and 2560 wide; also first in the markup, so in reading and Tab order.
- Phones: one tap on a product shows the card; a tap on its picture, name or description opens that case
  study (YourHour, LevelUp, Maestro). Desktop hover and click unchanged; the card is not a tab stop there.
- Footer text 4.81:1 or better at 320 to 2560; About's "Back to the story" 5.95:1 or better (was 4.33:1
  near 1024px). axe clean on all 22, no sideways scroll, Safari's engine with the same fonts.

## Story cards, lazy glide (20 Dec 2026)

- Homepage: nine case study cards (five under the Mindefy paragraph, four under TaskUs), each linking to
  its study, also in the saved HTML. Five across at 1440, two columns at 390 and 320.
- Glide in Chrome and Safari's engine: one 600px wheel moves 282px (Chrome) by 300 ms and settles at 450 by
  about 2 s; five separate scrolls move five times; a 60-event trackpad stream moves about 1,700px; Motion
  off scrolls natively. About uses the same glide.
- axe clean on all 22, no sideways scroll at 390 and 320, no script errors.

## Not checked locally

- Vercel redirects (`vercel.json`): check on the preview deployment.
