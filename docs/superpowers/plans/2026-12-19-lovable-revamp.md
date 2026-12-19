# Lovable revamp Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Serve `/`, `/about` and the 12 case pages as static prerendered copies of Dipesh's Lovable project, with our text, SEO and accessibility fixes, rebuildable from a fresh Lovable download with one command.

**Architecture:** The Lovable download is kept verbatim in `docs/lovable/app/` (off the public site). `docs/lovable/build.sh` copies it to a scratch folder, runs `patch.py` on the copy, builds it with Vite, prerenders the 14 routes to HTML, runs `check_output.py`, and copies pages, bundles and nothing else into the repo root. Painted images live in `assets/lovable/`.

**Tech Stack:** TanStack Start 1.168 (React 19, Vite 8, Tailwind 4) as Lovable generated it; npm on Node 24; Python 3 (stdlib only, `unittest`) for patch and checks; Vercel static hosting with `cleanUrls`.

**Spec:** `docs/superpowers/specs/2026-12-19-lovable-revamp-design.md`

## Global Constraints

- Work on branch `lovable-revamp`. Never commit `.agents/` or `AGENTS.md` (repo root). Push only after Dipesh says yes.
- Never edit `docs/lovable/app/` by hand: all changes go through `patch.py`, so a fresh download reapplies them.
- Run Python that reads downloaded files with `python3 -I`. Never run anything from inside the downloaded folder's own scripts except the npm build of the scratch copy.
- No em dash (U+2014) in any output page, alt text or meta; en dashes only in year ranges (`2021–2026`).
- Words otherwise unchanged from Lovable, except the listed fixes. CLAUDE.md sections 2 to 4 (content rules, verified facts, retired claims) still apply.
- Fonts exactly as Lovable loads them: Caveat, Reenie Beanie, Londrina Sketch, Courier Prime (Google Fonts link in `__root.tsx`), Arial body.
- Lovable's colours only; no theme toggle, no dark mode.
- Same addresses: `index.html`, `about.html`, `case-<slug>.html` for slugs `maestro evaluateus levelup taskgpt-full yourhour jego earlyfoods job-desk pattern-desk job-app-assistant repos-pay aatmnirbhar`.
- The 16 TaskGPT product pages, `case-taskgpt.html`, `assets/` (other than `assets/lovable/`), `vercel.json`, `sitemap.xml`, `robots.txt`, `llms.txt`, the CV PDF: untouched except where a task says so.

## Review Focus

1. A visitor lands directly on `/case-jego` (no client navigation first): the page must be complete HTML and then hydrate; leaves, sound toggle, lightbox and chapter links must work. Pinned in Task 4 (check every route file has hydration script tags) and Task 6 (browser check per page).
2. A fresh Lovable download where a patched string moved: `patch.py` must fail with the file and the missing anchor, never silently skip. Pinned in Task 2 (`test_missing_anchor_raises`).
3. Clicking from one case page to the next in the browser (client-side routing, no reload) on the static host: the next page must render with its own title and the 404 component must never show. Pinned in Task 6 (click-through check).
4. A visitor with reduced motion, or who presses the new pause control, then reloads within the visit: motion stays stopped. Pinned in Task 3 (`test_motion_toggle_patch`) and Task 6.
5. An old address (`/case-taskgpt`, `/build-log`, `/career`, `www.`) still redirects as `vercel.json` says, and the 16 product pages still open. Pinned in Task 6 (curl table).

---

### Task 1: Vendor the Lovable source and its painted images

**Files:**
- Create: `docs/lovable/app/` (the download, without `node_modules`), `docs/lovable/fetch_assets.py`, `docs/lovable/test_fetch_assets.py`, `docs/lovable/README.md` (how to refresh: replace `app/`, run `fetch_assets.py`, run `build.sh`)
- Create: `assets/lovable/<original_filename>` for each `app/src/assets/*.asset.json`

**Interfaces:**
- Produces: `asset_targets(app_dir: Path) -> list[tuple[str, str, int]]` returning `(lovable_url_path, local_filename, size)` per asset JSON; `local_asset_path(name) == "/assets/lovable/" + name`. Task 2 uses `local_asset_path`.

- [ ] **Step 0: Branch:** `git switch -c lovable-revamp` from `main`.
- [ ] **Step 1: Write the failing test** `test_asset_targets_reads_every_json`: on a temp dir with two asset JSONs, returns both, with `original_filename` and `size` from the JSON; `test_missing_files_listed`: `missing(app_dir, assets_dir)` returns names whose file is absent or whose byte size differs from `size`.
- [ ] **Step 2: Run** `python3 -I -m unittest docs/lovable/test_fetch_assets.py` → FAIL (module missing).
- [ ] **Step 3: Implement** `asset_targets`, `missing`, `local_asset_path` in `docs/lovable/fetch_assets.py`. Downloading is done in the browser session (the preview host needs the user's Lovable sign-in): the script prints the list of URLs for a browser fetch and, when run with `--check`, exits 1 if `missing()` is non-empty.
- [ ] **Step 4: Run** the tests → PASS.
- [ ] **Step 5: Copy** the download into `docs/lovable/app/` (from `~/Downloads/e49f14d1-2d9d-4a66-967a-28a07d655a0c.zip`, excluding `node_modules`, `.lovable/`, `bun.lock`), fetch all 51 images into `assets/lovable/` via the open Lovable preview in Chrome (fetch each URL as a blob, save with its original filename), then `python3 -I docs/lovable/fetch_assets.py --check` → exit 0.
- [ ] **Step 6: Commit** `docs/lovable/` and `assets/lovable/` ("Lovable source and painted images").

### Task 2: `patch.py`: paths and text fixes

**Files:**
- Create: `docs/lovable/patch.py`, `docs/lovable/test_patch.py`, `docs/lovable/emdash.json`

**Interfaces:**
- Consumes: `local_asset_path` (Task 1).
- Produces: `class PatchError(Exception)`; `replace_once(text: str, old: str, new: str, where: str) -> str` (raises `PatchError(where + ": anchor not found: " + old[:60])` when `old` is absent and `new` is not already present, making it idempotent); `apply_all(work_dir: Path) -> list[str]` returning a log of applied patch names. Tasks 3 and 4 add patch functions that `apply_all` calls.

- [ ] **Step 1: Write the failing tests:**
  - `test_asset_urls_rewritten`: an asset JSON with `"url": "/__l5e/assets-v1/abc/scene-river-still.webp"` → `"/assets/lovable/scene-river-still.webp"`; same rewrite for `__l5e` paths inside `src/lib/*.ts` strings (portfolio card images).
  - `test_absolute_site_links_relative`: `"https://dipeshgurav.com/assets/levelup-dashboard-1.jpg"` → `"/assets/levelup-dashboard-1.jpg"`; `"https://dipeshgurav.com/case-jego"` → `"/case-jego"`; `https://dipeshgurav.com/dipesh-gurav-cv.pdf` → `/dipesh-gurav-cv.pdf`. Not applied to og:image values (those must stay absolute; Task 4 sets them).
  - `test_spacing_glitches`: `"a timed challenge ."` → `"a timed challenge."`; `"on Behance , under"` → `"on Behance, under"`; `"AuthorAI ( TaskScribe )"` → `"AuthorAI (TaskScribe)"`; `"(Business Continuity Plan )"` → `"(Business Continuity Plan)"`. Applied only inside string literals in `src/lib/*.ts`.
  - `test_year_range_dash`: `"2021 — 2026"` → `"2021–2026"`.
  - `test_emdash_table_applied_and_none_left`: with a fixture containing two entries from `emdash.json`, both replaced; `assert_no_emdash(work_dir)` raises `PatchError` listing file and line when any U+2014 remains in `src/routes`, `src/lib`, `src/components` (excluding `components/ui`, comments, and `README.md`).
  - `test_missing_anchor_raises`: `replace_once("abc", "zzz", "y", "f.ts")` raises `PatchError` containing `"f.ts"`.
  - `test_idempotent`: running `apply_all` twice on the same copy gives identical files.
- [ ] **Step 2: Run** `python3 -I -m unittest docs/lovable/test_patch.py` → FAIL.
- [ ] **Step 3: Write `emdash.json`**: a list of `{"file", "old", "new"}` covering every U+2014 in the download (about 120: titles in each route's `head()`, `__root.tsx`, `CaseStudy.tsx` kicker and lightbox title, captions and copy in `lib/`). Each `new` uses a comma, colon or full stop by sense (titles: `"Maestro: a conversation, not another dashboard | Dipesh Gurav"`, `"Dipesh Gurav, Lead Product Designer, London"`, `"LevelUp | Case study | Dipesh Gurav"` pattern for `study.name + " — Case study | ..."`). Comments may keep theirs. Generate the candidate list with a grep, then decide each by hand.
- [ ] **Step 4: Implement** the patch functions and `apply_all` in `patch.py` (stdlib only; regex for the spacing rule limited to `[A-Za-z0-9)] [.,]` followed by space, quote or end, and `\( ` / ` \)`).
- [ ] **Step 5: Run** the tests → PASS. Then run `apply_all` on a scratch copy of `docs/lovable/app` and confirm `assert_no_emdash` passes.
- [ ] **Step 6: Commit** ("Lovable patch: paths and text fixes").

### Task 3: `patch.py`: TaskGPT product links and the motion pause control

**Files:**
- Modify: `docs/lovable/patch.py`, `docs/lovable/test_patch.py`
- Create: `docs/lovable/patches/MotionToggle.tsx`, `docs/lovable/patches/motion.css` (copied into the work copy by the patch)

**Interfaces:**
- Produces: `patch_taskgpt_links(work_dir)`, `patch_motion_toggle(work_dir)`, both called from `apply_all`.

- [ ] **Step 1: Write the failing tests:**
  - `test_taskgpt_link_block`: after patching, `src/lib/maestro.ts` `StudyBlock` union includes `{ kind: "link"; text: string; href: string }`; `CaseStudy.tsx` renders `kind === "link"` as `<p className="case-own-page"><a href={item.href}>{item.text} <ArrowUpRight …/></a></p>` (plain `<a>`, a full page load, because these pages are outside the app); `case-taskgpt-full.ts` has exactly 17 link blocks with text `"Read this as its own case study"`, each the first block of its product section, mapped: `document-search→/case-taskgpt-document-search`, `home-page→/case-taskgpt-home`, `reports→/case-taskgpt-reports`, `authorai→/case-taskgpt-authorai`, `observability→/case-taskgpt-observability`, `assistai→/case-taskgpt-assistai`, `agentic-ai→/case-taskgpt-agentic-ai`, `chatbotify→/case-taskgpt-chatbotify`, `bcp→/case-taskgpt-bcp`, `knowledgebase-utility→/case-taskgpt-knowledgebase`, `taskgpt-dashboard→/case-taskgpt-dashboard`, and inside `chrome-extensions` after the headings `translatebuddy→/case-taskgpt-translatebuddy`, `taskscribe-and-authorai→/case-taskgpt-authorai`, `shield→/case-taskgpt-shield`, `shield-co-pilot→/case-taskgpt-shield-copilot`, `deepfake-detection→/case-taskgpt-deepfake-detection`, `productivity-tracker→/case-taskgpt-productivity-tracker`.
  - `test_motion_toggle_patch`: `WaterSound.tsx` renders `<MotionToggle />` beside its button; `MotionToggle.tsx` exists in `src/components/`; `styles.css` contains `html[data-motion="off"]` rules that set `animation-play-state: paused` on `.balcony-leaf, .vista-leaf, .vista-mist, .river-water, .river-bird, .river-wing, .river-current, .float`; the toggle stores `"off"` in `sessionStorage["motion"]` and sets `document.documentElement.dataset.motion` on mount from it.
- [ ] **Step 2: Run** → FAIL.
- [ ] **Step 3: Implement.** `MotionToggle`: a `<button className="water-toggle motion-toggle" aria-pressed>` with lucide `Pause`/`Play` icons and the visible text `Motion: on` / `Motion: off`, matching the water toggle's style and sitting to its left (`.motion-toggle { right: calc(18px + <water toggle width> + 8px) }`; on phones stack above it). Add `.case-own-page` styles in `motion.css`: Courier Prime 11px uppercase label style, same link colour as `.vista-link`.
- [ ] **Step 4: Run** → PASS.
- [ ] **Step 5: Commit** ("Lovable patch: TaskGPT product links, motion pause").

### Task 4: `build.sh`, prerender and `check_output.py`

**Files:**
- Create: `docs/lovable/build.sh`, `docs/lovable/prerender.py`, `docs/lovable/check_output.py`, `docs/lovable/test_check_output.py`, `docs/lovable/seo.json`
- Modify (via `patch.py`): `vite.config.ts` in the work copy: `vite: { build: { assetsDir: "_lovable" } }`; each route's `head()` gains the `seo.json` entries.
- Output in repo root: `index.html`, `about.html`, 12 `case-*.html`, `_lovable/` (deleted and recreated each build).

**Interfaces:**
- Consumes: `apply_all` (Tasks 2 and 3), `fetch_assets.py --check` (Task 1).
- Produces: `ROUTES: dict[str, str]` in `prerender.py` mapping path to output file (`"/" → "index.html"`, `"/about" → "about.html"`, `"/case-maestro" → "case-maestro.html"`, …); `check_page(html: str, path: str) -> list[str]` (problems; empty list means pass).

- [ ] **Step 1: Write `seo.json`** from today's pages (read before they are replaced): per route, `canonical` (`https://dipeshgurav.com` + path, `/` for home), `og:url`, `og:image` and `twitter:image` (today's absolute preview image), and the Person JSON-LD block verbatim for `/`, `/about`, `/case-yourhour`, `/case-jego`, `/case-earlyfoods`. Where Lovable's description is missing or shorter than today's, use today's.
- [ ] **Step 2: Write the failing tests** for `check_page`: returns a problem for each of: missing `<title>`, missing meta description, missing `rel="canonical"`, missing `og:image`, any U+2014 in the text or attributes, any of `Caveat`, `Reenie+Beanie`, `Londrina+Sketch`, `Courier+Prime` missing from the fonts link, no `<script` pointing into `/_lovable/` (no hydration), any `src`/`href` starting `/__l5e/`, any `/assets/...` reference whose file does not exist in the repo, any retired-claim term from CLAUDE.md section 4 that applies to that page (at least `Nottingham`, `9 years`, `11 years`, `12+`, `40%` outside alt text of Pattern Desk, `WCAG 2.1`, `millions`, `Full right to work`); and an empty list for a fixture page that has all of them right.
- [ ] **Step 3: Run** `python3 -I -m unittest docs/lovable/test_check_output.py` → FAIL; implement `check_page`; run → PASS.
- [ ] **Step 4: Write `build.sh`:** `set -euo pipefail`; check `git status` shows branch `lovable-revamp`; `python3 -I docs/lovable/fetch_assets.py --check`; copy `docs/lovable/app` to `$TMPDIR/lovable-work` (fresh); `python3 -I docs/lovable/patch.py "$WORK"`; `npm install --no-audit --no-fund` and `NITRO_PRESET=node-server npm run build` in `$WORK`; `python3 -I docs/lovable/prerender.py "$WORK"` (starts `node .output/server/index.mjs` on a free port, waits for it, fetches each route in `ROUTES`, writes HTML to `$WORK/out/`, stops the server); run `check_page` on every output and stop on any problem; then `rm -rf _lovable && cp -R "$WORK/.output/public/_lovable" _lovable` and copy the 14 HTML files over the repo root files. If TanStack's own prerender works with the Lovable config, the builder may use it instead of `prerender.py`, keeping `ROUTES` and `check_page`.
- [ ] **Step 5: Run** `bash docs/lovable/build.sh` → ends with "14 pages OK". `git status` shows only the 14 HTML files and `_lovable/` changed.
- [ ] **Step 6: Commit** ("Build the Lovable pages: home, About, 12 case studies").

### Task 5: Stop the old case scripts overwriting the new pages

**Files:**
- Modify: `docs/taskgpt/build_taskgpt.py`, `docs/levelup/build_levelup.py`, `docs/evaluateus/build_evaluateus.py`, `docs/maestro/build_maestro.py`, `docs/jobdesk/build_jobdesk.py`, `docs/patterndesk/build_patterndesk.py`, `docs/repospay/build_repospay.py`, `docs/build_pages.py`

**Interfaces:**
- Produces: in each script, a module constant `LOVABLE_OWNED = {...}` of output file names it no longer writes; `build_taskgpt.py` still writes `case-taskgpt.html` and the 16 product pages; the other six skip their single page and print `"skipped <file>: built from Lovable (docs/lovable)"`; `build_pages.py` skips `about.html`.

- [ ] **Step 1: Test by running** each script after the change (their sources are in `~/Downloads/*-source/`; where a source folder is absent, the script's own early exit is fine) and confirm `git status` shows no change to the 14 Lovable files and, for TaskGPT, no change to the 16 product pages beyond what an unchanged rebuild produces (expected: none).
- [ ] **Step 2: Commit** ("Old case scripts leave the Lovable pages alone").

### Task 6: Verify against Lovable and today's site

**Files:**
- Create: `docs/lovable/verify.md` (results table: page, widths checked, axe result, Lighthouse before/after)

- [ ] **Step 1: Local preview** with the running server (`serve.py` on port 4173, byte ranges, clean URLs). For each of the 14 pages, compare side by side with the Lovable preview at 1440, 1024, 768 and 390 px in Chrome; then the same in Safari (WebKit). Any visual difference other than the em dash and spacing fixes, the motion control and the TaskGPT links is a bug.
- [ ] **Step 2: Behaviour:** direct load of each page hydrates (leaves move, water toggle works, lightbox opens, chapter list highlights); client-side click Maestro → Next → … through all 12 case pages and back home with no 404; motion toggle pauses and stays paused after reload; reduced-motion emulation stops motion; the 17 TaskGPT links open the right product pages.
- [ ] **Step 3: axe-core** on all 14 pages → no violations (fix in `patch.py` and rebuild if any).
- [ ] **Step 4: Lighthouse** (mobile) for `/`, `/about`, `/case-maestro`, local build vs live dipeshgurav.com: record Performance and SEO. If the new Performance score is more than 10 points lower on any page, stop and report to Dipesh with the cause before going further.
- [ ] **Step 5: Redirects and others:** `curl -sI` the local preview or the Vercel preview for `/case-taskgpt`, `/build-log`, `/career`, all 16 product pages, `/sitemap.xml`, `/robots.txt`, `/llms.txt`, `/dipesh-gurav-cv.pdf` → expected status codes per `vercel.json`.
- [ ] **Step 6: Retired claims grep** (CLAUDE.md section 4) over the 14 output pages → only known, allowed hits.
- [ ] **Step 7: Commit** `verify.md` ("Lovable revamp: verification results").

### Task 7: Rules, memory and handover

**Files:**
- Modify: `CLAUDE.md` (replace the homepage, About, colours and themes, Caveat, character-on-every-section, opening-paragraphs, case type scale and accessibility motion rules with: the 14 Lovable pages, how to rebuild them, Lovable colours and fonts (Dipesh, 18 and 19 Dec 2026), the motion and sound controls; mark each case page section's "never hand-edit" note as now built from Lovable while its source script still owns the facts; keep sections 2 to 4)
- Modify: memory `project_*` note for the Lovable source of truth (new file, plus `MEMORY.md` line)

- [ ] **Step 1: Edit CLAUDE.md**; no em dashes; it stays out of the public site (`.vercelignore`).
- [ ] **Step 2: Commit** ("CLAUDE.md: the site is built from the Lovable project").
- [ ] **Step 3: Give Dipesh the localhost links** (`http://localhost:4173/`, `/about`, `/case-maestro`, `/case-taskgpt-full`) and the `verify.md` summary; ask whether to push and make it live.
