# Research: Page Arrangement

## Decision: Vertical column layout replaces single-page-at-a-time display

**Decision**: All five portfolio pages (Intro, MyWorks, MySkills, MyResume, Contact) will be stacked vertically in a single continuous column, replacing the current `App.jsx` pattern that renders only one page at a time based on `activePage` state.

**Rationale**: Directly matches the user's requested "one continuous view" where visitors scroll through all pages top to bottom. Maintaining two layout modes (single-page switcher + vertical column) would add unnecessary complexity and violate the KISA principle. The clarification session confirmed this approach.

**Alternatives considered**:
- Keep both layouts with a vertical-view toggle: Rejected — adds UI complexity and state management not requested; violates KISA.
- Keep single-page switching and add vertical as an alternate route: Rejected — fragments the user experience; contradicts the request for a single continuous column.

## Decision: Remove imported `` tags from page views

**Decision**: Remove all `` elements that render imported image assets from the page view. Icon fonts (material-symbols-outlined) and text-based symbols are not images and remain unchanged.

**Rationale**: Directly matches the user's request to "remove all the imported images in the web view." Non-image visual elements (icon fonts, CSS-drawn folder/cv graphics in MyResume.jsx) are preserved since they are not imported image assets.

**Alternatives considered**:
- Replace images with placeholder svgs: Rejected — user wants images removed, not replaced.
- Hide images with CSS (`display: none`): Rejected — markup still references image assets; removal is cleaner and aligns with "remove" intent.

## Decision: Mobile-first responsive vertical column

**Decision**: The vertical column uses mobile-first Tailwind classes (`flex flex-col` by default) with responsive overrides only where needed for larger viewports. Content remains readable on mobile (375px), tablet (768px), and desktop (1280px) without horizontal scrolling.

**Rationale**: Constitution Principle II requires mobile-first responsive design. The default column flow works naturally on narrow screens; larger screens may need `max-w-*` constraints or spacing adjustments but no fundamental layout change.

**Alternatives considered**:
- Fixed pixel heights per page: Rejected — causes overflow on small screens; violates responsive principle.
- Horizontal scrolling fallback for desktop: Rejected — user requested vertical column specifically.

## Decision: No new data model or external contracts

**Decision**: This is a UI layout change with no new entities, data attributes, or external interfaces. `src/lib/catalog.json` remains the data source for MyWorks project information and is unchanged. No `contracts/` directory is needed.

**Rationale**: The feature rearranges existing page components and removes images; it introduces no new data structures, APIs, or integration points. The project is a static frontend with no backend or external services.

**Alternatives considered**: None — no data model or contract changes are required by the feature specification.

## Decision: Use Material UI components alongside Tailwind CSS

**Decision**: Material UI components (`@mui/material`, `@mui/icons-material`) are used alongside Tailwind CSS for page layout and styling. Both frameworks are documented in AGENTS.md. Constitution Principle I is amended to allow Material UI alongside Tailwind per user clarification.

**Rationale**: User explicitly requested Material UI components be used; both `@mui/material` and `@mui/icons-material` are already installed dependencies (confirmed in package.json and imported in Header.jsx). Using them avoids leaving installed dependencies unused and satisfies the user's stated preference.

**Alternatives considered**:
- Tailwind CSS only: Rejected — would leave Material UI dependencies unused and contradict the user's explicit request to use Material UI Components.
- Replace Tailwind entirely with Material UI: Rejected — Tailwind is already the established styling system across all page components; switching entirely would be unnecessary churn.
