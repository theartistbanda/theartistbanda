# Lovable revamp: design

Date: 19 Dec 2026. Agreed with Dipesh in chat on 19 Dec 2026.

## Intent

Dipesh designed a new version of his portfolio in Lovable ("Dipesh Gurav Portfolio"): a painted, illustrated story in greens and teals, with swaying leaves, a river scene, a water sound and handwritten type. He wants dipeshgurav.com to match it exactly, pixel for pixel, on every screen size: the homepage, the new About page and the 12 case studies Lovable rebuilt. One look, Lovable's colours, no dark or light theme. Every Lovable font comes with it, as Lovable loads them: Caveat (handwritten body and notes), Reenie Beanie (handwritten headings and lines), Londrina Sketch, Courier Prime for labels (it replaces JetBrains Mono), and Arial for body text (Dipesh, 19 Dec 2026: "make sure we are picking the caveat font too with everything"). The build check fails if any of the four web fonts is missing from a page.

North star from the Lovable project: hiring teams and clients discover a designer whose work makes them want to hire him; measured by visitors who open a case study each month.

## Goals

- `/`, `/about` and the 12 case pages look and behave exactly like the Lovable project at desktop, tablet and phone widths.
- Same addresses as today, so links and search rankings carry over.
- Each page is complete HTML on arrival (text, images, meta), not drawn by script after load.
- When Dipesh changes the design in Lovable, a fresh download and one command rebuild the site.
- No Lovable paid plan needed, and the live site never depends on Lovable's servers.

## Non-goals

- Redesigning anything. Lovable is the reference; we copy it.
- Restyling the 16 TaskGPT product pages. They stay in today's grey look.
- Removing old files the new pages no longer use (shared.js, site.css and others). Later, separately.

## Anti-goals (a failure even if it works)

- Worse search: lost titles, descriptions, link previews, canonical tags or the Person structured data.
- Noticeably slower pages than today.
- The 16 TaskGPT product pages left with no links pointing to them.
- Retired claims or em dashes on the live site.
- Running a case build script later and silently overwriting a new page.

## Constraints

- Hosting stays Vercel, static, from `main`, `cleanUrls` on. Work on a branch; show Dipesh a localhost preview; push only after his yes.
- The Lovable code is untrusted download material until read; it lives in `docs/lovable/` (already in `.vercelignore`).
- Content rules in CLAUDE.md sections 2 to 4 still apply to the words. Its design rules (monochrome, dark mode, Caveat only for the hello, Inter Tight) are replaced by Dipesh's decision of 18 Dec 2026; CLAUDE.md is rewritten to say so.
- WCAG 2.2 AA: anything moving for more than five seconds needs a pause; sound needs its own control (Lovable has one).

## Approaches considered

1. **Prerender the Lovable app into static pages and drop them into the current site (picked).** Same addresses, full HTML, everything else untouched, quick rebuilds after Lovable changes. Trade-off: the Python scripts that built 6 of those case pages from source files stop being the source for them.
2. Port the design by hand into `shared.jsx`, `variant-a.jsx` and the case build scripts. Keeps the old pipelines, but 14 pages rewritten by hand, hard to make pixel exact, and every Lovable change redone by hand.
3. Run the Lovable app itself (server rendered) on Vercel. Most faithful, but changes the hosting setup and every other file has to move inside the app, for no visible gain over 1.

Dipesh picked 1 on 19 Dec 2026, on condition that it does not hurt SEO or performance and needs no Lovable premium.

## Design

### Source and build

- `docs/lovable/app/`: the Lovable download, as downloaded (minus `node_modules`). Replaced whole on each fresh download.
- `docs/lovable/patch.py`: applies our changes to a fresh copy, idempotently, and fails loudly if a patch no longer fits:
  - painted assets: rewrite each `src/assets/*.asset.json` `url` from `/__l5e/assets-v1/...` to `/assets/lovable/<file>`;
  - case images and links: `https://dipeshgurav.com/assets/` and `https://dipeshgurav.com/case-` become root-relative;
  - text fixes (below);
  - head additions (below);
  - the TaskGPT product links (below);
  - the motion pause control (below).
- `docs/lovable/build.sh`: copies `app/` to a scratch work folder, runs `patch.py`, installs with npm, builds, prerenders the 14 routes to HTML, and copies the result into the repo root:
  - `index.html`, `about.html`, and `case-<name>.html` for the 12 routes, so `cleanUrls` serves them at today's addresses;
  - the JS and CSS bundles into `/_lovable/` (hashed file names);
  - checks before copying: no em dash in any output page, every page has title, description, canonical, og:image; every `/assets/...` reference exists.
- Prerendering: the builder's call (TanStack Start's prerender option, or run the built server locally and save each route's HTML). Output must hydrate so the client-side features work: leaf motion, water sound, image zoom, video dialogs, chapter highlighting, same-window links between case pages.
- Painted images (51, about 4.8 MB): downloaded once from the Lovable preview into `assets/lovable/`. A fresh download that adds an image needs its file fetched too; `build.sh` lists any missing.

### Text fixes

- Em dashes (about 120, in page titles, captions and copy): replaced with a comma, colon or full stop by sense, listed explicitly in `patch.py`; the build fails if any remain.
- Copying glitches: a space before a full stop or comma (about 25, for example "a timed challenge ."), removed.
- Nothing else in the words changes.

### SEO additions per page

From today's pages: canonical URL, og:image and twitter:image (today's preview images), og:url, and the Person JSON-LD (homepage, About, and YourHour, JEGO, EarlyFoods with `alternateName`), plus each case page's existing description where Lovable's is weaker or missing. `sitemap.xml`, `robots.txt` and `llms.txt` stay; check their addresses still exist.

### The 16 TaskGPT product pages

Kept as they are. The new TaskGPT case study gets a small "Read this as its own case study" link in each product's section, to the same 16 addresses as today (mapping from today's `case-taskgpt-full.html`). `docs/taskgpt/build_taskgpt.py` stops writing `case-taskgpt-full.html` (it still writes the hub and the 16 product pages), so a rebuild cannot overwrite the new page. The other case build scripts (LevelUp, EvaluateUs, Maestro, Job Desk, Pattern Desk, Repos Pay) get the same guard: they no longer write their `case-*.html` by default.

### Motion and sound

- A small pause control for the swaying leaves, river motion and birds, styled like the water sound toggle and sitting beside it; remembered for the visit. Reduced motion already stops them (Lovable's CSS).
- Water sound: unchanged. Browsers block sound until the visitor interacts, so the toggle governs it.

### Retired with this change

The current homepage and About (`shared.jsx`, `variant-a.jsx`, `init.js` rendering, the contact form, the theme toggle and popup, the "Built with AI" section) are no longer served at `/` and `/about`. Their files stay in the repo for now. The contact form's Apps Script is untouched.

## Checks before asking to go live

- Side by side with the Lovable preview at 1440, 1024, 768 and 390 px wide for all 14 pages.
- Chrome and Safari (WebKit), both themes no longer apply.
- axe-core on all 14 pages; keyboard through header, footer, chapters, lightbox.
- Lighthouse performance and SEO for `/`, `/about`, `/case-maestro`, compared with today's live scores.
- Retired-claims grep (CLAUDE.md section 4) over the output pages.
- The 16 product links resolve; old redirects in `vercel.json` still work.

## Left to the builder

- Prerender mechanics, bundle path name, how `patch.py` structures its patches.
- Exact wording of each em dash replacement, within "comma, colon or full stop, by sense".
- Pause control's label and icon, within "looks like the water toggle".
