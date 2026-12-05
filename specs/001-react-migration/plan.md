# Implementation Plan: React Migration

**Branch**: `001-react-migration` | **Date**: 2026-11-25 | **Spec**: `specs/001-react-migration/spec.md`

**Input**: Feature specification from `specs/001-react-migration/spec.md`

## Summary

Migrate user-facing portfolio content (pages, components, assets, data) from the legacy `@old/` folder into the React-based `@src/` structure as React components styled with Tailwind CSS. Build configuration and dependency files are excluded because `@src/` already uses its own Vite setup. Migrated content follows the portfolio's Tailwind design system, is mobile-first responsive, meets WCAG 2.1 AA accessibility, and complies with the KISA code style. Additionally, legacy JavaScript effects from `@old/js/` (all files except `loaders.js`) are reimplemented as React components using only React state, CSS, and standard browser APIs, with no new external dependencies. Legacy CSS files from `@old/assets/css/` are converted to Tailwind utility classes with theme extensions in `tailwind.config.js`.

## Technical Context

**Language/Version**: JavaScript (React) + Vite

**Primary Dependencies**: React, Tailwind CSS, Vite, PostCSS, Autoprefixer

**Storage**: N/A (static files; no database)

**Testing**: Vitest

**Target Platform**: Web browser (mobile, tablet, desktop)

**Project Type**: web-application (frontend only)

**Performance Goals**: Standard page load times; migrated pages render without layout shift

**Constraints**: React-only front end, Tailwind CSS sole styling, mobile-first responsive design, KISA code style, WCAG 2.1 AA accessibility, no new `.js` files outside migration effort, no new external dependencies (JS effects reimplemented with React state + CSS + standard browser APIs only), all CSS custom properties converted to Tailwind theme extensions, Google Fonts loaded via Tailwind font-source, dark mode via Tailwind `dark:` modifier class strategy

**Scale/Scope**: Modest portfolio site; all user-facing pages from `@old/` migrated to `@src/`; 10 legacy JS effects from `@old/js/` (excluding `loaders.js`) reimplemented as React components; 12 legacy CSS files from `@old/assets/css/` converted to Tailwind utility classes

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

All gates pass. The migration complies with the constitution at `.specify/memory/constitution.md` (v1.0.0):

- **Principle I — React-Only Front-End Stack**: Migrated content is written as React components; no other UI frameworks introduced. Tailwind CSS is the sole styling solution; no CSS-in-JS or additional CSS frameworks. PASS
- **Principle II — Mobile-First Responsive Design**: Migrated pages use Tailwind responsive prefixes (sm:, md:, lg:, xl:) and remain usable across device sizes. PASS
- **Principle III — Progressive Migration from @old/**: Legacy `.js` files are converted to React components; no new `.js` files added outside migration; `@old/` retained as reference until complete. JS effects from `@old/js/` reimplemented as React components under `src/effects/`. CSS files from `@old/assets/css/` converted to Tailwind utility classes. PASS
- **Principle IV — Keep It Simple (KISA) Code Style**: Maximum indent level 3; no clever one-liners; no monolithic blocks over 25–30 lines; shallow destructuring only. JS effects reimplemented without external animation libraries (GSAP/Lenis) to keep dependencies minimal. CSS converted to standard Tailwind utility classes. PASS
- **Principle V — Declarative, Testable Components**: Components are declarative, predictable, and independently testable. PASS
- **Technology Stack & Constraints**: React + Vite + Tailwind CSS; no backend; no additional UI libraries. PASS
- **Development Workflow & Migration**: New work as React components using Tailwind; compliance verified before merge. PASS

No violations; no Complexity Tracking needed.

## Project Structure

### Documentation (this feature)

```text
specs/001-react-migration/
├── plan.md             # This file (/speckit.plan command output)
├── research.md         # Phase 0 output (/speckit.plan command)
├── data-model.md       # Phase 1 output (/speckit.plan command)
├── quickstart.md       # Phase 1 output (/speckit.plan command)
├── contracts/          # Phase 1 output (/speckit.plan command)
└── tasks.md            # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

```text
src/
├── components/         # migrated React components (Tailwind styled)
├── effects/            # reimplemented legacy JS effects as React components
│   ├── BorderGlow.jsx
│   ├── ChromaGrid.jsx
│   ├── FolderModal.jsx
│   ├── GrainientBackground.jsx
│   ├── RevealDividers.jsx
│   ├── ScrollFauxHorizontal.jsx
│   ├── ScrollScaling.jsx
│   ├── ScrollSoap.jsx
│   ├── ScrollVelocity.jsx
│   └── SplitText.jsx
├── pages/              # migrated page components
├── assets/             # migrated media assets (images)
├── lib/
│   └── catalog.json    # structured content (project catalog)
├── App.jsx             # existing app shell (updated with migrated pages and effects)
├── main.jsx            # existing entry point
├── index.css           # existing global styles (Tailwind base/components/utilities)
├── App.css             # existing component styles (Tailwind utility classes)
├── tailwind.config.js  # Tailwind config with theme extensions, font-source, darkMode class
└── postcss.config.js   # PostCSS config with @tailwindcss/postcss + autoprefixer

public/                 # existing public directory

tests/                  # test files for migrated components
```

**Structure Decision**: Single frontend project (web application). Source lives in `src/` at repository root. No backend; no separate `frontend/`/`backend/` split because the project is front-end only per the constitution and README. Legacy JS effects live under `src/effects/` as React components. Legacy CSS converted to Tailwind utility classes in `tailwind.config.js` theme extensions and component classes.

## CSS Migration (@old/assets/css/ → Tailwind)

The following legacy CSS files from `@old/assets/css/` are converted to Tailwind utility classes. CSS custom properties become Tailwind theme extensions, Google Fonts move to Tailwind font-source, and dark mode uses Tailwind `dark:` modifier class strategy.

| Legacy File | Tailwind Destination | Content |
|-------------|---------------------|---------|
| `colors.css` | `tailwind.config.js` theme.extend.colors | `--primary-bg-color` → Tailwind color palette |
| `main_style.css` | `tailwind.config.js` theme.extend + `src/index.css` | Theme variables, body styles, divider container |
| `header_style.css` | Page components (Header.jsx) | Main header layout, navigation, mobile menu |
| `footer.css` | Page components (Footer.jsx) | Footer layout, typography |
| `banner_style.css` | Page components (Banner.jsx) | Bento grid, scroller text, grid components |
| `intro_style.css` | Page components (Intro.jsx) | Main title, tagline, introduction card |
| `contact_style.css` | Page components (Contact.jsx) | Contact form, contact cards, icon boxes |
| `my_skills_style.css` | Page components (MySkills.jsx) | Chroma grid container, tool chips |
| `my_works_style.css` | Page components (MyWorks.jsx) | Works carousel, descriptions, visit buttons |
| `my_resume_style.css` | Page components (MyResume.jsx) | Resume/CV layout, folder styling |
| `activity_bar_style.css` | Component (ActivityBar.jsx) | Fixed sidebar navigation, icon styling |
| `effects/glass_effect.css` | Tailwind theme + component classes | Glass morphism backdrop-filter styles |
| `effects/border_glow_effect.css` | Tailwind theme + component classes | Border glow conic-gradient styles |

**Design decisions** (from clarification session, recorded in spec.md):
- CSS custom properties converted to Tailwind theme extensions in `tailwind.config.js`
- Google Fonts loaded via Tailwind `font-source` configuration
- Dark mode uses Tailwind `dark:` modifier with class strategy (`darkMode: 'class'`)

## Complexity Tracking

> Not applicable — no Constitution Check violations.
