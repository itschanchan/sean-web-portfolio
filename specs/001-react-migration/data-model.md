# Data Model: React Migration

## Entities

### Page

A top-level portfolio view migrated from `@old/`.

| Field | Type | Description | Validation |
|-------|------|-------------|------------|
| id | string | Unique identifier derived from legacy file name | Required; unique across pages; kebab-case |
| title | string | Page title shown in browser tab and heading | Required; non-empty; max 100 chars |
| urlPath | string | URL route for the page (e.g., `/about`, `/projects`) | Required; starts with `/`; unique |
| content | string | Migrated page body (JSX/Tailwind markup) | Required; non-empty |
| assets | string[] | References to Asset ids used on this page | Each must reference an existing Asset |

### Component

A reusable UI piece migrated from `@old/components/`.

| Field | Type | Description | Validation |
|-------|------|-------------|------------|
| id | string | Unique identifier derived from legacy file name | Required; unique; kebab-case |
| name | string | Component display name (PascalCase) | Required; non-empty; PascalCase |
| props | object | Component props schema | Required; each prop has name and type |
| usedBy | string[] | Page ids that render this component | Each must reference an existing Page |

### Asset

A media file (e.g., image) referenced by pages or components.

| Field | Type | Description | Validation |
|-------|------|-------------|------------|
| id | string | Unique identifier derived from file name | Required; unique; kebab-case |
| filePath | string | Path under `public/` or `src/assets/` | Required; non-empty |
| mimeType | string | Media type (e.g., `image/png`, `image/jpeg`) | Required; valid MIME type |
| altText | string | Accessible alternative text | Required for images; non-empty |

### Data

Structured content (e.g., project catalog) that feeds page content.

| Field | Type | Description | Validation |
|-------|------|-------------|------------|
| id | string | Unique identifier | Required; unique; kebab-case |
| source | string | Legacy data file path in `@old/data/` | Required; non-empty |
| target | string | Target path under `src/lib/` (e.g., `catalog.json`) | Required; non-empty |

### Effect

A legacy JavaScript effect from `@old/js/` reimplemented as a React component under `src/effects/`.

| Field | Type | Description | Validation |
|-------|------|-------------|------------|
| id | string | Unique identifier derived from legacy file name | Required; unique; kebab-case |
| name | string | Component display name (PascalCase) | Required; non-empty; PascalCase |
| legacySource | string | Path to legacy file in `@old/js/` | Required; non-empty; must reference an existing file (excluding `loaders.js`) |
| touchBehavior | string | Behavior on touch devices (no cursor) | Required; must be `static` (degrade to static/default state) |
| dependencies | string[] | External library dependencies | Required; must be empty array `[]` (no new external dependencies allowed) |
| usedBy | string[] | Page ids that render this effect | Each must reference an existing Page |

## Relationships

- A **Page** references zero or more **Assets** (images, media).
- A **Page** renders zero or more **Components**.
- A **Component** references zero or more **Assets**.
- A **Page** may consume **Data** (e.g., project catalog) to render dynamic content.
- A **Page** may render zero or more **Effects**.
- An **Effect** may be rendered by zero or more **Pages**.
- **Data** is stored centrally in `src/lib/catalog.json` per AGENTS.md.

## State Transitions

Migration lifecycle per page:

1. `pending` — page identified in `@old/` but not yet migrated
2. `migrating` — page being converted to React component
3. `verified` — page rendered correctly, tested on mobile/tablet/desktop, WCAG 2.1 AA checked
4. `complete` — page linked into app navigation; `@old/` source retained as reference

A page may not move to `complete` until it passes `verified` (content renders, links work, responsive, accessible).

## Validation Rules

- Page `urlPath` must be unique across all pages.
- Component `name` must be PascalCase (React convention).
- Asset `altText` is required for images (WCAG 2.1 AA).
- Every `assets[]` reference on a Page must resolve to an existing Asset.
- Every `usedBy[]` reference on a Component must resolve to an existing Page.
- Effect `touchBehavior` must be `static` (mouse-following effects degrade on touch).
- Effect `dependencies` must be empty `[]` (no new external dependencies).
- Effect `legacySource` must not reference `loaders.js` (excluded from migration).
