# Feature Specification: React Migration

**Feature Branch**: `001-react-migration`

**Created**: 2026-11-24

**Status**: Draft

**Input**: User description: "The title of this spec should be react-migration, this is where all of the contents inside @old/ folder will be migrated to the new @src/ react folder."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - View migrated portfolio content (Priority: P1)

Visitors can access all portfolio content that previously lived in @old/ through the new @src/ structure, so nothing is lost during the move to the React-based site.

**Why this priority**: The core purpose of the migration is to preserve and continue serving existing portfolio content; without this, the feature delivers no value.

**Independent Test**: Can be fully tested by opening each migrated page and confirming its content, images, and links render correctly, independently of any other story.

**Acceptance Scenarios**:

1. **Given** legacy portfolio content exists in @old/, **When** a visitor opens a migrated page, **Then** the page content renders completely.
2. **Given** a migrated page, **When** the visitor follows its links and media, **Then** all original navigation and media still work.

---

### User Story 2 - Consistent responsive experience across migrated content (Priority: P2)

Migrated content is usable and readable on phones, tablets, and desktops, matching the portfolio's mobile-first design standard.

**Why this priority**: The portfolio is public-facing and viewed on many devices; migrated content must meet the same responsive bar as newly written content.

**Independent Test**: Can be fully tested by viewing each migrated page on mobile, tablet, and desktop viewports, independently of other stories.

**Acceptance Scenarios**:

1. **Given** a migrated page, **When** viewed on a mobile phone, **Then** content is readable without horizontal scrolling or overlapping elements.
2. **Given** a migrated page, **When** viewed on tablet and desktop, **Then** the layout adapts appropriately to the larger screen.

---

### User Story 3 - Verify migrated content matches its legacy original (Priority: P3)

Each migrated page corresponds to its @old/ source, so stakeholders can confirm nothing was dropped or altered unintentionally.

**Why this priority**: Content integrity is important but secondary to the content being available at all; it validates the migration after the fact.

**Independent Test**: Can be fully tested by comparing a migrated page side by side with its legacy source in @old/, independently of other stories.

**Acceptance Scenarios**:

1. **Given** a legacy page in @old/, **When** its migrated version is displayed, **Then** the text, images, and structure correspond to the original.

---

### Edge Cases

- What happens when a legacy file references an asset that no longer exists?
- How does the system handle a legacy page with no clear equivalent in the new structure?
- What happens when legacy styling conflicts with the new design system?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST preserve all user-facing portfolio content from @old/ in the new @src/ structure.
- **FR-002**: System MUST render each migrated page so that its text, images, and media display correctly.
- **FR-003**: System MUST maintain working navigation between all migrated pages.
- **FR-004**: System MUST present migrated content in a mobile-first responsive layout usable on phones, tablets, and desktops, meeting WCAG 2.1 AA accessibility.
- **FR-005**: System MUST present migrated content using the portfolio's Tailwind design system so it is visually consistent with newly written pages.
- **FR-006**: System MUST integrate legacy JavaScript effects from @old/js/ (all files except loaders.js) into React components, preserving each effect's behavior (scroll-triggered animations, marquee text, glow effects, skill grid, split text, folder modal, grainient background), reimplemented using only React state, CSS, and standard browser APIs with no new external dependencies.
- **FR-007**: System MUST migrate all CSS custom properties from @old/assets/css/ (colors, glass-effect variables) into Tailwind theme extensions in tailwind.config.js (theme.extend.colors, boxShadow), replacing CSS variable references with Tailwind utility classes across all migrated components.
- **FR-008**: System MUST migrate Google Fonts imports from @old/assets/css/ into Tailwind config/font-source (tailwind.config.js), replacing @import URL declarations in component CSS with Tailwind font-family utilities.
- **FR-009**: System MUST migrate theme switching from html[data-theme="dark"] attribute selectors to Tailwind's dark: modifier with class strategy (tailwind.config.js darkMode: 'class'), replacing theme-dependent CSS variable references with dark: utility classes across all migrated components.

### Key Entities *(include if feature involves data)*

- **Page**: a top-level portfolio view (e.g., home, about, projects) with a title, URL path, and content.
- **Component**: a reusable UI piece (e.g., navigation bar, card, footer) used across pages.
- **Asset**: a media file (e.g., image) referenced by pages or components.
- **Data**: structured content (e.g., project catalog) that feeds page content.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of user-facing pages from @old/ have a migrated counterpart in @src/.
- **SC-002**: Visitors can navigate between all migrated pages without encountering broken links.
- **SC-003**: Each migrated page loads and displays correctly on mobile, tablet, and desktop viewports.
- **SC-004**: No text, image, or media from the legacy content is missing after migration.

## Assumptions

- "All contents" refers to user-facing content (pages, components, assets, data); build configuration and dependency files (.vite, deps) are not migrated because @src/ already uses its own build setup.
- Migration is phased, content by content, with each piece verified before the next.
- @old/ is retained as a reference until migration is complete, then may be archived or removed.
- Migrated content preserves its core appearance and function, and may be enhanced where the new structure naturally improves it (e.g., responsiveness).
- All migrated work complies with the project constitution (React-only front end, Tailwind CSS, mobile-first responsive design, KISA code style, declarative testable components).

## Clarifications

### Session 2026-11-24

- Q: Should "all contents" from @old/ include only user-facing portfolio content (pages, components, assets, data), or should build configuration and dependency files (.vite, deps, index.html, README.md) also be migrated? → A: Migrate only user-facing content (pages, components, assets, data); exclude build config (.vite, deps) and root files (index.html, README.md)
- Q: How should migrated pages appear visually — match the legacy @old/ look exactly, or follow the new portfolio's Tailwind design system? → A: Follow the new portfolio's Tailwind design system (consistent with constitution)
- Q: Should migrated pages meet the same WCAG 2.1 AA accessibility standard as newly written portfolio content? → A: Yes — migrated pages must meet WCAG 2.1 AA accessibility
- Q: Should all 11 JavaScript files from @old/js/ be integrated, or should loaders.js be excluded since it dynamically loads HTML components (a pattern replaced by direct React component rendering)? → A: Integrate all files except loaders.js (obsolete in React; components render directly)
- Q: Should React integration of legacy JS effects use external animation libraries (GSAP + Lenis) where the original code depends on them, or should each effect be reimplemented using only React state, CSS, and standard browser APIs to avoid new dependencies? → A: Reimplement all effects using only React state, CSS, and standard browser APIs (no new dependencies)
- Q: For legacy JS effects that follow the mouse cursor (borderGlow glow, chromaGrid card reveal), what behavior should they have on touch devices where there is no cursor? → A: On touch devices, mouse-following effects degrade to static/default state; all other functionality intact
- Q: Should CSS custom properties from @old/assets/css/ (colors, glass-effect variables) become Tailwind theme extensions, or remain as CSS custom properties? → A: Convert to Tailwind theme extensions in tailwind.config.js (theme.extend.colors, boxShadow)
- Q: Four legacy CSS files import Google Fonts (@import url('https://fonts.googleapis.com/...')). Should these fonts be loaded via Tailwind config/font-source, or should the font imports remain in the global CSS file? → A: Load Google Fonts via Tailwind config/font-source (centralized in tailwind.config.js)
- Q: Legacy CSS uses html[data-theme="dark"] and html[data-theme="light"] attribute selectors for theme switching with CSS custom properties. With Tailwind theme extensions, should dark mode use Tailwind's built-in dark: modifier (class or media strategy), or keep the data-theme attribute approach? → A: Tailwind dark: modifier with class strategy (configured in tailwind.config.js darkMode: 'class')
