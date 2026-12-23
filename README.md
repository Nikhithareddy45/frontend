# Varenyam Creations — Phase 1 starter (design foundation)

This covers Phase 1 of your blueprint: brand colours, typography, and the
reusable layout shell (announcement bar, navbar, footer, page container,
section heading).

## How to add this to your existing `frontend/` folder

1. **Don't overwrite `src/app/layout.tsx` blindly** — your `create-next-app`
   project already has one. Open `layout.tsx` in this zip, compare it to
   yours, and merge: keep your existing `<html>`/`<body>` setup if you've
   already customised it, just add the font setup and the three component
   imports/usages shown here.
2. Open `src/app/brand-theme.css` and paste its contents into your real
   `src/app/globals.css`, underneath your existing Tailwind import line
   (`@import "tailwindcss";` or the `@tailwind ...` lines — leave those
   untouched). This works whether you're on Tailwind v3 or v4, since the
   components reference the colours as CSS variables
   (`bg-(--color-bg)`, `text-(--color-accent)`, etc.) rather than
   through a `tailwind.config` theme extension. Tell me which Tailwind
   version you're on if you'd rather have proper `bg-brand` / `text-brand`
   utility names instead — that's a five-minute follow-up.
3. Copy `src/components/layout/*.tsx` into your real
   `src/components/layout/` folder.
4. Copy `public/brand/varenyam-logo.jpg` into your real `public/brand/`
   folder (used later on the About page / hero — see note below on why
   it's not in the navbar).
5. Install the one new dependency this uses:
   ```bash
   npm install lucide-react
   ```
6. Run `npm run dev` and check `/` — you should see the announcement bar,
   sticky navbar (with working mobile menu under the hamburger icon), and
   footer, all in your brand colours and fonts.

## Why the navbar uses a text wordmark, not your logo file

Your logo (the crimson square with the crest + "VARENYAM CREATIONS") is a
great profile badge and hero/About-page asset, but at navbar height
(~40px) the wordmark under the crest becomes illegible. I used a
Playfair Display text lockup instead for the nav, and kept your actual
logo file in `public/brand/` for use on the About page, a loading splash,
or your Instagram link preview. If you can get a cropped icon-only mark
(just the crest, no wordmark) from your designer, that'll work well as a
small favicon/navbar icon later.

## What's next (Phase 2 per your blueprint)

Once this is merged in, the natural next step is the homepage sections —
hero carousel, category grid, new arrivals, traditional/everyday
collection banners, brand story, bestsellers, Instagram gallery,
testimonials — built as components inside `src/components/home/` and
assembled on `src/app/page.tsx`, using placeholder data until Phase 4
wires up the real product API.
