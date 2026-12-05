<!-- Sync Impact Report
Version change: 1.0.0 → 1.1.0
Modified principles: I. React-Only Front-End Stack → I. Front-End Stack & Permitted UI Libraries (Material UI added as permitted import)
Added sections: none
Removed sections: none
Follow-up TODOs: RATIFICATION_DATE unknown (original adoption date not recorded); Shadcn/UI noted as future documentation use only (not yet active in codebase)
-->

# Sean Web Portfolio Constitution

## Core Principles

### I. Front-End Stack & Permitted UI Libraries
The portfolio is a front-end only website built with React and Tailwind CSS. React is the primary UI rendering layer. Material UI (MUI) is the only additional component library permitted for imports, and may be used where the project explicitly adopts it. No other UI frameworks or component libraries may be introduced. Tailwind CSS remains the sole styling solution; no additional CSS frameworks, CSS-in-JS libraries, or global stylesheet overrides are permitted. The codebase contains no backend runtime or server-side logic; all data is static or client-side.
Rationale: React and Tailwind keep the stack focused and maintainable; Material UI is the single explicitly permitted exception for component imports, keeping the dependency surface small and predictable.

### II. Mobile-First Responsive Design
Every page and component must follow a mobile-first approach: write default styles for mobile first, then progressively adjust for tablets and desktops using Tailwind responsive prefixes (sm:, md:, lg:, xl:). All content must remain readable, accessible, properly aligned, and usable across mobile, tablet, and desktop viewports without horizontal scrolling or overlapping elements.
Rationale: The portfolio is a public-facing site viewed on many device sizes; responsive design is non-negotiable for accessibility and usability.

### III. Progressive Migration from @old/
Legacy `.js` files under the `@old/` folder are not part of the active codebase and will be migrated later as a separate effort. New features and pages must be written as React components; no new `.js` files may be added outside the migration effort. During migration, each legacy file must be converted to a React component using Tailwind CSS before removal.
Rationale: Migration is deferred and out of scope for governance, but new work must not replicate legacy patterns.

### IV. Keep It Simple (KISA) Code Style
Code must follow the Keep It Simple approach: maximum indent level of 3, no clever one-liners or dense method chaining, no monolithic blocks over 25-30 lines of active logic, and no obscure language features. Prioritize basic, clean syntax over clever or compact code. Use shallow destructuring only; avoid deep nested destructuring and complex default value chains.
Rationale: Simple syntax is readable, highly maintainable, and human-first.

### V. Declarative, Testable Components
Components must be declarative and predictable, using flat functional patterns or simple imperative loops. Each component must be independently testable. Avoid complex stateful abstractions and unnecessary dependencies.
Rationale: Declarative components are easier to reason about, test, and maintain over the portfolio's lifetime.

## Technology Stack & Constraints
Front end only: React + Vite + Tailwind CSS. Permitted imports: React, Tailwind CSS, and Material UI (MUI) as the sole additional component library. Shadcn/UI is reserved for future documentation use only and is not yet active in the codebase. The React Compiler is not enabled. TypeScript is recommended for production but not mandated. There is no backend, no server-side rendering framework, and no additional UI libraries beyond Material UI. Media and assets live under public/; catalog content lives in src/lib/catalog.json.

## Development Workflow & Migration
New work must be written as React components using Tailwind CSS. Migration of legacy `.js` files from @old/ is a deferred, separate effort and is not part of active development. All pull requests and reviews must verify compliance with this constitution before merge; any added complexity must be justified. Lint, build, and content verification must pass per the package.json scripts.

## Governance
This constitution supersedes all other practices for this project. Amendments require documentation of the change, its rationale, and a migration plan if existing code is affected. Versioning follows semantic versioning: MAJOR for backward-incompatible governance or principle removals/redefinitions, MINOR for new principles or materially expanded guidance, and PATCH for clarifications, wording, or typo fixes. Compliance review expects every change to be checked against the Core Principles, Technology Stack, and Workflow sections before it is accepted.

**Version**: 1.1.0 | **Ratified**: TODO(RATIFICATION_DATE): original adoption date unknown | **Last Amended**: 2026-12-05
