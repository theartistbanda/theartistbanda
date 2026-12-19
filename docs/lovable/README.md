# The Lovable pages

`/`, `/about` and the 12 case studies are built from Dipesh's Lovable project
("Dipesh Gurav Portfolio"). This folder is off the public site (`.vercelignore`: `docs`).

- `app/`: the Lovable download, as downloaded. Never edit it by hand.
- `patch.py`: our changes, reapplied on every build (paths, text fixes, SEO, TaskGPT links, motion pause).
- `build.sh`: builds the pages and copies them into the repo root.

## After changing the design in Lovable

1. In Lovable, Code view, "Download codebase". Unzip it into an empty folder.
2. Replace `docs/lovable/app/` with it (leave out `node_modules`, `.lovable`, `bun.lock`, `bunfig.toml`).
3. `python3 -I docs/lovable/fetch_assets.py --check`. If it lists new paintings, fetch them from the
   Lovable preview (signed in) into `assets/lovable/` with their original file names.
4. `bash docs/lovable/build.sh`. It stops if a patch no longer fits or a check fails.
