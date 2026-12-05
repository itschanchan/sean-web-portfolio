# Quickstart: React Migration Validation

Validation scenarios that prove the migration works end-to-end. Run these after migrating each page.

## Prerequisites

- Repository dependencies installed (`npm install`)
- `@old/` folder present with legacy content
- `@src/` React + Vite project present

## Setup

No setup required beyond the existing project. Migrated components live under `src/components/` and `src/pages/`.

## Validation Scenarios

### SC-001: 100% of user-facing pages from @old/ have a migrated counterpart

1. List every user-facing page file in `@old/pages/`.
2. For each page, confirm a corresponding component exists in `src/pages/`.
3. Confirm each page's `urlPath` is unique (data-model validation).

**Expected**: Every legacy page has a migrated React component; no duplicate `urlPath` values.

### SC-002: Visitors can navigate between all migrated pages without broken links

1. Start the dev server: `npm run dev`
2. Open each migrated page in a browser.
3. Click every navigation link on each page.
4. Confirm each link resolves to an existing page without a 404.

**Expected**: All links between migrated pages work; no broken navigation.

### SC-003: Each migrated page loads and displays correctly on mobile, tablet, and desktop viewports

1. Open each migrated page.
2. Resize the browser to mobile (≈375px), tablet (≈768px), and desktop (≈1280px) widths.
3. Confirm content is readable without horizontal scrolling or overlapping elements.
4. Confirm layout adapts appropriately at each breakpoint.

**Expected**: Pages render correctly on all three device categories; no layout breakage.

### SC-004: No text, image, or media from the legacy content is missing after migration

1. Open each migrated page side by side with its `@old/` source.
2. Confirm all text, images, and media are present.
3. Confirm each `altText` is non-empty for images (WCAG 2.1 AA).

**Expected**: All content migrated; images have accessible alt text.

### SC-005: Legacy JS effects from @old/js/ (except loaders.js) are reimplemented as React components

1. List every JS file in `@old/js/` except `loaders.js`.
2. For each file, confirm a corresponding React component exists in `src/effects/`.
3. Confirm each effect component imports no external libraries (React, CSS, standard browser APIs only).
4. On touch devices, confirm mouse-following effects (BorderGlow, ChromaGrid) degrade to static/default state.

**Expected**: 10 effect components exist under `src/effects/`; none import GSAP, Lenis, Bootstrap, or other external packages; touch degradation works.

### SC-006: Effects preserve legacy behavior

1. Open each page that renders an effect (e.g., Skills page renders ChromaGrid, Resume page renders FolderModal).
2. Confirm the effect behaves as described in its legacy `@old/js/` source (within React/CSS limitations).
3. Confirm no console errors related to missing dependencies or undefined libraries.

**Expected**: Effects function correctly without external dependencies; no runtime errors.

### SC-007: CSS custom properties migrated to Tailwind theme extensions

1. Confirm `tailwind.config.js` contains `theme.extend.colors` with `primaryBg`, `text`, `glassBg`, `glassBorder`, `glassShadow`, `glassHoverBg`.
2. Confirm no CSS custom properties (`--primary-bg-color`, `--text-color`, `--glass-bg`, etc.) remain in migrated component files.
3. Confirm all migrated components use Tailwind utility classes instead of CSS variable references.

**Expected**: All legacy CSS custom properties converted to Tailwind theme extensions; no CSS variables remain in component files.

### SC-008: Google Fonts loaded via Tailwind font-source

1. Confirm `tailwind.config.js` contains `fontSource` configuration for `Funnel Display`, `Montserrat`, `Paytone One`, and `Roboto`.
2. Confirm no `@import url('https://fonts.googleapis.com/...')` declarations remain in migrated component CSS.
3. Confirm fonts render correctly in the browser (Funnel Display headings, Montserrat body text).

**Expected**: All 4 Google Fonts loaded via Tailwind font-source; no external @import declarations in components.

### SC-009: Dark mode uses Tailwind dark: modifier class strategy

1. Confirm `tailwind.config.js` has `darkMode: 'class'`.
2. Confirm no `html[data-theme="dark"]` or `html[data-theme="light"]` attribute selectors remain in migrated components.
3. Confirm theme toggle switches between light/dark modes using Tailwind `dark:` utility classes.
4. Confirm text colors, glass effects, and borders adapt correctly in both themes.

**Expected**: Dark mode managed via Tailwind `dark:` modifier; no `data-theme` attribute selectors in migrated components.

## Additional Checks

- Run lint: `npm run lint` — no errors in migrated files.
- Run build: `npm run build` — production build succeeds.
- KISA review: migrated components and effects use shallow destructuring, max indent 3, no monolithic blocks over 25–30 lines, standard Tailwind classes.

## Expected Outcomes

All nine success criteria (SC-001 through SC-009) pass. Lint and build succeed. Migrated content is accessible, responsive, and visually consistent with the Tailwind design system. Legacy JS effects are reimplemented as React components with no new external dependencies. Legacy CSS custom properties are converted to Tailwind theme extensions; Google Fonts loaded via Tailwind font-source; dark mode uses Tailwind `dark:` modifier class strategy.
