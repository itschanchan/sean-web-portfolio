# Tasks: Page Arrangement

**Input**: Design documents from `/specs/003-page-arrangement/`

**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md

**Tests**: Not requested in feature specification — no test tasks included.

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US1, US2)
- Include exact file paths in descriptions

## Path Conventions

- **Single project**: `src/` at repository root
- Paths assume single project per plan.md structure

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 [P] Review design documents (plan.md, spec.md, research.md, data-model.md) to confirm implementation requirements
- [x] T002 [P] Verify package.json includes @mui/material and @mui/icons-material dependencies

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [x] T003 [P] Confirm React + Vite + Tailwind CSS build pipeline works with `npm run dev`
- [x] T004 [P] Confirm Material UI components can be imported alongside Tailwind CSS without build errors

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - View all portfolio pages as one continuous vertical page (Priority: P1) 🎯 MVP

**Goal**: Stack all five portfolio pages (Intro, MyWorks, MySkills, MyResume, Contact) vertically in a single continuous column, replacing the current single-page-at-a-time display.

**Independent Test**: Load the portfolio site and confirm all five page sections appear stacked vertically in order: Intro at top, then MyWorks, MySkills, MyResume, Contact — all visible in one continuous scroll.

### Implementation for User Story 1

- [x] T005 [P] [US1] Modify App.jsx to replace single-page activePage state switching with vertical column rendering all five page components in src/App.jsx
- [x] T006 [P] [US1] Add Material UI Box wrapper around the vertical page column for layout structure in src/App.jsx
- [x] T007 [US1] Apply Tailwind flex-col class to the main content container for vertical stacking in src/App.jsx
- [x] T008 [US1] Ensure all five page sections render in specified order: Intro, MyWorks, MySkills, MyResume, Contact in src/App.jsx
- [x] T009 [US1] Verify anchor links (#intro-container, #my-works, #my-skills, #my-resume, #contact-me-container) remain functional in vertical layout

**Checkpoint**: At this point, User Story 1 should be fully functional and testable independently — all five pages stacked vertically and scrollable.

---

## Phase 4: User Story 2 - Browse the portfolio without images (Priority: P2)

**Goal**: Remove all imported images from the page view so no image assets appear, while keeping all non-image content intact.

**Independent Test**: Scan the rendered page and confirm zero imported `` elements with `src` attributes appear anywhere in the portfolio view.

### Implementation for User Story 2

- [x] T010 [P] [US2] Remove <img src={work.project_image}> element from the MyWorks carousel in src/pages/MyWorks.jsx
- [x] T011 [US2] Verify no imported images remain in Intro.jsx, MySkills.jsx, MyResume.jsx, Contact.jsx (these use icon fonts or CSS graphics, not imported images)

**Checkpoint**: At this point, User Story 2 should be fully functional and testable independently — zero imported images in the page view.

---

## Phase 5: Polish & Cross-Cutting Concerns

**Purpose**: Improvements and validation that affect multiple user stories

- [x] T012 [P] Run `npm run lint` to verify code style compliance per KISA rules
- [x] T013 [P] Run `npm run build` to verify production build succeeds
- [x] T014 [P] Validate quickstart.md scenarios: vertical page order, zero imported images, responsive viewports (375px/768px/1280px), anchor link functionality
- [x] T015 [P] Confirm Material UI and Tailwind CSS are both documented in AGENTS.md

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion — BLOCKS all user stories
- **User Story 1 (Phase 3)**: Depends on Foundational phase completion — no dependencies on other stories
- **User Story 2 (Phase 4)**: Depends on Foundational phase completion — no dependencies on other stories (shares App.jsx with US1 but modifies different page components)
- **Polish (Phase 5)**: Depends on all desired user stories being complete

### User Story Dependencies

- **User Story 1 (P1)**: Can start after Foundational (Phase 2) — no dependencies on other stories; MVP scope
- **User Story 2 (P2)**: Can start after Foundational (Phase 2) — independently testable; modifies MyWorks.jsx primarily

### Within Each User Story

- Models/components before integration
- Core implementation before verification
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel (T001, T002)
- All Foundational tasks marked [P] can run in parallel (T003, T004)
- Once Foundational completes, User Story 1 and User Story 2 can start in parallel
- Within US1: T005, T006, T007 marked [P] can run in parallel (different concerns: structure, Material UI wrapper, Tailwind class)
- Within US2: T010 marked [P] can run independently
- All Polish tasks marked [P] can run in parallel (T012, T013, T014, T015)

---

## Parallel Example: User Story 1

```bash
# Launch parallel tasks for User Story 1:
Task: "Modify App.jsx to replace single-page activePage switching with vertical column rendering all five page components in src/App.jsx"
Task: "Add Material UI Box wrapper around the vertical page column for layout structure in src/App.jsx"
Task: "Apply Tailwind flex-col class to the main content container for vertical stacking in src/App.jsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational (CRITICAL — blocks all stories)
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test User Story 1 independently — all five pages stacked vertically, scrollable, anchor links working
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add User Story 1 → Test independently → Deploy/Demo (MVP!)
3. Add User Story 2 → Test independently → Deploy/Demo
4. Each story adds value without breaking previous stories

### Parallel Team Strategy

With multiple developers:

1. Team completes Setup + Foundational together
2. Once Foundational is done:
   - Developer A: User Story 1 (App.jsx layout changes)
   - Developer B: User Story 2 (MyWorks.jsx image removal)
3. Stories complete and integrate independently

---

## Notes

- [P] tasks = different files, no dependencies
- [Story] label maps task to specific user story for traceability
- Each user story should be independently completable and testable
- Commit after each task or logical group
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
- Material UI (`@mui/material`, `@mui/icons-material`) and Tailwind CSS are both used — documented in AGENTS.md per FR-007
