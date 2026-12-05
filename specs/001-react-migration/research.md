# Research: React Migration Approach

## Decision: Migrate user-facing content only; exclude build config and root files

**Decision**: Migrate pages, components, assets, and data from `@old/` into `@src/` as React components. Do not migrate `.vite/`, `deps/`, `index.html`, or `README.md`.

**Rationale**: `@src/` already uses its own Vite build setup. Migrating build configuration would conflict with the existing setup and risk breaking the build. Excluding root files keeps the migration focused on portfolio content, matching the clarified scope from the clarification session.

**Alternatives considered**:
- Migrate everything in `@old/` including build config: Rejected — conflicts with `@src/` Vite setup, could break the build.
- Migrate user-facing content plus root files (`index.html`, `README.md`) but exclude build config: Rejected — `index.html` and `README.md` are not portfolio content; `@src/` already has its own entry points.

---

## Decision: Follow the Tailwind design system for migrated pages

**Decision**: Migrated pages use the portfolio's Tailwind design system rather than matching the legacy `@old/` appearance exactly.

**Rationale**: Aligns with Constitution Principle II (mobile-first responsive design) and Principle I (Tailwind CSS sole styling). Gives the portfolio a cohesive look while preserving content integrity.

**Alternatives considered**:
- Match legacy `@old/` appearance exactly: Rejected — may conflict with the new design system and is not mobile-first responsive.
- Hybrid (legacy layout + Tailwind styling): Rejected — adds unnecessary complexity; simpler to adopt the design system directly.

---

## Decision: Migrated pages must meet WCAG 2.1 AA accessibility

**Decision**: Migrated content meets WCAG 2.1 AA accessibility, consistent with newly written portfolio content.

**Rationale**: Aligns with Constitution Principle II (readable, accessible, usable content) and the clarification session decision.

**Alternatives considered**:
- No specific accessibility requirement: Rejected — public-facing content must be accessible.
- Accessible but no formal standard: Rejected — WCAG 2.1 AA provides a measurable, testable target.

---

## Decision: Phased, content-by-content migration with verification

**Decision**: Migrate each piece of content individually, verifying it before moving to the next. `@old/` is retained as reference until migration is complete.

**Rationale**: Reduces risk; allows independent testing of each migrated page (per spec independent test requirement); makes rollback trivial if a page has issues.

**Alternatives considered**:
- Big-bang migration (all content at once): Rejected — harder to test, harder to roll back, higher risk.

---

## Decision: Integrate legacy JS effects (@old/js/) into React components

**Decision**: Reimplement all legacy JS files from `@old/js/` (10 files, excluding `loaders.js`) as React components under `src/effects/`. Excluded files: `loaders.js` (obsolete in React; components render directly). Each effect uses only React state, CSS, and standard browser APIs — no GSAP, Lenis, Bootstrap, or other external dependencies.

**Rationale**: 
- `loaders.js` dynamically fetches and injects HTML snippets, a pattern replaced by direct React component rendering.
- Installing GSAP/Lenis would require maintainer approval per AGENTS.md ("Do not install undeclared packages without maintainer approval").
- Reimplementing with React/CSS aligns with Constitution Principle IV (KISA — no unnecessary dependencies) and Principle I (React-only front end).
- Mouse-following effects (borderGlow, chromaGrid) degrade to static/default state on touch devices (clarification session decision).

**Alternatives considered**:
- Use GSAP + Lenis where legacy code depends on them: Rejected — requires installing undeclared packages (maintainer approval needed); conflicts with KISA principle.
- Integrate all 11 files including loaders.js: Rejected — loaders.js pattern is obsolete in React architecture.
- Integrate only visual-effect files, skip folder.js: Rejected — folder modal is user-facing content that should be preserved.

**Effects to implement**:
| Component | Legacy Source | Effect |
|-----------|--------------|--------|
| `BorderGlow.jsx` | `borderGlow.js` | Mouse-following glow on cards (static on touch) |
| `ChromaGrid.jsx` | `chromaGrid.js` | Interactive skill grid from `catalog.json` |
| `FolderModal.jsx` | `folder.js` | Resume/CV folder open effect with modal |
| `GrainientBackground.jsx` | `grainient.js` | WebGL animated gradient background |
| `RevealDividers.jsx` | `revealDividers.js` | Scroll-reveal dividers (CSS + IntersectionObserver) |
| `ScrollFauxHorizontal.jsx` | `scrollFauxHorizontal.js` | Horizontal scroll track (CSS scroll behavior) |
| `ScrollScaling.jsx` | `scrollScaling.js` | Scale elements on scroll (CSS + IntersectionObserver) |
| `ScrollSoap.jsx` | `scrollSoap.js` | Smooth scrolling (CSS `scroll-behavior`) |
| `ScrollVelocity.jsx` | `scrollVelocity.js` | Velocity-based marquee text |
| `SplitText.jsx` | `splitText.js` | Character-by-character text reveal (CSS keyframes) |

---

## Decision: Migrate legacy CSS (@old/assets/css/) to Tailwind utility classes

**Decision**: Convert all legacy CSS files from `@old/assets/css/` (12 files including 2 effects files) to Tailwind utility classes. CSS custom properties become Tailwind theme extensions in `tailwind.config.js`, Google Fonts imports move to Tailwind `font-source` configuration, and dark mode uses Tailwind `dark:` modifier class strategy.

**Rationale**:
- Constitution Principle I mandates Tailwind CSS as the sole styling solution; no CSS-in-JS or additional CSS frameworks permitted.
- Legacy CSS files reference CSS custom properties (`--text-color`, `--glass-bg`, `--glass-border`, etc.) that need to become Tailwind theme tokens for consistency.
- Google Fonts `@import` declarations in 4 CSS files should be centralized via Tailwind `font-source`.
- `data-theme` attribute selectors should become Tailwind `dark:` modifier class strategy.

**Alternatives considered**:
- Keep CSS custom properties in a global CSS file: Rejected — violates Constitution Principle I (Tailwind sole styling), scatters design tokens.
- Keep `@import` Google Fonts in component CSS: Rejected — fragments font loading, prevents Tailwind font optimization.
- Keep `data-theme` attribute selectors: Rejected — requires custom Tailwind variant configuration, conflicts with idiomatic Tailwind dark mode.

**CSS files to migrate**:
| File | Tailwind Destination |
|------|---------------------|
| `colors.css` | `tailwind.config.js` theme.extend.colors |
| `main_style.css` | `tailwind.config.js` theme + `src/index.css` |
| `header_style.css` | `src/components/Header.jsx` |
| `footer.css` | `src/components/Footer.jsx` |
| `banner_style.css` | `src/components/Banner.jsx` |
| `intro_style.css` | `src/pages/Intro.jsx` |
| `contact_style.css` | `src/pages/Contact.jsx` |
| `my_skills_style.css` | `src/pages/MySkills.jsx` |
| `my_works_style.css` | `src/pages/MyWorks.jsx` |
| `my_resume_style.css` | `src/pages/MyResume.jsx` |
| `activity_bar_style.css` | `src/components/ActivityBar.jsx` |
| `effects/glass_effect.css` | Tailwind theme + component classes |
| `effects/border_glow_effect.css` | Tailwind theme + component classes |
