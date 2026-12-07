# Shark Chase (retired site)

**Shark Chase moved to [swim-dad/shark-chase](https://github.com/swim-dad/shark-chase), live at
https://swim-dad.github.io/shark-chase/.** All app work happens there. This repo only publishes one page at
https://csjudy.github.io/shark-chase/ that says the app has moved (REL-21), so old links, bookmarks and installed Home
Screen apps find the new site. The old app's code is in this repo's git history (last app commit: `fd390b0`, #35/#36).

The page has the shark art, "Keep chasing the shark at the new site.", a link to the new site and nothing else, except:
when the phone still holds a swimmer from the old app (`sharkchase.v1` in localStorage, not the sample), a
**Save my races** box saves the old app's format-2 backup file, which the new site restores from setup
("Restore from a backup file"). Each site keeps its own data (different web address), so this is how families carry
their races over. The page reads the old data and never changes it. Opened as an installed app (`navigator.standalone` or
`display-mode: standalone`), it also says to install the new site and delete the old icon (REL-22).

## Commands

```bash
python3 build.py                      # app/ -> dist/: index.html (shark inlined), 404.html (same page), sw.js, manifest, icons
python3 tests/run_all.py              # ledger check + the moved page test (Playwright + Chromium)
python3 -m http.server -d dist 8000   # preview at http://localhost:8000
```

Tests write screenshots to `tests/out/`; look at them after visual changes. If the installed Playwright can't find its
browser, point the test at one: `PW_CHROMIUM=/path/to/chrome python3 tests/run_all.py`.

Deploying: `.github/workflows/pages.yml` builds, tests and publishes `dist/` on every push to `main`; PRs run the build,
tests and the changelog check (`tools/changelog.py`, an entry per PR in `CHANGELOG.md`) without deploying.

## Files

```
app/moved.html         the page (placeholders __SHARK__, __LASTVER__ filled by build.py)
app/shark.svg          the full-body shark art
app/sw_src.js          service worker: replaces the old app's, deletes its saved copies, serves the page for every address;
                       APPVER = this PR's number, so an old app left open shows "New version ready" and reloads into the page
app/manifest.webmanifest, app/LICENSE, app/site_README.md   copied into dist/
icons/                 app icons (favicon, Home Screen)
tests/moved.py         the page: link, save box (only with a swimmer), installed-app wording, the saved file, old addresses, layout at 390 and 1280
tests/ledger.py        DECISIONS.md check
DECISIONS.md           the old app's decision ledger, frozen here; REL-21 is the retirement. It carries on in swim-dad.
CHANGELOG.md           one entry per PR
```

## How we work

- Branch and PR for every change; don't merge until CJ says "merge it" (merging deploys).
- Run `python3 tests/run_all.py` before opening a PR; a test passes when its last line is `[]`.
- This repo is public: never commit real swimmer data. Tests use the made-up swimmer Sam.
- Every PR adds a `CHANGELOG.md` entry on top (format at the top of that file).
- Don't add features here: they go to swim-dad/shark-chase.
