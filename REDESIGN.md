# Editorial redesign

The redesign retains Next.js App Router, static case-study generation, original route slugs, metadata, sitemap/robots behavior, repository evidence, resume detection, GitHub snapshot, and deployment settings. No dependencies were added or upgraded by the redesign. Package manifest/lockfile and AGENTS.md already contained local edits when work began.

## Design and implementation

- Removed the old root `app/loading.tsx` boundary after the no-JavaScript test exposed a persistent loading fallback. Static content now renders directly.
- `app/page.tsx`: editorial homepage, research, portraits, education, technical index, GitHub, resume and contact.
- `app/globals.css`: paper/ink/blue tokens, light and dark themes, separate mobile hero, responsive project rows, detail-page styles, reduced-motion rules.
- `components/hero.tsx`: foreground portrait over oversized live-text name, masked entrance, restrained scroll and pointer depth.
- `components/editorial-motion.tsx`: shared easing, parallax, viewport SVG line drawing, arrow transitions, copy-email feedback, desktop canvas ribbon. The canvas caps device pixel ratio, stops after movement, pauses when hidden and removes listeners/frames on cleanup. Touch and reduced-motion devices do not run the ribbon.
- `components/projects.tsx`: Motion FLIP layout filtering, three large features, compact archive, 3D index hover details, and native scroll-driven image clipping where supported; every link and description remains accessible without hover.
- `components/research-chart.tsx`: animated SVG comparison from the existing measured results, with an accessible title and actual values.
- `components/project-art.tsx`: genuine application captures or source-based architecture flows, explicitly labeled. No fabricated screenshots.
- `components/header.tsx`, `app/layout.tsx`: editorial navigation, morphing menu, persistent theme and shared motion overlay. Paper is the default theme.
- `data/profile.ts`: separates database skills from backend skills; other facts stay intact.
- `tests/portfolio.spec.ts`: retains route/filter/accessibility/theme tests, updates intentional name/theme expectations, adds seven viewport widths, portrait requests and optimization, browser errors, real clipboard and no-JavaScript rendering.
- `playwright.config.ts`: optional `PLAYWRIGHT_CHANNEL=chrome` uses already-installed Chrome; the default Chromium and CI behavior are retained.

Native anchor scrolling and browser history remain intact. There is no scroll engine or blocking loader. Case-study entries have a short CSS transition; shared-element navigation is not enabled. System Arial/Helvetica and monospace stacks avoid external font downloads. No Lighthouse score or frame-rate measurement is claimed.

## Content boundaries

The supplied brief requests a distributed RAG evaluation platform, asynchronous workers, job coordination and fault recovery. Existing repository evidence establishes a bounded chunking experiment and a Streamlit analyzer, not those distributed-system capabilities. The RAG research is prioritized first with its accurate title and scope. The paper remains unpublished; the original 8,456-question results and source URLs are unchanged. No resume or research PDF was supplied, so missing download links are not displayed.

## Portraits

The supplied originals were actually located at `images/hero-portrait.png` and `images/professional-portrait.png`. The reference is `data/design-references/hero-reference.png`. All three were inspected before implementation. Original files remain untouched.

The built-in imagegen tool created a transparent cutout at `public/images/hero-portrait.png`. Prompt: remove only the blurred background, preserve the same face, glasses, tilak, hair, suit, shirt, pose and lighting, with no retouching or new person; output actual transparent PNG. The output was visually inspected. PNG metadata confirms 1254 × 1254 pixels and an alpha channel. This is an AI-assisted extraction; the original remains available for comparison or a future manually masked replacement.

The secondary photograph is copied unchanged to `public/images/professional-portrait.png` (1106 × 1422). Both are served from root-relative `/images/...` URLs through `next/image`. The hero uses `preload`; the About portrait and project captures load lazily. Width/height and responsive `sizes` reserve layout space. Next.js negotiates optimized output; the source cutout retains alpha. No filesystem path is shipped as an image source.

To replace a portrait, put the new file at the same public path. Use a transparent PNG for the hero, preserve a square canvas with the head near the top and shoulders reaching the bottom, and update the `width`/`height` in the consuming component if dimensions change. For About, update the corresponding dimensions in `app/page.tsx`. Restart dev or rebuild, then verify the optimized image URL and the desktop/mobile overlap. Do not replace the hero with a JPEG, which cannot retain alpha.

## Running and verification

```bash
npm ci
npm run dev
npm run lint
npm run typecheck
npm run build
npm run test:e2e
```

If the local sandbox blocks Turbopack worker port binding, use the supported alternate build command `npm run build -- --webpack`. Production hosting can retain the existing `npm run build` configuration. Browser tests require the matching Playwright Chromium (`npx playwright install chromium`) or an installed Chrome (`PLAYWRIGHT_CHANNEL=chrome npm run test:e2e`). Build before running tests; stop the dev server to ensure tests exercise production.

Responsive tests save desktop and mobile screenshots under ignored `test-results/`. Tests check 320, 375, 430, 768, 1024, 1440 and 1920 CSS pixels. No commit, push or deployment is performed.


## Validation — 11 December 2026

- `npm run lint`: passed.
- `npm run typecheck`: passed.
- `npm run build -- --webpack`: passed, with all six case studies and the home/404/metadata routes statically generated.
- `PLAYWRIGHT_CHANNEL=chrome npm run test:e2e -- --workers=2`: 14 passed against the production server. Both configured projects ran, covering accessibility in both themes, navigation and filtering, all routes, seven viewport widths, loaded portrait images, optimized-image requests, clipboard, no-JavaScript rendering, reduced motion and browser errors.
- Desktop (1440 px), mobile (375 px), and full-page screenshots were inspected. Below-fold images are scrolled into view and awaited before full-page capture.
- The initial `npm run build` Turbopack attempt failed on sandbox worker-port permissions; the Webpack build passed. The dev server also ran successfully. Initial browser attempts lacked the Playwright browser; installation was declined, so installed Chrome was used. Development navigation timed out during compilation; the production navigation test passed. A reduced-motion hydration mismatch and the no-JavaScript loading boundary found during validation were corrected.
- The live-demo URLs were preserved. The web inspection tool could not access the three Vercel demos, so their current availability and authenticated backend flows are not certified. Lighthouse and memory/60-FPS profiling were not performed.
