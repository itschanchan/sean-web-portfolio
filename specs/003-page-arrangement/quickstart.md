# Quickstart: Page Arrangement Validation

## Purpose

Runnable validation scenarios that prove the Page Arrangement feature works end-to-end: all five pages stack vertically in the specified order, all imported images are removed, and content remains readable across mobile, tablet, and desktop viewports.

## Prerequisites

- Repository cloned at `/media/itschanchan/Data/my-coding-projects/web-projects/sean-web-portfolio`
- Node.js and npm installed
- Dependencies installed (`npm install` completed)

## Setup

No additional setup required. The feature uses existing project dependencies (React, Vite, Tailwind CSS, and Material UI `@mui/material`/`@mui/icons-material`).

## Validation Scenarios

### Scenario 1: All five pages load stacked vertically in order

**Command**: `npm run dev` then open `http://localhost:5173` in a browser

**Steps**:
1. Load the portfolio site.
2. Observe the page content from top to bottom.

**Expected Outcome**:
- The Intro page appears at the top.
- Below Intro, the MyWorks page appears, followed by MySkills, MyResume, and Contact in that exact order.
- No page is repeated or skipped.
- All five page sections are visible in a single continuous vertical column (not switched one at a time).

### Scenario 2: Zero imported images appear in the page view

**Command**: Same as Scenario 1 (site already loaded)

**Steps**:
1. Inspect the rendered DOM for `` elements.
2. Check each page section (Intro, MyWorks, MySkills, MyResume, Contact).

**Expected Outcome**:
- No `` elements with `src` attributes pointing to image assets appear anywhere in the page view.
- Icon fonts (material-symbols-outlined spans) and CSS-drawn graphics (folder/cv shapes in MyResume) remain present — these are not imported images.

### Scenario 3: Content remains readable on mobile, tablet, and desktop viewports

**Command**: Same as Scenario 1; use browser device toolbar to set viewport widths

**Steps**:
1. Set viewport to 375px (mobile). Scroll through the full page.
2. Set viewport to 768px (tablet). Scroll through the full page.
3. Set viewport to 1280px (desktop). Scroll through the full page.

**Expected Outcome**:
- At each viewport, text remains readable and properly aligned.
- No horizontal scrolling is required.
- No elements overlap or overflow their containers.

### Scenario 4: Each page section remains reachable via its anchor link

**Command**: Same as Scenario 1

**Steps**:
1. Click an anchor link targeting each section (e.g., `#my-works`, `#my-skills`, `#my-resume`, `#contact-me-container`, `#intro-container`).
2. Verify the browser scrolls to the corresponding section.

**Expected Outcome**:
- Each anchor link scrolls the page to its target section.
- The target section's heading and content are visible after scrolling.

## References

- Feature specification: [spec.md](./spec.md)
- Data model: [data-model.md](./data-model.md)
- Implementation plan: [plan.md](./plan.md)

## Notes

- Do not include full implementation code here; implementation details belong in `tasks.md` and the implementation phase.
- This quickstart is a validation/run guide, not a test suite.
