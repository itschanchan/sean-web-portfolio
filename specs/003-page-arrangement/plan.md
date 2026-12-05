# Implementation Plan: Page Arrangement

**Branch**: `003-page-arrangement` | **Date**: 2026-12-05 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/003-page-arrangement/spec.md`

## Summary

Stack all five portfolio pages (Intro, MyWorks, MySkills, MyResume, Contact) vertically in a single continuous column, replacing the current single-page-at-a-time display, and remove all imported images from the page view while keeping non-image content intact and readable across mobile, tablet, and desktop viewports.

## Technical Context

**Language/Version**: JavaScript (React via Vite)

**Primary Dependencies**: React, Tailwind CSS, Material UI (`@mui/material`, `@mui/icons-material`)

**Storage**: N/A (static frontend only; no backend or database)

**Testing**: No test framework configured (per project constraints)

**Target Platform**: Web browser (static site, hosted on any static host)

**Project Type**: web application (frontend only)

**Performance Goals**: Page loads without JavaScript errors; all five pages render in the specified vertical order on initial load

**Constraints**: React front-end stack; Tailwind CSS and Material UI used together for styling (Constitution Principle I amended per user clarification); mobile-first responsive design; no backend/server-side logic; KISA code style (max indent 3, no clever one-liners, no monolithic blocks over 25-30 lines); declarative, testable components

**Scale/Scope**: 5 page sections in a single portfolio site

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

| Constitution Principle | Status | Rationale |
|---|---|---|
| I. React-Only Front-End Stack | Violation (justified) | Material UI components are used alongside Tailwind CSS per user clarification; Constitution Principle I is amended to allow both frameworks. AGENTS.md documents both frameworks. |
| II. Mobile-First Responsive Design | Pass | Vertical column layout designed mobile-first with Tailwind responsive prefixes; content readable on mobile (375px), tablet (768px), desktop (1280px) without horizontal scrolling |
| III. Progressive Migration from @old/ | Pass | No legacy `.js` files under `@old/` are touched; new work is React + Tailwind |
| IV. Keep It Simple (KISA) Code Style | Pass | Plan keeps changes simple: stack existing page components vertically, remove `` tags, add Material UI components where appropriate; no complex stateful abstractions or deep nesting |
| V. Declarative, Testable Components | Pass | Existing page components remain declarative; each page is independently testable; no complex state introduced |

**Gate result**: PASS WITH JUSTIFIED VIOLATION — Constitution Principle I is amended to allow Material UI alongside Tailwind CSS per user clarification. See Complexity Tracking below.

## Project Structure

### Documentation (this feature)

```text
specs/003-page-arrangement/
├── plan.md              # This file (/speckit.plan command output)
├── research.md          # Phase 0 output (/speckit.plan command)
├── data-model.md        # Phase 1 output (/speckit.plan command)
├── quickstart.md        # Phase 1 output (/speckit.plan command)
└── tasks.md             # Phase 2 output (/speckit.tasks command - NOT created by /speckit.plan)
```

### Source Code (repository root)

```text
src/
├── App.jsx              # Modified: render all pages stacked vertically instead of single active page
├── components/          # Unchanged (Header, Footer, Banner, ActivityBar)
├── pages/
│   ├── Intro.jsx        # Modified: remove imported images
│   ├── MyWorks.jsx      # Modified: remove imported images (project_image in carousel)
│   ├── MySkills.jsx     # Unchanged (no imported images; uses icon fonts only)
│   ├── MyResume.jsx     # Unchanged (no imported images; folder/cv graphics are CSS)
│   └── Contact.jsx      # Unchanged (no imported images; uses icon fonts only)
├── effects/             # Unchanged (ScrollSoap, GrainientBackground)
├── lib/
│   └── catalog.json     # Unchanged (data source for MyWorks)
├── App.css              # May need minor adjustments for vertical column layout
└── index.css            # Unchanged (Tailwind import + theme tokens)
```

**Structure Decision**: Single React + Vite frontend project (default). Existing `src/` layout preserved; only `App.jsx` and the image-bearing page components (`Intro.jsx`, `MyWorks.jsx`) are modified. No new directories or project types introduced.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| Constitution Principle I amended to allow Material UI alongside Tailwind CSS | User explicitly requested Material UI components be used in the page layout; `@mui/material` and `@mui/icons-material` are already installed dependencies | Tailwind-only approach would leave installed Material UI dependencies unused and contradict the user's stated preference for Material UI Components |
