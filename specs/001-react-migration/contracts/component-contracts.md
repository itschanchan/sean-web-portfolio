# UI Contracts: React Components

This document defines the public contracts (props) for migrated React components. These are the interfaces pages and other components depend on.

## Page Component Contract

Each migrated page exports a default React component with no required props.

```
Page() => ReactNode
```

- No required props.
- Optional `className` string for layout overrides.
- Renders the full page body including heading, content, and navigation.
- Must be mobile-first responsive and WCAG 2.1 AA compliant.

## Component Contract

Each migrated reusable component accepts a props object.

```
Component(props: ComponentProps) => ReactNode
```

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| className | string | No | Tailwind utility classes for layout overrides |
| children | ReactNode | No | Content rendered inside the component |

Components must:
- Use shallow destructuring only for props.
- Avoid deep nesting (max indent level 3).
- Stay under 25–30 lines of active logic per block.
- Use standard Tailwind utility classes (no arbitrary values).

## Asset Contract

Assets are referenced by file path, not imported as components.

```
<img src="{asset.filePath}" alt="{asset.altText}" />
```

- `filePath` resolves under `public/` or `src/assets/`.
- `altText` is required for images (WCAG 2.1 AA).

## Data Contract

Structured content is consumed from `src/lib/catalog.json`.

- Shape matches the legacy `@old/data/` structure.
- Imported as a static module; no runtime fetch required.
- Pages render content derived from this data.

## Navigation Contract

Migrated pages register into the app navigation via `App.jsx`.

- Each page exposes a `urlPath` for routing.
- Navigation links use `urlPath` values; no hardcoded routes.
- Broken links are not acceptable (SC-002).

## Effect Component Contract

Each migrated legacy JS effect from `@old/js/` is reimplemented as a React component under `src/effects/`.

```
Effect(props: EffectProps) => ReactNode
```

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| className | string | No | Tailwind utility classes for layout overrides |
| children | ReactNode | No | Content rendered inside the effect |

Effects must:
- Use shallow destructuring only for props.
- Avoid deep nesting (max indent level 3).
- Stay under 25–30 lines of active logic per block.
- Use standard Tailwind utility classes (no arbitrary values).
- Degrade to static/default state on touch devices (no cursor tracking).
- Import no external libraries (React, CSS, and standard browser APIs only).

| Effect Component | Legacy Source | Rendered By |
|------------------|--------------|-------------|
| `BorderGlow.jsx` | `borderGlow.js` | Cards/elements needing mouse-following glow |
| `ChromaGrid.jsx` | `chromaGrid.js` | Skills section (consumes `catalog.json` skills data) |
| `FolderModal.jsx` | `folder.js` | Resume/CV preview folders |
| `GrainientBackground.jsx` | `grainient.js` | Page background (WebGL canvas) |
| `RevealDividers.jsx` | `revealDividers.js` | Scroll-reveal dividers between sections |
| `ScrollFauxHorizontal.jsx` | `scrollFauxHorizontal.js` | Horizontal scroll track in banner |
| `ScrollScaling.jsx` | `scrollScaling.js` | Scale-on-scroll elements |
| `ScrollSoap.jsx` | `scrollSoap.js` | Smooth scrolling behavior (app-level) |
| `ScrollVelocity.jsx` | `scrollVelocity.js` | Velocity-based marquee text |
| `SplitText.jsx` | `splitText.js` | Character-by-character text reveal |

## CSS Theme Contract

Legacy CSS custom properties from `@old/assets/css/` are converted to Tailwind theme extensions in `tailwind.config.js`.

| Tailwind Config Key | Legacy CSS Variable | Description |
|---------------------|--------------------|-------------|
| `colors.primaryBg` | `--primary-bg-color` | Primary background color (`#fdfcf8`) |
| `colors.text` | `--text-color` | Text color (light: `#333333`, dark: `#f0f0f0`) |
| `colors.glassBg` | `--glass-bg` | Glass effect background |
| `colors.glassBorder` | `--glass-border` | Glass effect border |
| `colors.glassShadow` | `--glass-shadow` | Glass effect shadow |
| `colors.glassHoverBg` | `--glass-hover-bg` | Glass effect hover background |
| `boxShadow.glass` | Glass shadow | Glass effect box shadow |

**Font Source**:
- `Funnel Display` — imported via `font-source` in `tailwind.config.js`
- `Montserrat` — imported via `font-source` in `tailwind.config.js`
- `Paytone One` — imported via `font-source` in `tailwind.config.js`
- `Roboto` — imported via `font-source` in `tailwind.config.js`

**Dark Mode**:
- Strategy: `class` (Tailwind `darkMode: 'class'`)
- Selector: `dark:` utility modifier replaces `html[data-theme="dark"]` attribute selectors

**Design decisions**:
- All CSS custom properties become Tailwind theme extensions (no CSS custom properties remain in migrated components)
- Google Fonts `@import` declarations replaced by Tailwind `font-source` configuration
- `data-theme` attribute selectors replaced by Tailwind `dark:` modifier class strategy
- All migrated components use standard Tailwind utility classes (no arbitrary values)
