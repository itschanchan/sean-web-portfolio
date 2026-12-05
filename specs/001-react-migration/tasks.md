# Tasks: React Migration

**Input**: Design documents from `specs/001-react-migration/`

**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Tests are OPTIONAL - not explicitly requested in the feature specification. Validation is performed via quickstart.md scenarios instead.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies on incomplete tasks)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2, US3)
- Include exact file paths in descriptions

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [X] T001 Create project structure per implementation plan in specs/001-react-migration/plan.md
- [X] T002 Verify React + Tailwind CSS + Vite dependencies installed in package.json (React ✓, Vite ✓, Tailwind CSS ✓ installed with postcss.config.js)

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T003 Configure Tailwind CSS in src/index.css and tailwind.config.js (Tailwind directives restored in src/index.css, postcss.config.js created, build succeeds)
- [X] T004 Create directory structure: src/pages/, src/components/, src/effects/, src/assets/, src/lib/
- [X] T005 [P] Create src/lib/catalog.json from old/data/skills_data.json and old/data/works_data.json per data-model.md Data entity (id, title, image, skills, borderColor, gradient required fields)
- [X] T006 [P] Copy images from old/assets/images/ to src/assets/images/
- [X] T007 [P] Copy PDFs from old/assets/docs/ to public/docs/

**Checkpoint**: Foundation ready - user story implementation can now begin

## Phase 3: User Story 1 - View migrated portfolio content (Priority: P1) 🎯 MVP

**Goal**: Visitors can access all portfolio content that previously lived in @old/ through the new @src/ structure as React components, so nothing is lost during the move.

**Independent Test**: Can be fully tested by opening each migrated page and confirming its content, images, and links render correctly, independently of any other story.

### Implementation for User Story 1

- [X] T008 [P] [US1] Create Header component in src/components/Header.jsx from old/components/header.html (shallow destructuring only, max indent 3, no monolithic blocks over 25-30 lines)
- [X] T009 [P] [US1] Create Footer component in src/components/Footer.jsx from old/components/footer.html (shallow destructuring only, max indent 3)
- [X] T010 [P] [US1] Create Banner component in src/components/Banner.jsx from old/components/banner.html (shallow destructuring only, max indent 3)
- [X] T011 [P] [US1] Create ActivityBar component in src/components/ActivityBar.jsx from old/components/activity_bar.html (shallow destructuring only, max indent 3)
- [X] T012 [US1] Create Intro page in src/pages/Intro.jsx from old/pages/intro.html (renders Page component per contracts, no required props)
- [X] T013 [US1] Create Contact page in src/pages/Contact.jsx from old/pages/contact.html (renders Page component per contracts, form with validation)
- [X] T014 [US1] Create MySkills page in src/pages/MySkills.jsx from old/pages/my_skills.html (renders ChromaGrid effect from src/effects/ChromaGrid.jsx)
- [X] T015 [US1] Create MyWorks page in src/pages/MyWorks.jsx from old/pages/my_works.html (consumes works data from src/lib/catalog.json)
- [X] T016 [US1] Create MyResume page in src/pages/MyResume.jsx from old/pages/my_resume.html (renders FolderModal effect from src/effects/FolderModal.jsx)
- [X] T017 [US1] Update App.jsx to include migrated pages with navigation linking all page urlPaths (unique urlPaths per data-model validation)
- [X] T018 [P] [US1] Create ChromaGrid effect in src/effects/ChromaGrid.jsx from old/js/chromaGrid.js (consumes skills data from src/lib/catalog.json, dependencies=[] per data-model, touchBehavior=static per data-model)
- [X] T019 [P] [US1] Create FolderModal effect in src/effects/FolderModal.jsx from old/js/folder.js (resume/CV folder open with modal, dependencies=[] per data-model, touchBehavior=static per data-model)

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently - all portfolio content is available as React components with ChromaGrid and FolderModal effects

## Phase 4: User Story 2 - Consistent responsive experience across migrated content (Priority: P2)

**Goal**: Migrated content is usable and readable on phones, tablets, and desktops, matching the portfolio's mobile-first design standard, using the Tailwind design system and meeting WCAG 2.1 AA accessibility.

**Independent Test**: Can be fully tested by viewing each migrated page on mobile, tablet, and desktop viewports, independently of other stories.

### Implementation for User Story 2

- [X] T020 [P] [US2] Apply Tailwind classes to Header component in src/components/Header.jsx (mobile-first responsive, no arbitrary values, sm:/md:/lg: prefixes)
- [X] T021 [P] [US2] Apply Tailwind classes to Footer component in src/components/Footer.jsx (mobile-first responsive, no arbitrary values)
- [X] T022 [P] [US2] Apply Tailwind classes to Banner component in src/components/Banner.jsx (mobile-first responsive, no arbitrary values)
- [X] T023 [P] [US2] Apply Tailwind classes to ActivityBar component in src/components/ActivityBar.jsx (mobile-first responsive, no arbitrary values)
- [X] T024 [US2] Apply Tailwind classes to Intro page in src/pages/Intro.jsx (mobile-first responsive, no arbitrary values)
- [X] T025 [US2] Apply Tailwind classes to Contact page in src/pages/Contact.jsx (mobile-first responsive, no arbitrary values, form labels for WCAG AA)
- [X] T026 [US2] Apply Tailwind classes to MySkills page in src/pages/MySkills.jsx (mobile-first responsive, no arbitrary values)
- [X] T027 [US2] Apply Tailwind classes to MyWorks page in src/pages/MyWorks.jsx (mobile-first responsive, no arbitrary values)
- [X] T028 [US2] Apply Tailwind classes to MyResume page in src/pages/MyResume.jsx (mobile-first responsive, no arbitrary values)
- [X] T029 [US2] Verify WCAG 2.1 AA accessibility across all migrated pages (alt text on images in src/assets/images/, color contrast, keyboard navigation, form labels)
- [X] T030 [P] [US2] Create GrainientBackground effect in src/effects/GrainientBackground.jsx from old/js/grainient.js (WebGL canvas background, dependencies=[] per data-model, touchBehavior=static per data-model)
- [X] T031 [P] [US2] Create BorderGlow effect in src/effects/BorderGlow.jsx from old/js/borderGlow.js (mouse-following glow on cards, degrades to static on touch per data-model, dependencies=[] per data-model)
- [X] T032 [P] [US2] Create RevealDividers effect in src/effects/RevealDividers.jsx from old/js/revealDividers.js (scroll-reveal dividers using CSS + IntersectionObserver, dependencies=[] per data-model)
- [X] T033 [P] [US2] Create ScrollFauxHorizontal effect in src/effects/ScrollFauxHorizontal.jsx from old/js/scrollFauxHorizontal.js (horizontal scroll track using CSS scroll behavior, dependencies=[] per data-model)
- [X] T034 [P] [US2] Create ScrollScaling effect in src/effects/ScrollScaling.jsx from old/js/scrollScaling.js (scale elements on scroll using CSS + IntersectionObserver, dependencies=[] per data-model)
- [X] T035 [P] [US2] Create ScrollVelocity effect in src/effects/ScrollVelocity.jsx from old/js/scrollVelocity.js (velocity-based marquee text using CSS keyframes, dependencies=[] per data-model)
- [X] T036 [P] [US2] Create SplitText effect in src/effects/SplitText.jsx from old/js/splitText.js (character-by-character text reveal using CSS keyframes, dependencies=[] per data-model)

**Checkpoint**: User Stories 1 AND 2 should both work independently - content is available, responsive/accessible on all device sizes, with 10 legacy JS effects reimplemented as React components

## Phase 5: User Story 3 - Verify migrated content matches legacy original (Priority: P3)

**Goal**: Each migrated page corresponds to its @old/ source, so stakeholders can confirm nothing was dropped or altered unintentionally.

**Independent Test**: Can be fully tested by comparing a migrated page side by side with its legacy source in @old/, independently of other stories.

### Implementation for User Story 3

- [X] T037 [P] [US3] Compare Intro page content with old/pages/intro.html side by side (text, images, structure per data-model Page entity)
- [X] T038 [P] [US3] Compare Contact page content with old/pages/contact.html side by side (text, images, structure per data-model Page entity)
- [X] T039 [P] [US3] Compare MySkills page content with old/pages/my_skills.html side by side (text, images, structure per data-model Page entity)
- [X] T040 [P] [US3] Compare MyWorks page content with old/pages/my_works.html side by side (text, images, structure per data-model Page entity)
- [X] T041 [P] [US3] Compare MyResume page content with old/pages/my_resume.html side by side (text, images, structure per data-model Page entity)
- [X] T042 [US3] Validate all internal links between migrated pages work without 404s per contracts/component-contracts.md Navigation Contract
- [X] T043 [P] [US3] Verify all 10 JS effect components render correctly per contracts/component-contracts.md Effect Component Contract (dependencies=[], touchBehavior=static, legacySource != loaders.js)

**Checkpoint**: All user stories should now be independently functional - content integrity verified against legacy sources, all effects functional

## Phase 6: CSS Migration (@old/assets/css/ → Tailwind utility classes)

**Goal**: Convert all legacy CSS files from @old/assets/css/ to Tailwind utility classes. CSS custom properties become Tailwind theme extensions, Google Fonts move to Tailwind font-source, dark mode uses Tailwind dark: modifier class strategy.

**Independent Test**: Can be fully tested by confirming no CSS custom properties remain in migrated components, all fonts render via Tailwind font-source, and dark mode toggles correctly via dark: modifier.

### Implementation for CSS Migration

- [X] T048 Update tailwind.config.js with theme.extend.colors (primaryBg, text, glassBg, glassBorder, glassShadow, glassHoverBg), boxShadow.glass, fontSource (Funnel Display, Montserrat, Paytone One, Roboto), and darkMode: 'class' per contracts/component-contracts.md CSS Theme Contract
- [X] T049 Update src/index.css to remove @import Google Fonts declarations (moved to tailwind.config.js font-source) and replace CSS custom property references with Tailwind utility classes
- [X] T050 [P] [US2] Migrate Header component styles from old/assets/css/header_style.css to Tailwind classes in src/components/Header.jsx (flex layout, transparent background, glass effect, mobile menu, responsive breakpoints)
- [X] T051 [P] [US2] Migrate Footer component styles from old/assets/css/footer.css to Tailwind classes in src/components/Footer.jsx (centered layout, glass effect, typography)
- [X] T052 [P] [US2] Migrate Banner component styles from old/assets/css/banner_style.css to Tailwind classes in src/components/Banner.jsx (bento grid, scroller text, typography, responsive grid columns)
- [X] T053 [P] [US2] Migrate Intro page styles from old/assets/css/intro_style.css to Tailwind classes in src/pages/Intro.jsx (absolute positioning, main title typography, introduction card glass effect, mobile responsive)
- [X] T054 [P] [US2] Migrate Contact page styles from old/assets/css/contact_style.css to Tailwind classes in src/pages/Contact.jsx (contact form, contact cards, icon boxes, form validation states)
- [X] T055 [P] [US2] Migrate MySkills page styles from old/assets/css/my_skills_style.css to Tailwind classes in src/pages/MySkills.jsx (chroma grid container, tool chips, typography, responsive breakpoints)
- [X] T056 [P] [US2] Migrate MyWorks page styles from old/assets/css/my_works_style.css to Tailwind classes in src/pages/MyWorks.jsx (works carousel, sticky column, descriptions, visit buttons, responsive layout)
- [X] T057 [P] [US2] Migrate MyResume page styles from old/assets/css/my_resume_style.css to Tailwind classes in src/pages/MyResume.jsx (resume/CV layout, folder styling, typography, centered alignment)
- [X] T058 [P] [US2] Migrate ActivityBar component styles from old/assets/css/activity_bar_style.css to Tailwind classes in src/components/ActivityBar.jsx (fixed sidebar, icon styling, hover states, bob animation via CSS keyframes)
- [X] T059 [P] [US2] Migrate glass_effect.css to Tailwind classes (backdrop-filter blur, border, box-shadow, transition) applied via component className
- [X] T060 [P] [US2] Migrate border_glow_effect.css to Tailwind classes (conic-gradient border, opacity transition on hover) applied via component className

**Checkpoint**: All 12 legacy CSS files converted to Tailwind utility classes; no CSS custom properties remain in migrated components; dark mode toggles via dark: modifier

## Phase 7: Polish & Cross-Cutting Concerns

**Purpose**: Improvements that affect multiple user stories

- [X] T061 [P] Run lint: npm run lint — no errors in migrated files, effect components, and CSS migration
- [X] T062 [P] Run build: npm run build — production build succeeds with Tailwind CSS processed
- [X] T063 [P] Run quickstart.md validation scenarios SC-001 through SC-009
- [X] T064 Code cleanup and refactoring per KISA code style (max indent level 3, shallow destructuring only, no monolithic blocks over 25-30 lines)

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3-5)**: All depend on Foundational phase completion
  - User stories can then proceed in parallel (if staffed)
  - Or sequentially in priority order (P1 → P2 → P3)
- **CSS Migration (Phase 6)**: Depends on Foundational phase completion - tailwind.config.js (T048) must complete before component styling tasks (T050-T060)
- **Polish (Phase 7)**: Depends on all desired user stories and CSS migration being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) - No dependencies on other stories. Components (T008-T011) must complete before pages (T012-T016). catalog.json (T005) must complete before ChromaGrid (T018).
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) - May integrate with US1 components but should be independently testable. Effects (T030-T036) must follow dependencies=[] constraint (no new external packages).
- **User Story 3 (P3)**: Can start after Foundational (Phase 2) - May integrate with US1/US2 but should be independently testable. Effect verification (T043) requires all 10 effect components from US1/US2 to be complete.
- **CSS Migration (Phase 6)**: T048 must complete first (theme extensions in tailwind.config.js), then T049-T060 can proceed in parallel (different files). Component styling tasks depend on US2 components already existing.

### Within Each User Story

- Foundational data (T005) before components and pages
- Components (T008-T011) before pages (T012-T016) in US1
- Core implementation before styling/accessibility in US2
- Story complete before moving to next priority
- Effect components must have dependencies=[] (no external packages) per data-model validation rules

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel (within Phase 2)
- Once Foundational phase completes, all user stories can start in parallel (if team capacity allows)
- Component tasks T008-T011 marked [P] can run in parallel (different files, no dependencies on each other)
- Effect tasks T018, T019 marked [P] can run in parallel (US1 effects)
- Effect tasks T030-T036 marked [P] can run in parallel (US2 effects)
- Comparison tasks T037-T041 marked [P] can run in parallel (different pages)
- CSS migration tasks T050-T060 marked [P] can run in parallel (different files, T048 must complete first)
- All Polish tasks marked [P] can run in parallel

## Parallel Example: CSS Migration Tasks

```bash
# Launch all CSS migration tasks together (after T048 completes):
Task: "Update src/components/Header.jsx with Tailwind classes from old/assets/css/header_style.css"
Task: "Update src/components/Footer.jsx with Tailwind classes from old/assets/css/footer.css"
Task: "Update src/components/Banner.jsx with Tailwind classes from old/assets/css/banner_style.css"
Task: "Update src/pages/Intro.jsx with Tailwind classes from old/assets/css/intro_style.css"
Task: "Update src/pages/Contact.jsx with Tailwind classes from old/assets/css/contact_style.css"
Task: "Update src/pages/MySkills.jsx with Tailwind classes from old/assets/css/my_skills_style.css"
Task: "Update src/pages/MyWorks.jsx with Tailwind classes from old/assets/css/my_works_style.css"
Task: "Update src/pages/MyResume.jsx with Tailwind classes from old/assets/css/my_resume_style.css"
Task: "Update src/components/ActivityBar.jsx with Tailwind classes from old/assets/css/activity_bar_style.css"
```

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo
4. Add User Story 3 → Test independently → Deploy/Demo
5. Add CSS Migration → Test independently → Deploy/Demo
6. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1 (content + ChromaGrid + FolderModal effects)
   - Developer B: User Story 2 (responsive styling + remaining 8 effects)
   - Developer C: User Story 3 (content verification + effect verification)
   - Developer D: CSS Migration (tailwind.config.js theme + component styling)
3. Stories complete and integrate independently

## Notes

- [P] tasks = different files, no dependencies on incomplete tasks
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- No test code tasks generated (tests not explicitly requested in feature specification)
- Effect components must import no external libraries (React, CSS, standard browser APIs only) per data-model dependencies=[] rule
- loaders.js is excluded from migration (obsolete in React; components render directly)
- Mouse-following effects (BorderGlow, ChromaGrid) degrade to static/default state on touch devices per data-model touchBehavior=static rule
- CSS custom properties become Tailwind theme extensions (no CSS variables remain in components)
- Google Fonts loaded via Tailwind font-source (no @import declarations remain)
- Dark mode uses Tailwind dark: modifier class strategy (no data-theme attribute selectors remain)
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
- All migrated work complies with the project constitution (React-only front end, Tailwind CSS, mobile-first responsive design, KISA code style, declarative testable components)
