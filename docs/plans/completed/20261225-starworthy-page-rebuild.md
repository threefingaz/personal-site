# Starworthy page rebuild

**Status:** Tasks 1–14 are done on branch `starworthy-page-rebuild`, 25 December 2026; not pushed or published. Overview and Context describe the state before the work. What is still open: "Open questions for the owner" at the end.

## Overview
- Rebuild the three Starworthy pages (`/starworthy/`, `/starworthy/support/`, `/starworthy/privacy/`) as a standalone product page in the look the owner approved on 24 December 2026: prints on a table, heavy wide SF type, gold star stickers.
- The current pages look like a section of the personal site and were judged generic. The new page sells one idea: star on the camera, get it on the iPhone.
- The pages stay plain static HTML and CSS in `starworthy/`, with no build step. The three URLs, the `#cameras` anchor and the sample download keep working.
- A dark version is in scope (owner's decision, 25 December 2026). It has not been designed: it goes through mocks and the owner's approval before it is built.

## Context (from discovery)
- Site repo: `/Users/alnikitin/Code/threefingaz.github.io`, branch `master`, GitHub Pages, no build, no tests. Conventions in `AGENTS.md`: 4-space indents in HTML and CSS; do not delete "dead" code in root files.
- `starworthy/` is **untracked in git**: the old pages exist only in the working copy. Back up before rewriting.
- Current files: `index.html`, `style.css`, `card.css`, `card.js`, `site-header.js` (loaded by all three pages), `support/index.html`, `privacy/index.html`, `img/` (`already.webp`, `grid.webp`, `icon.png`, `share.jpg`, `card/`), `sample/starworthy-sample.zip`.
- No Starworthy page has the PostHog snippet; nothing to carry over.
- The current `style.css` already has a dark version (`color-scheme: light dark`, `light-dark()` colours): today's pages are dark for dark-mode visitors.
- `index.html` carries two `LAUNCH` comments (Smart App Banner in the head, App Store badge in the hero). The app repo's `release-checklist.md` ("On Release Day") tells the owner to look for them.
- The app repo's `docs/app-store/screenshots/source/render.sh` names `starworthy/card.js` (at `?card=0.5,-0.35`) as the source of its `card.png`.
- `.gitignore` has `*.zip`: `starworthy/sample/starworthy-sample.zip` is ignored and will not be published by a normal commit.
- Each page has its own `<title>`, description, `rel="canonical"` and icon link; the home page also has share tags. The self-check link is `mailto:mail@alnikitin.com?subject=Starworthy%3A%20my%20camera`; support has `…?subject=Starworthy%20support`.
- Approved mock: `g7.html` in the session scratchpad (`/private/tmp/claude-501/s/426795161000/scratchpad/mocks/`), built by a chain of Python scripts that read the live `starworthy/index.html` (so they stop being reliable once the page is rewritten); the finished `g7.html` is the only source for copy and layout; images in `mocks/img/` (`u/01–12.jpg` owner's photos, `grid-flat.webp`, `card.webp`). The scratchpad can be cleared by a reboot; Task 1 saved everything to `/Users/alnikitin/Code/photo-import/starworthy-mock/` (`g7.html`, and the dark `g7-dark.html` from Task 10).
- Camera data and caveats: `Photo Import/docs/app-store/camera-compatibility.md` in the app repo, and the groups in the current `starworthy/index.html`.
- The app links to the privacy page (`ContentView.privacyPolicyURL`) and `listing.md` points at the sample zip: neither URL may change.
- Design notes and the round-by-round history: shared note `starworthy-page-stage1.md`.

## Development Approach
- **testing approach**: Regular (build, then check). The site has no test framework and none is added.
- Checks are a throwaway script kept outside the site repo (owner's decision). It serves `starworthy/` from a local static server and, for each of the three pages at 375, 800 and 1440 px in light and dark appearance, reports: console errors, horizontal overflow (`scrollWidth > clientWidth`), broken internal links, placeholder links (`href="#"`) and missing images, and saves a screenshot.
- Expected in-between states: dark is not checked until Task 10 (pages declare `color-scheme: light` until then); support and privacy are expected to look broken between Task 4 and Tasks 8–9, because Task 4 rewrites the stylesheet they share.
- Every task ends by running the script and looking at the screenshots it produced. A state that was not looked at is not reported as checked.
- Complete each task before the next; small, focused changes; update this plan when scope changes.
- **No commit, push or publish** at any point unless the owner asks. This overrides the usual "commit the plan" step. Superseded on 25 December 2026: the owner allowed local commits on `starworthy-page-rebuild`; still no push, merge or publish.
- Nothing outside `starworthy/` and `docs/plans/` is touched. `resources/img/advice-photo@3x.photo-edit` is the owner's file.

## Testing Strategy
- **check script**: required at the end of every task (see above). It replaces unit tests for this static site.
- **camera finder**: the script also loads these and asserts the answer line and highlighted matches: `?q=a7c` (tested), `?q=x100v` (most likely works), `?q=a9` (most likely works, **with** its firmware note), `?q=x100` (the exact match first: X100, the 2011 original, doesn't work; then X100V and X100VI as further matches), `?q=zzzz` (not found).
- **by eye**: screenshots of each page at each width and appearance are read after every task that changes layout.
- **other browsers** (Task 12): Safari on Mac, Safari in the iPhone simulator, and a fallback-font render standing in for Windows and Android.
- No e2e framework exists in the project; none is added.

## Progress Tracking
- mark completed items with `[x]` immediately when done
- add newly discovered tasks with ➕ prefix
- document issues/blockers with ⚠️ prefix
- keep the plan in sync with the work

## Solution Overview
- Hand-written static pages: one shared `style.css`, one small inline script on the home page for the camera finder. No framework, no web fonts, no dependencies.
- Type: system fonts only. Wide cut via `font-family: "SF Pro", system-ui, sans-serif; font-stretch: expanded; font-weight: 800`. Non-Apple devices fall back to their system sans; the layout must hold with that fallback.
- Colours as CSS custom properties on `:root`, so the dark version is a second set of values under `@media (prefers-color-scheme: dark)` plus `<meta name="color-scheme" content="light dark">`.
- The pile of prints and the workflow composition are absolutely positioned inside fixed-aspect boxes on wide screens. On phones the workflow becomes a simple stack and the pile stays a pile, scaled down.
- Home page order: top bar → hero (headline, lead, coming-soon button, camera link) → pile of twelve prints → workflow (three steps) → cameras sheet (`#cameras`, with finder) → what to know → closing with button → footer (Support, Privacy policy, "made by Aleksei Nikitin" → `/`, not-affiliated and trademark line).
- Support and privacy: same top bar, type and footer; a single readable text column; no pile.

## Technical Details
- **Copy**: taken from the finished mock `g7.html`. Where the mock's wording is stronger than the evidence, the caveat wins over the mock. Terms: star/starred ("Rating" only as the camera menu name); "memory card" once, then "card", never "SD card"; "import" for the app's action; "Photos" for Apple's app.
- **Compatibility claims keep their caveats**: only Sony A7C tested (887 JPEGs); HEIF verified only on Sony FX30 sample files; every other model is "most likely", "unclear" or "doesn't work" as in `camera-compatibility.md`.
- **Wording to correct** (owner approves the sentence): the mock says of "Most likely works" that "manuals and reports say the star is saved inside the photo file". `camera-compatibility.md` says manuals almost never state that and the verdict is an inference. Proposed: "These cameras let you star photos, and the evidence points to the star being saved inside the photo file. Not tested with Starworthy yet."
- **Finder answers keep the model's note** (firmware requirement, "the 2011 original"). The mock's finder dropped it.
- **Camera markup**: `div.row[data-v]` verdict → `div.brand` → `h4` brand → `ul > li[data-m]` model with optional `small` note and `data-also` for models a range covers; verdict groups Tested / Most likely works / Unclear / Doesn't work. Finder toggles `.searching` on `#cameras` and `.hit` on matches, prints up to three answer lines plus "And N more", and reads `?q=`.
- **Photos**: the twelve chosen on 24 December 2026 (keepers: lighthouse close-up, hut row in grass, sunset road, La Poulette hut, ship model; rejects: two lighthouse tries, two hut tries, pink sun, seagull, sea with broken fence). People-free only. Source: the saved mock's `img/u/01–12.jpg` (already 1200 px; keepers are 02, 05, 07, 09, 12), or the owner's originals if provided. Exported at 1200 px wide, JPEG, sRGB profile kept, **all other metadata stripped** (EXIF, GPS, serial numbers), target under 200 KB each (04, 05, 07, 11 and 12 are over and need recompressing). The private sample photos (`DSC*.JPG`, `heif-samples/`) are never used.
- **Stars**: inline SVG sticker, fill `#ffc83d`, white rounded outline, soft shadow. Not holographic.
- **Button**: "Coming soon to the App Store" is a label, not a link, until the app is live.
- **`LAUNCH` markers**: the Smart App Banner comment stays in the head; each of the two coming-soon buttons gets a `LAUNCH` comment. Three places in total.
- **Head tags**: every page keeps its title, description, canonical and icon link; the home page keeps its share tags.
- **Contact**: the email address leaves the footer (as in the approved mock) and stays on the support page and in the self-check link. Deliberate.
- **Accessibility floor**: text contrast at least 4.5:1 in light as well as dark (the mock's grey "Doesn't work" list is 3.4:1 and the search placeholder 2.4:1: both get darker, shown to the owner), and a visible keyboard focus ring on the search field and links.
- **Breakpoints**: phone layout up to 760 px (as in the mock); up to 900 px the "Tap Import" caption is wider and higher; up to 1000 px the camera list has three columns; up to 1352 px the sheet has narrower side padding. Checked at 375, 768, 800 and 1440 px.
- **Share image** `img/share.jpg` and `icon.png` stay as they are unless the owner asks for new ones.

## What Goes Where
- **Implementation Steps**: everything done in the site's working copy and the scratch check script.
- **Post-Completion**: the owner's review on a real iPhone, publishing, and anything in App Store Connect.

## Implementation Steps

### Task 1: Back up the old pages and save the mock

**Files:**
- Create: `/Users/alnikitin/Code/photo-import/starworthy-backup-20261225/` (copy of the current `starworthy/`, outside both git repos)
- Create: `/Users/alnikitin/Code/photo-import/starworthy-mock/` (copy of the scratchpad `mocks/` build scripts, `g7.html` and `img/`)

- [x] copy the current `starworthy/` folder to the backup folder and compare the two with `diff -r`
- [x] note in the backup folder (a short README) that it is the permanent home of `card.js`, `card.css`, `img/card/` and the old pages, which the app repo's screenshot script was made from: do not delete
- [x] copy the mock sources and images out of the scratchpad (everything except `shots/`, 58 MB of old screenshots)
- [x] confirm `g7.html` opens from the saved copy with all images

### Task 2: Check script and baseline

**Files:**
- Create: `<scratchpad>/check/check.mjs` and `README.md` (not in the site repo)

- [x] decide the driver first: this Mac's Python has no websocket or Playwright module and headless Chrome will not lay out narrower than about 500 px, so the default is the app's built-in browser tools (viewport and colour-scheme emulation, console and network reads) driven from a written checklist; a standalone script only if it needs nothing installed
- [x] cover three pages × three widths × light (dark from Task 10)
- [x] report console errors, horizontal overflow, broken internal links, `href="#"` placeholders, missing images; save screenshots
- [x] add the finder cases from Testing Strategy
- [x] run it against the old pages to prove it reports real results (the finder cases are expected to differ)
- Outcome: a standalone script after all. Node on this Mac can drive the installed Chrome over a DevTools pipe, with true 375 px layout and nothing installed, so the default above was not needed. How to run it: `/private/tmp/claude-501/s/352440125265/scratchpad/check/README.md` (temporary: a reboot can clear it).
- Baseline on the old pages: all nine page checks pass; all ten finder runs fail, as expected (no `?q=`, no highlighting).

### Task 3: Images

**Files:**
- Create: `starworthy/img/prints/01.jpg` … `12.jpg`
- Create: `starworthy/img/phone-grid.webp`, `starworthy/img/card.webp`

- [x] export the twelve photos at 1200 px, metadata stripped, under 200 KB each
- [x] verify with a short ImageIO script (`CGImageSourceCopyPropertiesAtIndex`) that no GPS, EXIF, maker-note, serial or owner fields remain; `exiftool` is not installed and `sips -g all` does not list enough to prove it
- [x] copy the phone render and the card image, sized for 2× displays
- [x] look at every exported image once more for people
- [x] run the check script (missing-image check)
- Outcome: 82–198 KB each. The mock's photos had no embedded profile, only an EXIF "sRGB" flag, so the standard sRGB profile was embedded when the EXIF was removed. 04, 05, 07 and 11 were recompressed; the other eight are pixel-identical to the mock.
- No page uses the new images until Task 4, so the missing-image check was also run on a scratch copy of the home page that loads all fourteen.

### Task 4: Shared styles, top bar, hero and pile

**Files:**
- Modify: `starworthy/style.css` (rewritten)
- Modify: `starworthy/index.html` (rewritten)

- [x] write colour, type and spacing variables and the base styles in `style.css`, with `color-scheme: light` until Task 10
- [x] build the top bar, hero text, coming-soon button and camera link
- [x] build the pile: twelve prints, seven muted rejects, five keepers with star stickers, `alt` text on each
- [x] phone layout for the pile (no sideways scrolling, stickers not clipped)
- [x] keep the page `<title>`, description, canonical, icon link and share tags; remove the `site-header.js`, `card.js` and `card.css` references
- [x] keep the Smart App Banner `LAUNCH` comment in the head and put a `LAUNCH` comment on the hero button
- [x] run the check script and read the screenshots at all three widths
- Outcome: matches the mock at 375, 800 and 1440 px (pixel comparison), except that print 08 sits 0.3% further left: in the mock its corner caused 1–2 px of sideways scrolling.
- Expected check failure until Task 6: `#cameras` has no target yet, which fails every page that links to it. Nothing else fails.

### Task 5: Workflow section

**Files:**
- Modify: `starworthy/index.html`
- Modify: `starworthy/style.css`

- [x] build the three-object composition (starred print, card, phone) with its three captions
- [x] phone layout: object beside caption, in reading order
- [x] check the reading order with styles off (print → card → phone)
- [x] run the check script and read the screenshots
- Outcome: matches the mock at 375, 800 and 1440 px (side by side and by pixel comparison). The captions are `h2` headings in an ordered list, so the reading order is print → card → phone; in the mock all three pictures came before the captions.
- Same expected check failure as Task 4 (`#cameras` has no target until Task 6).
- `img/icon.png` and `img/share.jpg`, already used by the home page, are committed with this task.

### Task 6: Cameras sheet and finder

**Files:**
- Modify: `starworthy/index.html`
- Modify: `starworthy/style.css`

- [x] build the white sheet with `id="cameras"`, the intro rail and the search field
- [x] carry over every brand and model with its verdict and note from the current page; cross-check counts against `camera-compatibility.md`
- [x] fix the known rough spot: a brand that breaks across columns keeps its name visible
- [x] ⚠️ get the owner's approval of the corrected "Most likely works" sentence (see Technical Details): approved by the owner on 25 December 2026, used word for word
- [x] write the finder script (answer line including the model's note, exact match first, highlights, `?q=`), working without JavaScript as a plain list
- [x] build the "Not on the list, or unclear?" self-check block; "Tell me the result" keeps its `mailto:` link
- [x] contrast and focus: darken the "Doesn't work" grey and the placeholder to 4.5:1, give the search field a visible focus ring, show the owner the changed greys (before/after image made and handed to the coordinating session to send)
- [x] run the check script including the finder cases; read the screenshots
- Outcome: 146 models (1 tested, 93 most likely, 23 unclear, 29 doesn't work) and 7 notes, identical to the old page and the mock in a scripted comparison; no verdict contradicts `camera-compatibility.md`. All 20 checks pass, the ten finder runs included.
- Greys: "Doesn't work" list and placeholder are now `#63636b`, 5.95:1 on the white sheet (were 3.43:1 and 2.42:1).
- "Unclear" intro is more careful than the mock: "Most of these have…" (sources disagree whether the Nikon D750 and D7200 have a rating at all), and the old page's "Test one photo before you rely on it." is back.
- ⚠️ For the owner: `camera-compatibility.md` names "Fujifilm X-T4 and later" as most likely; X-Pro3 and X100V on the page are older than the X-T4 and the file doesn't name them. Left as on the old page.

### Task 7: What to know, closing and footer

**Files:**
- Modify: `starworthy/index.html`
- Modify: `starworthy/style.css`

- [x] build the six ruled rows (what you need; JPEG and HEIF with its caveat; full originals; nothing imported twice; set a minimum; private)
- [x] build the closing headline with the button, marked `LAUNCH`
- [x] build the footer with real links (no `href="#"`): Support, Privacy policy, "made by Aleksei Nikitin" → `/`, not-affiliated and trademark line
- [x] run the check script (links) and read the screenshots
- Outcome: same layout as the mock at 375, 800 and 1440 px (positions measured and compared side by side); the only shift is one extra text line at 800 px from a changed sentence. All 20 checks pass, finder included.
- Two sentences are more careful than the mock: RAW + JPEG "looks at the JPEG" (was "imports the JPEG"; as on the old page), and "only starred photos you haven’t imported yet are offered" (was "only newly starred photos are offered"; photos left out earlier are offered again).

### Task 8: Support page

**Files:**
- Modify: `starworthy/support/index.html` (rewritten)
- Modify: `starworthy/style.css`

- [x] rebuild in the new look: top bar, one text column, footer; keep title, description, canonical and icon link
- [x] carry over the current support content; apply the agreed terms
- [x] move "Why do some previews look soft?" here
- [x] keep the contact route the current page offers, unchanged
- [x] run the check script and read the screenshots
- Outcome: same top bar, type and footer as the home page; one text column styled by a `.text` class the privacy page can reuse. All 20 checks pass; the home page looks the same as before (pixel comparison).
- Wording changed for the agreed terms and two facts: "No Photos Found" is now named next to "No New Photos" (the app shows it for a card with only RAW or video), and after a reinstall "starred photos you already imported are offered again" (was "the same card will be offered again").

### Task 9: Privacy page

**Files:**
- Modify: `starworthy/privacy/index.html` (rewritten)
- Modify: `starworthy/style.css` (one rule for the date line)

- [x] rebuild in the new look with the same page shell as support; keep title, description, canonical and icon link
- [x] carry the policy text over **unchanged in meaning**; only wording fixes for the agreed terms, each listed for the owner
- [x] keep the URL and any dates the policy states
- [x] run the check script and read the screenshots
- Outcome: a scripted text comparison with the old page (title, description, canonical, icon, every heading, paragraph and link) finds one difference, made for the agreed terms: "to find their star rating" is now "to find their stars". The date stays December 22, 2026. All 20 checks pass.

### Task 10: Dark version

**Files:**
- Create: dark mock in the saved mock folder
- Modify: `starworthy/style.css`
- Modify: the three HTML files (`color-scheme` meta)

- [x] make a dark mock by editing a copy of the saved `g7.html` (not by rerunning the build scripts): table, prints, sheet, button, stickers; send screenshots to the owner
- [x] ⚠️ stop for the owner's approval of the dark look; revise until approved: approved by the owner on 25 December 2026
- [x] add the approved colours under `prefers-color-scheme: dark` and switch to `color-scheme: light dark`
- [x] check contrast of body text, muted text, links and the camera lists in dark (4.5:1 for text)
- [x] run the check script in dark at all widths on all three pages; read the screenshots
- Mock: `/Users/alnikitin/Code/photo-import/starworthy-mock/g7-dark.html`; its second `<style>` block holds every proposed dark value. Approved as shown.
- Outcome: the approved values are used unchanged, as variables. All 39 checks pass in light and dark, finder included. Light is unchanged by pixel comparison (home at 800 px shows only rendering noise, 2 of 255). Dark home matches the mock, apart from the finder position and page shift that were already there in light.
- Dark contrast: lowest text 5.34:1 (notes, "Doesn't work" list and placeholder on the sheet), finder answer 12:1, focus ring at least 12:1. Models that don't match a search fade to 28% as in light; that is intended and below 4.5:1.

### Task 11: Remove what is no longer used

**Files:**
- Delete: `starworthy/site-header.js`, `starworthy/card.js`, `starworthy/card.css`, unused files in `starworthy/img/`

- [x] grep the site repo **and the app repo** for each file before deleting it; keep anything a page still references
- [x] confirm the Task 1 backup still holds `card.js`, `card.css` and `img/card/` before deleting them here
- [x] keep `starworthy/sample/` and `img/share.jpg`, `img/icon.png`
- [x] run the check script (missing files show up as errors)
- Outcome: ten files deleted (`site-header.js`, `card.js`, `card.css`, `img/already.webp`, `img/grid.webp` and the five in `img/card/`), each byte-identical to its copy in the backup folder. No page used them. All 39 checks pass in light and dark, finder included.
- The app repo names one of them, only in a comment: `docs/app-store/screenshots/source/render.sh` line 3 (`starworthy/card.js`). For Task 14.

### Task 12: Other browsers and fallback fonts

- [x] Safari on Mac: all three pages, light and dark (done in the WebKit engine, not the Safari app: an offscreen WKWebView on this Mac at 320, 375, 800 and 1440 px; the Safari app itself was not opened)
- [x] Safari in the iPhone simulator: all three pages, light and dark; confirm the wide headline renders
- [x] this Mac has the SF Pro font files installed, which ordinary Macs do not: also render with only `system-ui` in the font stack to see what other Mac visitors get
- [x] fallback render with Apple font names removed: headline wraps sanely, no overflow at 375 px
- [x] fix what these turn up; rerun the check script
- Outcome: the wide cut works for ordinary visitors. `system-ui` with `font-stretch: expanded` renders wide in Chrome, WebKit and Safari on the iPhone simulator (iOS 27.2, iPhone 18 Pro Max), so the font stack is unchanged. No browser here knows the name "SF Pro Expanded"; it does nothing. On this Mac, Chrome uses the installed "SF Pro", about 4% wider than what ordinary Macs get.
- Without Apple fonts (Verdana as a wide worst case; not real Windows or Android): the headline wraps as on the iPhone and nothing overflows from 320 px up.
- Two fixes in `style.css`. The "Tap Import" caption ran under the memory card at 761–779 px (small tablets), and up to at least 834 px with Verdana: up to 900 px it is now wider and higher, a small visible change to the approved layout at those widths. The top bar, hero and footer links were 22–25 px high and now have a 44 px tap area with no visible change.
- All checks pass at 320, 375, 768, 800 and 1440 px in light and dark, finder included; also in both fallback copies.
- Left as approved: at 375 px the coming-soon button takes two lines in Apple's fonts.

### Task 13: Verify acceptance criteria
- [x] all three pages: no console errors and no horizontal overflow at 375, 800 and 1440 px, light and dark
- [x] `/starworthy/#cameras` lands on the cameras sheet; the three URLs and the sample zip respond from the local server
- [x] every link between the pages works from the local server (every link clicked; the mail links were read, not opened)
- [x] compatibility caveats present and unchanged in meaning; finder answers carry the notes (all seven notes checked)
- [x] three `LAUNCH` markers present (banner comment, two buttons); no `href="#"` anywhere
- [x] no private sample photos, no people in any image, no metadata in the exported photos: true for the page images, with one doubt. The first thumbnail in `phone-grid.webp` has a small dark shape by a pole at the kerb that may be a pedestrian; it can’t be recognised, and the image was not changed. The sample zip is different: see the ⚠️ below
- [x] final screenshots of each page sent to the owner (saved, and paths handed to the coordinating session to send)
- [x] `git status` shows changes only under `starworthy/` and `docs/plans/`; nothing committed (superseded: the owner allowed local commits on this branch. The commits touch only `starworthy/` and `docs/plans/`; nothing was pushed: the branch has no upstream and is not on the remote. The owner’s untracked `resources/img/advice-photo@3x.photo-edit` also shows in `git status` and was not touched)
- [x] report to the owner that the sample zip is git-ignored (see Post-Completion) (in the task report, for the coordinating session to pass on)
- ⚠️ For the owner, before the sample zip is published: `IMG_0005.JPG` in `starworthy/sample/starworthy-sample.zip` shows a person from behind on a terrace, in a red shirt with a name and the number 32. The page images don’t show this person. The zip was not changed: the App Review notes depend on it.
- Private photos: the two `DSC*.JPG` files were compared by eye and are in no page image or in the zip. The HEIF samples could not be opened for viewing here without making a copy, so they were compared by image similarity only: no match.

### Task 14: [Final] Update documentation
- [x] append the outcome to the shared note `starworthy-page-stage1.md`: what was checked and what was not (appended; the earlier rounds are unchanged)
- [x] report to the owner what goes stale in the app repo, without editing it: `release-checklist.md` ("both places are marked `LAUNCH`" becomes three, and its quoted button text changes), the `render.sh` comment (new path of `card.js` in the backup folder), and any mention in `CLAUDE.md` or `listing.md` (in the task report, for the coordinating session to pass on; the app repo was only read)
- [x] move this plan to `docs/plans/completed/` (the harness moves it)
- Stale in the app repo: `docs/app-store/release-checklist.md` lines 40 and 42 (three `LAUNCH` places; the label is now "Coming soon to the App Store" and appears twice) and line 21 (a normal commit leaves the git-ignored sample zip out); `docs/app-store/screenshots/source/render.sh` line 3 (`card.js` is now only in the backup folder). `docs/app-store/listing.md` line 31 ("only the new stars are offered") is less exact than the page: starred photos left out earlier are offered again. `CLAUDE.md`, one folder above the app repo, still fits.
- Sample zip metadata, read from a temporary copy: none of the 12 photos has GPS, camera or lens names, serial numbers, owner or artist names, or maker notes. Each keeps its capture date and time, the star rating and a small embedded preview. The person in `IMG_0005.JPG` (Task 13) is still open.

## Post-Completion

**Manual verification**
- The owner opens the local address on a real iPhone over Wi-Fi and reads all three pages in light and dark.
- A native German or Russian check is not needed: the pages are English only.

**External actions, owner only**
- Merge, push and publish the site (the pages are already committed on the branch; the sample zip is not). First decide whether `IMG_0005.JPG` in the zip may be public (open questions below). The sample download is git-ignored (`*.zip`): it needs `git add -f starworthy/sample/starworthy-sample.zip`, then a check that the live link downloads. App Review notes in `listing.md` depend on that link.
- Replace the coming-soon label with the App Store link once the app is live.
- Anything in App Store Connect (support URL, privacy URL, marketing URL).
- The owner's photos become public at 1200 px when the site is published.

**Open questions for the owner**
- Sample zip: `IMG_0005.JPG` shows a person from behind, with a name and the number 32 on the shirt. **Decided 25 December 2026: it may be public, the zip stays as it is.** The App Review notes depend on this zip (Tasks 13 and 14).
- `phone-grid.webp`: the first thumbnail has a small dark shape that may be a pedestrian, not recognisable (Task 13).
- X-Pro3 and X100V are listed as most likely, but are older than the "X-T4 and later" that `camera-compatibility.md` names (Task 6).
- `img/share.jpg` still has the old blue look.
- "Set a minimum": photos rated 2–5 stars on a camera have not been tested with the app.
- The check script lives in a temporary folder. Keep a copy, for example next to the saved mock?

## Code review fixes (25 December 2026)
- Finder: a typed brand now limits the answer to that brand; "Alpha 7", "ILCE-7M3", "A7 3", "R6 mk2" and similar spellings find their model; Canon 10D–50D and 300D–550D give the "and earlier" entries (`data-also` in the list); "RX100 II" no longer answers with the RX100 III. No model, verdict or note changed.
- Styles: `--button` and unused font names removed; Chrome and WebKit renders are unchanged.
- The check script now also covers the camera lists against the old page, the approved sentences, contrast, focus rings, no JavaScript, links, head tags and image files.
