# stefancoburn.com — Claude instructions

## Publishing an essay

When Stefan delivers an essay to publish, **always ask him for any of these he didn't supply**, then create the file in `src/content/essays/{slug}.md` with this frontmatter:

```yaml
---
title: My Essay
date: 2026-06-09
description: One-line summary.
prominence: high
---
```

- `title` — essay title
- `date` — publish date, YYYY-MM-DD
- `description` — one-line summary shown on the essays index
- `prominence` — `normal`, `medium`, or `high`. Controls how the essay appears on the essays timeline (pi.website-inspired):
  - `high` → dark-bordered box with hard offset shadow (most prominent)
  - `medium` → quiet panel-toned box
  - `normal` → no box, plain on the timeline rail (default if omitted)

If Stefan forgets to specify `prominence`, ask him before publishing — don't silently default.

Three placeholder essays (`placeholder-*.md` in `src/content/essays/`) demo each tier. Delete them once real essays exist.

## Publishing workflow

Stefan publishes through this Claude interface. After creating/editing files, give him exact copy-paste git commands:

```
cd ~/Documents/stefancoburn-site
git add <specific files>
git commit -m "Description"
git push
```

Vercel auto-deploys on push to main. Stefan is a git novice — always give exact commands.

## Performance setup (Aug 2026 speed pass) — keep it fast

- **Book covers live in `src/images/covers/{slug}.jpg`** (not `public/`). They go through Astro's image pipeline via `src/components/Cover.astro`: resized, converted to AVIF (+WebP fallback), content-hashed, lazy-loaded. Just drop a JPEG in and rebuild — no manual optimizing. First Vercel build after adding covers takes a couple of minutes longer (image processing); subsequent builds are cached.
- The profile photo is `src/images/profile.jpg`, imported in `src/pages/index.astro`.
- Essay photos go in `public/images/essays/` as pre-sized AVIF/WebP (see the `<picture>` markup in `src/content/essays/fear.md`). Files under `/images/` are cached for a year by `vercel.json`, so **use a new filename** rather than overwriting an existing one.
- Fonts are self-hosted from `src/fonts/*.woff2` and declared in `src/styles/fonts.css` (Newsreader 400/500/600/400i, Lato 400/700 only). Don't reintroduce `@fontsource` imports or extra weights without a reason — every weight is ~23 KB per page.
- All CSS is inlined into each page (`build.inlineStylesheets: 'always'`), so keep `global.css` lean.
- Internal links are prefetched on hover/touch and prerendered in Chromium (`prefetch` + `experimental.clientPrerender` in `astro.config.mjs`).
- Vercel Speed Insights was removed on purpose; Vercel Analytics stays.

## Content conventions (Aug 2026 polish pass)

- Quotes live in `src/data/quotes.ts` (not inline in the page). The home-page "Quotes kept" stat counts that array automatically.
- Book notes: the note filename normally equals the book's bookshelf `slug`. If it doesn't, add `book: "<bookshelf-slug>"` to the note's frontmatter (see `elder-statesman.md`) so the note page shows the cover/rating and the bookshelf shows the Notes badge.
- Essays and book notes get automatic Older/Newer links (by date) — nothing to do per post.
- Bookshelf filters are shareable: `/bookshelf?genre=History&sort=title-asc&q=feyn`.
- Books without a note render as non-links on the bookshelf (no more `href="#"`).
- iOS icon is `public/apple-touch-icon.png` (generated from an SVG of the brand mark); `favicon.svg` is the browser-tab icon.

## Email newsletter (Buttondown)

- Subscribe box: `src/components/Subscribe.astro`, shown at the end of every essay and book note. Plain HTML POST to Buttondown (works without JS); with JS it submits in the background and confirms inline.
- The Buttondown username lives in `src/data/site.ts` (`BUTTONDOWN_USERNAME`). If Stefan's Buttondown URL isn't buttondown.com/stefancoburn, change that one constant.
- Sending is automatic: `.github/workflows/newsletter.yml` runs on every push to main; for each content file *added* in that push (essays or book notes) it waits for the page to be live, then `scripts/send-newsletter.mjs` creates the email in Buttondown via API (free plan includes API). Editing an existing post never re-sends. Needs the repo secret `BUTTONDOWN_API_KEY`; the optional repo variable `NEWSLETTER_MODE=draft` makes it create drafts for review instead of sending. Preview an email locally: `node scripts/send-newsletter.mjs --dry-run src/content/essays/<slug>.md`.
- Because of this, **publishing an essay = sending an email**. Before pushing a new essay, confirm with Stefan that it's ready to go out (or that NEWSLETTER_MODE is draft).

## Astrophotography page (Nov 2026)

- Page: `src/pages/astrophotography.astro`. Data: `src/data/astrophotos.ts`. Photos: `src/images/astro/{slug}.jpg` (image pipeline, like covers).
- **Adding a photo** (Stefan sends the file; do all of this without being asked):
  1. Identify the object from the filename and the picture.
  2. Watermark the clean original with `scripts/astro-watermark.py` (style and sizing rules are in that file's header). Caption format: catalogue number, middle dot, common name, e.g. `M45 · Pleiades`, `IC 434 · Horsehead Nebula`. Never watermark an already-marked file, and use the unsigned export if Stefan sends both.
  3. Save it as `src/images/astro/{slug}.jpg` (slug = lowercase-hyphenated common name).
  4. Add an entry to `astrophotos` in capture-date order, normally at the END (the page shows them in list order: oldest at the top, newest at the bottom) with every field: `name`, `designation` (catalogue numbers joined by ` · `), `type`, `constellation`, `distance` (light-years, "About ..." when approximate), `about` (one paragraph, 3 to 5 sentences: what it is, something visible in this particular frame, one human or historical detail), `alt` (what the picture looks like, for screen readers), `capture` (`Captured D Month YYYY`; the page appends the telescope).
- The watermark is sized from the on-page display width (portrait 400px, landscape ~622px), so it looks the same for every photo. If the page layout changes those widths, update `DISPLAY_W` in the script and re-run it on every photo.
- Clean originals are NOT kept in the repo (that would defeat the watermark). They live in Stefan's own folders; ask for them if a photo needs re-marking.
- Gear and software named on the page: ZWO Seestar S50 Pro, Stacking Wizard (stacking), Astro Wizard (processing).

## Process Drawing redesign (Dec 2026)

- Every page uses `src/layouts/SheetLayout.astro` + `src/styles/drawing.css` (engineering-drawing look: grid paper, framed sheet, title-block footer). `BaseLayout.astro` and `global.css` are the old design, no longer used by any page; safe to delete once Stefan confirms.
- Fonts: Barlow 400/500/400i, Barlow Condensed 700, IBM Plex Mono 400/500, Caveat 600 (handwritten orange "redline" notes), self-hosted in `src/fonts`, declared in `src/styles/fonts-drawing.css`. The Lato TTFs stay: the OG image generator reads them.
- `SheetLayout` props: `title, description, ogImage, active, sheetTitle, cells` (extra title-block cells), `scheme` (`paper` default, `blueprint` = dark; only Astrophotography uses blueprint so far).
- Essays are numbered as revisions (oldest = REV A) via `src/utils/revisions.ts`.
- Astrophotography: entries in `astrophotos.ts` also take `ra` (hours) and `dec` (degrees) for the Key plan sky-map marker, and an optional `redline` handwritten note. Always fill `ra`/`dec` when adding a photo. The four large photos at the top are fixed (`FEATURED` in `astrophotography.astro`: Andromeda, NGC 891, Pleiades, Horsehead); every other photo, including new ones, goes into the "Other views" carousel, newest first. On-page widths changed, so check `DISPLAY_W` in the watermark script before marking new photos.
- Phone layout matters to Stefan: check every change at 390px wide.
- Open items: paper/blueprint toggle for any page; speed pass; OG share images still in the old look; Now page needs a full content rewrite by Stefan.

## Speed, search and LLM pass (Dec 2026)

- Fonts in `src/fonts` (Barlow, Barlow Condensed, IBM Plex Mono) are subset to Latin + the punctuation the site uses, with hinting stripped (about 8-15 KB each). If a new character shows up in a fallback font, re-subset from the fontsource originals. Caveat is left whole on purpose (its contextual alternates give the handwriting its variety).
- Astrophotos display at AVIF quality 62 (the click-through full-size version stays high quality). The lead photo is `fetchpriority="high"`. Keep `sizes` attributes honest when layouts change: Lighthouse flags oversized images.
- Third-party embeds (the X/Twitter quote in `fear.md`) load only when scrolled near. Do the same for any future embed.
- Accent colour is `#c2410c`, Stefan's choice. A darker `#b83d0b` was tried for contrast (4.5:1) and he reverted it, so Lighthouse flags small orange text for contrast; that is accepted, don't change the hue.
- Search/LLM files, all generated at build: `public/robots.txt`; `/llms.txt` and `/llms-full.txt` (`src/utils/llms.ts`); a Markdown copy of every essay and book note at `/essays/<id>.md` and `/book-notes/<id>.md`; schema.org JSON-LD via `src/utils/schema.ts` (WebSite + ProfilePage on home, BlogPosting on posts). New posts are picked up automatically.
- Baseline after this pass (Lighthouse, phone): performance 98-100 on every page, SEO 100, accessibility 95-100 (the orange accent costs a few points by choice). Re-run Lighthouse after any layout change.
