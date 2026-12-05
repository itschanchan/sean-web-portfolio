# Data Model: Page Arrangement

## Entities

### Page

A page represents one of the five portfolio sections stacked in the vertical column.

| Field | Type | Description | Constraint |
|---|---|---|---|
| id | string | Stable identifier matching the section anchor (e.g., "intro", "works", "skills", "resume", "contact") | Unique; matches `id` attribute on the `<section>` element |
| label | string | Human-readable name shown in navigation (e.g., "Home", "Works", "Skills", "Resume", "Contact") | Non-empty |
| component | string | React component module path (e.g., "./pages/Intro") | Must resolve to a valid React component |
| urlPath | string | Anchor link target (e.g., "#intro-container", "#my-works") | Must start with "#"; matches section `id` |
| order | integer | Position in the vertical column (1-based, top to bottom) | Unique; 1–5; no gaps |
| hasImage | boolean | Whether the page previously contained imported `` assets | Read-only; derived from component source |
| contentType | string | Category of content (e.g., "hero", "portfolio", "tools", "documents", "contact") | Non-empty |

### Page Order (sequence)

The vertical column is an ordered list of Page entities, top to bottom:

1. Intro (id: "intro", urlPath: "#intro-container")
2. MyWorks (id: "works", urlPath: "#my-works")
3. MySkills (id: "skills", urlPath: "#my-skills")
4. MyResume (id: "resume", urlPath: "#my-resume")
5. Contact (id: "contact", urlPath: "#contact-me-container")

## Validation Rules

- **VR-001**: Exactly five Page entities exist; no page is duplicated or omitted.
- **VR-002**: Each Page has a unique `id` and `urlPath`.
- **VR-003**: Page `order` values are contiguous integers from 1 to 5 with no gaps.
- **VR-004**: Pages with `hasImage = true` must have all `` elements removed from their rendered output.
- **VR-005**: Anchor links (`urlPath`) must remain functional so each page section is reachable by its section identifier.

## State Transitions

Not applicable — this is a static layout with no interactive state transitions beyond existing component behavior (e.g., Contact form submission, MyWorks carousel).

## Relationships

- Each Page belongs to exactly one vertical column position.
- The column contains all five Pages in the specified order; no page exists outside the column.
