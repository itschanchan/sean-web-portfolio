# Agent Notes

## Project Overview

A static-only online portfolio built with React, Tailwind CSS, and Material UI components. There is no backend, no database, no server-side code, and no runtime API calls. The site is built into plain HTML, CSS, and JS files and hosted on any static host (GitHub Pages, Netlify, Vercel static, Cloudflare Pages).

**UI Frameworks**: Tailwind CSS (sole styling solution for layout and utilities) and Material UI (`@mui/material`, `@mui/icons-material`) for component primitives where used. Both frameworks are documented here and may be used together; Tailwind utility classes handle responsive layout and spacing, while Material UI provides pre-built component primitives.

---

## Commands

- Install dependencies: `npm install`
- Run the dev server: `npm run dev`
- Lint: `npm run lint`
- Build for production: `npm run build`
- Preview the production build locally: `npm run preview`

---

## Constraints

- Do not install undeclared packages without maintainer approval.
- Static only: do not add a backend, server, database, serverless function, or any code that needs a running server.
- Do not commit secrets, `.env` files, dependency caches (`node_modules`), build output (`dist`), or machine-local tool state.
- Do not put API keys or private values in frontend code. Everything in the bundle is public.
- Keep portfolio content (name, bio, projects, skills, experience, social links) in `src/data/portfolio.js`. Components read from this file and must not hardcode content.
- Keep images and other media under `public/assets/`. Use optimized formats (WebP or compressed JPG/PNG, SVG for icons) and always provide descriptive `alt` text.
- Contact options must work without a server: use `mailto:` links and external profile links (GitHub, LinkedIn, etc.).
- Keep `src/main.jsx` as the single entry point and `src/App.jsx` as the root layout that composes the page sections.
- Use semantic HTML (`header`, `nav`, `main`, `section`, `footer`) and one `h1` per page.
- No test framework is configured. Do not add one without maintainer approval.

---

## Suggested Structure

```text
public/
  assets/            # images, resume PDF, favicon
src/
  components/        # reusable UI pieces (Button, SectionTitle, ProjectCard)
  sections/          # page sections (Hero, About, Projects, Skills, Contact)
  data/
    portfolio.js     # all portfolio content
  App.jsx
  main.jsx
  index.css          # Tailwind import, theme tokens, base styles only
```

Do not reorganize this structure unless asked.

---

## Global Syntax Rules

- **Description**: The coding syntax of all programming languages used in the project follows the "Keep It Simple Agent (KISA)" approach.
- **Purpose**: Maintain a readable, highly maintainable, and human-first codebase.
- **Core Directive:** Prioritize basic, clean syntax over clever, compact, or highly optimized "black magic" code blocks.

---

## Code Style & Syntax Constraints

### Prohibited Over-Complications

- **No Deep Nesting:** Maximum indent level is 3. Refactor anything deeper into small, isolated functions or components.
- **No Clever One-Liners:** Avoid overly complex method chaining, dense ternary statements, or obscure logical short-circuiting. If it takes a human more than 2 seconds to skim, break it down.
- **No Monolithic Blocks:** Functions and components must not exceed 25-30 lines of active logic. Break tasks into helper functions or smaller components.
- **No Obscure Language Features:** Avoid highly advanced syntax structures (e.g., dynamic variable names or complex regex) unless explicitly asked.

### JavaScript Destructuring Rules

- **Allow Shallow Destructuring:** Use destructuring only for top-level object or array properties (e.g., `const { name, age } = user;`).
- **No Deeply Nested Destructuring:** Avoid nesting objects inside destructuring assignments (e.g., **DO NOT DO THIS:** `const { user: { profile: { name } } } = response;`). Extract nested layers on separate lines if necessary.
- **Limit Property Renaming:** Do not rename variables while destructuring unless it is necessary to avoid naming collisions.
- **No Complex Default Value Chains:** Avoid heavy fallback configurations inside the destructuring block. Use explicit nullish coalescing (`??`) or guard clauses on subsequent lines instead.

### React Component Rules

- **One Component Per File:** Each component lives in its own file, named in PascalCase (e.g., `ProjectCard.jsx`).
- **Props Are Simple:** Pass plain values (strings, numbers, booleans, simple arrays or objects). Use shallow destructuring in the function parameters.
- **Render Lists Simply:** Use `map` with a stable `key` (such as an `id` or `title`), not the array index.
- **Keep JSX Flat:** Move repeated or large JSX blocks into small components instead of nesting deeper.
- **Prefer Early Returns:** Return `null` early when required data is missing.

### TailwindCSS Simplification Rules

- **Use Standard Utility Classes:** Stick to standard Tailwind design tokens. Avoid custom arbitrary values (e.g., use `p-4` instead of `p-[17px]`, `bg-blue-600` instead of `bg-[#2563eb]`) unless strictly required by design specs.
- **Avoid Over-Complicated Utility Chains:** Keep class lists simple, readable, and non-repetitive. Do not stack redundant or conflicting utilities (e.g., `block flex` or `p-4 px-2`).
- **Clean Dynamic Classes:** Avoid complex string interpolation or deeply nested ternary logic inside `className`. Use clear boolean flags with simple helper functions like `clsx` or `cn()` (only if already installed).
- **Prefer Component Abstraction:** For complex or recurring UI elements (buttons, cards, section titles), extract clean, reusable components instead of long utility strings or heavy custom CSS overrides. Use the global theme in `index.css` for shared color and font values.
- **Avoid Tailwind Display Conflicts:** Never apply `flex` and `hidden` to the same element, as they conflict for the `display` property.
  - **Bad**: `<div class="flex hidden">`
  - **Good (Responsive)**: `<div class="hidden md:flex">`
  - **Good (Conditional)**: Use state to swap classes entirely (`isOpen ? 'flex' : 'hidden'`) or toggle `hidden` on a parent wrapper.

### Preferred Clean Syntax Patterns

- **Explicit over Implicit:** Write clear, self-explanatory variable and function names. Do not prioritize saving keystrokes over clarity.
- **Early Returns:** Use guard clauses and early returns to keep the happy path flat and readable.
- **Functional & Pure:** Prefer flat, predictable functional patterns (e.g., `map`, `filter`) or simple loops. Avoid complex stateful abstractions.

---

## Responsive Web Design Rules (Mobile-First)

### Core Responsive Design Principles

- **Mobile-First Approach:** Always write the default (unprefixed) classes for mobile first. Then add `sm:`, `md:`, `lg:`, and `xl:` prefixes only where the layout needs to change on larger screens.
- **Device Compatibility:** Every section and component must work on:
  - **Mobile:** Small-screen smartphones (default, no prefix).
  - **Tablet:** Medium-screen tablets (`md:`).
  - **Desktop:** Large-screen laptops and monitors (`lg:` and `xl:`).
- **Consistent User Experience:** Content must stay readable, accessible, properly aligned, and usable on every screen size. No broken layouts, overlapping elements, or unnecessary horizontal scrolling.

### Mobile-First Class Pattern

Write the mobile style first, then override upward:

```jsx
// Good: mobile default, then larger screens
<div className="flex flex-col gap-4 md:flex-row md:gap-8">

// Good: grid grows with the screen
<ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

// Good: text grows with the screen
<h1 className="text-3xl font-bold md:text-5xl">

// Bad: desktop-first thinking (do not use max-* variants to fix mobile)
<div className="flex-row max-md:flex-col">
```

### TailwindCSS Responsive Implementation

- **Use Built-in Responsive Utilities:** Use `sm:`, `md:`, `lg:`, `xl:` prefixes for layout changes. Do not use `max-*` variants or custom media queries.
- **Follow Default Breakpoints:** `sm` 640px, `md` 768px, `lg` 1024px, `xl` 1280px. Do not add custom breakpoints or arbitrary screen sizes (e.g., `min-[900px]:`).
- **Prefer Flexible Layouts:** Use Flexbox, Grid, `w-full`, `max-w-*`, `gap-*`, and `flex-wrap` to create adaptable layouts.
- **Avoid Fixed Dimensions:** Avoid fixed `w-*` and `h-*` pixel-like sizes that can overflow on small screens. Prefer `w-full`, `max-w-*`, `aspect-*`, and `min-h-*`.
- **Page Container:** Wrap section content in one shared container pattern, such as `mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8`.
- **Images:** Use `w-full h-auto` (or `object-cover` inside an `aspect-*` wrapper) so images never overflow. Add `loading="lazy"` to images below the fold.
- **Touch-Friendly Targets:** Buttons and links should be at least `h-10` / `p-2` or larger on mobile.
- **Prevent Display Conflicts:** Do not apply conflicting display utilities to the same element. Use `hidden md:flex` when an element must change its display behavior.

### Code Simplicity and Maintainability

- **Keep Responsive Code Simple:** Follow the KISA approach. Responsive classes must stay readable and predictable.
- **Avoid Over-Engineered CSS:** No complicated media queries, excessive CSS overrides, or deeply nested responsive selectors when standard Tailwind utilities can do the job.
- **Avoid Redundant Utilities:** Do not repeat responsive classes or stack conflicting ones. Keep class lists short.
- **Prefer Existing Components:** Reuse existing layout components and patterns. Extract a new component only when the same structure is needed in multiple places or when it improves readability.
- **Avoid Unnecessary Dependencies:** Do not install responsive libraries or packages without maintainer approval. React, Tailwind CSS, and Material UI (`@mui/material`, `@mui/icons-material`) are already installed and may be used together.

### Global Styles and Component-Level Responsibilities

- **Global CSS (`index.css`):** Limited to the Tailwind import, theme tokens (colors, fonts), base styles, and genuinely reusable rules.
- **Component-Level Styling:** Implement most layout and responsive adjustments directly in components with Tailwind utility classes.
- **Avoid Global Style Overuse:** Do not put component-specific rules in the global stylesheet.
- **Maintain Existing Architecture:** Follow the existing directory structure. Do not add files or reorganize components only to implement responsive behavior.

### JavaScript and React Restrictions

- **CSS-First Responsiveness:** Use Tailwind responsive utilities for all viewport-dependent layout and styling.
- **Avoid React Hooks for Responsiveness:** Do not use `useState`, `useEffect`, or custom hooks solely to detect screen sizes or change responsive styles.
- **Avoid JavaScript Viewport Detection:** No resize listeners, `matchMedia`, or `window.innerWidth` when Tailwind can do the job.
- **Separate Responsiveness from Interactivity:** React state is allowed for real interactions, such as opening and closing the mobile navigation menu, a project filter, or a theme toggle.

### Responsive Design Verification

- **Check Multiple Screen Sizes:** Review every modified section at mobile (about 375px), tablet (about 768px), and desktop (about 1280px) widths.
- **Prevent Layout Overflow:** Text, images, cards, navigation, and buttons must fit their containers with no horizontal scrolling.
- **Preserve Content Hierarchy:** Keep a logical content order, readable type, consistent spacing, and alignment on all sizes.
- **Verify Existing Functionality:** Responsive changes must not break navigation, links, anchors, or other features.

---

## Portfolio-Specific Rules

- **Single Page Navigation:** Use anchor links (`#about`, `#projects`, `#contact`) with matching section `id`s. Do not add a routing library without maintainer approval.
- **Mobile Navigation:** Show a simple menu button on mobile (`md:hidden`) and inline links on larger screens (`hidden md:flex`). The open/closed state may use `useState`.
- **Accessibility:** Provide `alt` text for images, visible focus styles, sufficient color contrast, `aria-label` on icon-only buttons, and keyboard-usable navigation.
- **Performance:** Keep the bundle small. Avoid heavy animation libraries and large unoptimized images.
- **SEO Basics:** Keep a meaningful `<title>`, meta description, and Open Graph tags in `index.html`.
- **External Links:** Add `target="_blank"` and `rel="noopener noreferrer"` to links that open in a new tab.
- **No Tracking by Default:** Do not add analytics or third-party scripts without maintainer approval.

---

## Workflow Rules

1. **Analyze:** Before modifying or adding code, check if the solution can be written using native, elementary language APIs and standard Tailwind utilities.
2. **Draft:** Present the simplest architectural approach first.
3. **Verify:** Review your generated code against the "Prohibited Over-Complications" section before applying changes.
4. **Check:** Run `npm run lint` and `npm run build`, then review the result at mobile, tablet, and desktop widths.
