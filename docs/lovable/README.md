# The Lovable pages

`/`, `/about` and 9 case studies are built from Dipesh's Lovable project
("Dipesh Gurav Portfolio"). This folder is off the public site (`.vercelignore`: `docs`).

- `app/`: the Lovable download, as downloaded. Never edit it by hand.
- `patch.py`: our changes, reapplied on every build: paths, text fixes, TaskGPT product links, motion
  pause, contact anchor, button names, parked pages, self-hosted fonts, literal case titles,
  the site favicon (his portrait, `docs/favicon/`), the footer painting placed as on the homepage (`patches/footer-art.css`), real tables, the water sound
  (15% to 30%, plus a stream: `patches/water-stream.ts`), Motion-off entrances, copy fixes,
  faster reveals (`patches/reveal.css`), the footer layout (`patches/footer-layout.css`) and the
  About footer, copy buttons (`patches/CopyButton.tsx`, `patches/copy.css`), email links in a new tab,
  the story wash (`patches/story.css`), the homepage footer on every page (`patch_site_footer`), the phone
  header with "DG", About and Case Studies (`patches/header.css`), Patrick Hand in place of
  Caveat and Reenie Beanie (`patches/hand.css`), About without the six beliefs or the Aatmnirbhar section and with the longer
  skills in their own full-width row, ten shown and the rest behind a button, and his Notable lines (`patch_about_edits`, `patches/about-facts.css`, `patches/SkillsList.tsx`), "Back to top" to the header and Home in the footer menu (`patch_back_to_top`, `patch_footer_home`), Case Studies before Menu at every width (`patch_footer_order`), the story cards under their paragraphs with the hover popup off and tighter story lines (`patch_story_cards`, `patches/story-cards.css`), the lazy wheel glide on every page (`patches/glide.ts`), the story tweaks (`patches/story-tweaks.css`: no underline on "a call centre", no football
  by "Say hi", the phone popup fades where it is), the phone image viewer (`patches/ZoomImage.tsx`, `patches/lightbox.css`),
  and the type scale (`patches/type.css`: every font size in rem, run last). Write our own CSS in rem, or a
  second build will not recognise it after the type step (a test checks this).
- `prerender.py`: saves each route as HTML and adds today's SEO tags (`seo.json`) and Vercel Analytics.
- `check_output.py`: checks every page before it is copied in.
- `build.sh`: builds the pages and copies them into the repo root.

## After changing the design in Lovable

1. In Lovable, Code view, "Download codebase". Unzip it into an empty folder.
2. Replace `docs/lovable/app/` with it (leave out `node_modules`, `.lovable`, `bun.lock`, `bunfig.toml`).
3. `python3 -I docs/lovable/fetch_assets.py --check`. If it lists new paintings, fetch them from the
   Lovable preview (signed in) into `assets/lovable/` with their original file names.
4. `bash docs/lovable/build.sh`. It stops if a patch no longer fits or a check fails.

## Parked case studies

Job Desk, Pattern Desk and Job App Assistant are parked (Dipesh, 19 Dec 2026): not built, not
linked, out of the sitemap and llms.txt, and their addresses redirect home (302). To bring one back,
remove it from `patches/parked.ts`, `PARKED_SLUGS` in `patch.py`, `PARKED` in `prerender.py`,
`PARKED_HREFS` in `check_output.py`, its redirect in `vercel.json`, then rebuild and add it back to
the sitemap and llms.txt.

## Fonts

The four Lovable fonts and Patrick Hand are self-hosted in `assets/lovable/fonts/` (SIL Open Font
License), with their `@font-face` rules in `patches/fonts.css`. Patrick Hand has two size-matched
faces there ("Patrick Hand Body" for Caveat's place, "Patrick Hand Display" for Reenie Beanie's);
Caveat's files stay but nothing uses them, and Reenie Beanie is used only by the homepage hero line. If Lovable adds a font, fetch it the same way:
Google's css2 stylesheet with a current Chrome user agent, every woff2 it lists.

Checks and speed results: `verify.md`.
