# Roadmap: Nova Architecture Visualizer

**Created:** 2026-01-29
**Depth:** Standard
**Phases:** 6 (includes 1 inserted)
**Coverage:** 16/16 requirements mapped

## Overview

This roadmap delivers a multi-view visualization system for Nova Wallet's 6-layer super-app architecture. Phases progress from tooling validation through specialized views (hierarchy, dependencies, revenue) to final polish. Each phase builds on validated foundations and delivers observable, verifiable capabilities.

## Phases

### Phase 1: Foundation & Tooling

**Goal:** Validate tool stack and establish project infrastructure before content creation.

**Dependencies:** None (first phase)

**Requirements:**
- CORE-02: All visualizations updatable via markdown editing
- CORE-03: Works within VSCode (Markmap extension)
- CORE-04: Version controlled in git

**Success Criteria:**
1. User can open source markdown in VSCode and see live Markmap preview
2. User can edit markdown and see changes reflected immediately in preview
3. User can run build script to generate output files from source
4. Project is git-initialized with appropriate .gitignore for outputs

**Rationale:** Research identified export fragility and tool sprawl as critical pitfalls. Validating the complete workflow (edit -> preview -> export) before investing in content prevents rework from discovering limitations mid-project.

**Plans:** 2 plans

Plans:
- [x] 01-01-PLAN.md - Project structure, test content, and build script
- [x] 01-02-PLAN.md - Workflow verification checkpoint

---

### Phase 2: Primary Hierarchy View

**Goal:** Render Nova's full 6-layer architecture as an interactive, collapsible mindmap.

**Dependencies:** Phase 1 (tooling must be validated)

**Requirements:**
- HIER-01: Full 6-layer structure rendered as collapsible mindmap
- HIER-02: Custom color coding by layer (Financial, Social, Identity, etc.)
- HIER-03: All sublayers expandable/collapsible in Markmap
- HIER-04: Source file is editable markdown for easy updates

**Success Criteria:**
1. User can view complete Nova architecture (Financial, Social, Identity, Customization, Discovery, Entertainment, XP System, Core Wallet) in single mindmap
2. User can expand/collapse any node to drill down or simplify view
3. User can identify layer type at a glance via consistent color coding
4. User can edit source markdown to add/modify features and see changes in mindmap

**Rationale:** Hierarchy is foundational - it establishes the structure that dependency and revenue views will reference. Research recommends max 4 hierarchy levels with clear abstraction boundaries.

**Plans:** 1 plan

Plans:
- [x] 02-01-PLAN.md - Transform nova-2.0-architecture.txt to Markmap markdown with 8-color layer coding

---

### Phase 3: Dependency & Flow Diagrams

**Goal:** Visualize all DEPENDS ON and FEEDS INTO relationships using Mermaid diagrams.

**Dependencies:** Phase 2 (hierarchy establishes feature inventory)

**Requirements:**
- DEP-01: High-level overview showing layer-to-layer relationships
- DEP-02: Feature-level detail showing all DEPENDS ON relationships
- DEP-03: Feature-level detail showing all FEEDS INTO relationships
- DEP-04: Blocker highlighting (visual emphasis on blocked items)
- DEP-05: Mermaid-based for version control and text editing

**Success Criteria:**
1. User can see which layers depend on other layers at a glance (high-level view)
2. User can trace any blocked feature to its blockers (e.g., Yield V1 -> Swaps + Lending + LP)
3. User can identify external dependencies visually distinct from internal ones (Parity Primitives, Hydration)
4. User can find what a feature enables by viewing its FEEDS INTO relationships
5. User can edit dependency markdown and regenerate diagrams without specialized tools

**Rationale:** Dependencies inform timeline and reveal blockers. This view is critical for CEO/COO planning discussions. Research emphasizes concrete naming (actual feature names, not generic labels) and labeled arrows.

**Plans:** 2 plans

Plans:
- [x] 03-01-PLAN.md - Layer dependency overview + DEPENDS ON blocker diagram
- [x] 03-02-PLAN.md - FEEDS INTO enabler diagram + build script Mermaid support

---

### Phase 3.1: Interactive Dependency Explorer (PIVOTED)

**Goal:** Create a clean, professional Excalidraw diagram combining hierarchy and dependencies in a single visual.

**Dependencies:** Phase 3 (uses hierarchy and dependency data)

**Requirements:**
- INT-01: Single file visualization (Excalidraw format, exportable to SVG/PNG)
- INT-02: All 8 layers visually grouped with their features
- INT-03: DEPENDS ON / BLOCKED BY relationships shown as arrows
- INT-04: FEEDS INTO relationships shown as arrows
- INT-05: Clear visual distinction by status (live/blocked/planned/external)

**Success Criteria:**
1. User can open Excalidraw file and see full architecture at a glance
2. User can see which features are blocked and by what (red arrows to blockers)
3. User can see value flows (green arrows showing FEEDS INTO)
4. Layers are visually grouped and color-coded
5. Blocked features visually distinct (red), external dependencies visually distinct (gray/dashed)

**Rationale:** Cytoscape.js layout algorithms produced messy results. Excalidraw provides full control over positioning, clean professional aesthetic, and easy updates via Claude. Better for CEO/COO presentations.

**Plans:** 2 plans

Plans:
- [x] 03.1-01-PLAN.md - Cytoscape.js interactive explorer
- [x] 03.1-02-PLAN.md - Filter toggle controls
- [x] 03.1-03-PLAN.md - Excalidraw tree diagrams
- [x] 03.1-04-PLAN.md - User verification checkpoint

---

### Phase 4: Revenue Visualization

**Goal:** Display revenue potential hierarchy with visual emphasis from $$$$$ to $.

**Dependencies:** Phase 2 (uses hierarchy structure), Phase 3 (uses blocker information)

**Requirements:**
- REV-01: Color-coded emphasis from $$$$$ (hot) to $ (cool)
- REV-02: Summary table ranking features by revenue potential
- REV-03: Visual distinction between live, planned, and blocked features

**Success Criteria:**
1. User can immediately identify highest-revenue opportunities (Yield V2, Real-Money Predictions) by color intensity
2. User can scan revenue summary table to see features ranked by $ potential
3. User can distinguish live revenue features from planned ones at a glance
4. User can identify which high-revenue features are blocked and by what

**Rationale:** Revenue view is strategic - CEO/COO use this to prioritize investment. Research recommends heatmap overlay or treemap. This phase integrates hierarchy (what exists) with dependencies (what's blocked) into a prioritization view.

**Plans:** 2 plans

Plans:
- [x] 04-01-PLAN.md - Revenue data attributes + heatmap styling + toggle filter (REV-01, REV-03)
- [x] 04-02-PLAN.md - Revenue summary table + verification checkpoint (REV-02)

---

### Phase 5: Polish & Export

**Goal:** Significantly improve Cytoscape explorer visual quality to Figma/FigJam-level aesthetics, add feature descriptions, and implement presentation-ready exports.

**Dependencies:** Phases 2, 3, 4 (all content must exist before polish pass)

**Requirements:**
- CORE-01: Export capability for presentations (PNG/SVG)

**Success Criteria:**
1. User can export any visualization to PNG or SVG via documented process
2. User can open exports in PowerPoint/Keynote without quality degradation
3. User can find legend explaining all colors, symbols, and line types
4. User can see "Last Updated" date on all diagrams

**Rationale:** Polish pass makes sense only after all content exists. Research warns about export fragility (works in editor but breaks in export) and inconsistent styling across views. This phase validates the complete presentation workflow.

**Plans:** 3 plans

Plans:
- [x] 05-01-PLAN.md - Visual overhaul + feature descriptions + timestamp
- [x] 05-02-PLAN.md - PNG/SVG export buttons + Playwright automation + verification
- [x] 05-03-PLAN.md - Full subcategory depth matching Markmap hierarchy

---

## Progress

| Phase | Name | Status | Requirements |
|-------|------|--------|--------------|
| 1 | Foundation & Tooling | Complete | CORE-02, CORE-03, CORE-04 |
| 2 | Primary Hierarchy View | Complete | HIER-01, HIER-02, HIER-03, HIER-04 |
| 3 | Dependency & Flow Diagrams | Complete | DEP-01, DEP-02, DEP-03, DEP-04, DEP-05 |
| 3.1 | Interactive Dependency Explorer | Complete | INT-01, INT-02, INT-03, INT-04, INT-05 |
| 4 | Revenue Visualization | Complete | REV-01, REV-02, REV-03 |
| 5 | Polish & Export | Complete | CORE-01 |

## Coverage Validation

**Total v1 requirements:** 16
**Mapped to phases:** 16
**Orphaned:** 0

| Requirement | Phase | Description |
|-------------|-------|-------------|
| HIER-01 | 2 | Full 6-layer structure as collapsible mindmap |
| HIER-02 | 2 | Custom color coding by layer |
| HIER-03 | 2 | All sublayers expandable/collapsible |
| HIER-04 | 2 | Source file is editable markdown |
| DEP-01 | 3 | High-level layer-to-layer relationships |
| DEP-02 | 3 | Feature-level DEPENDS ON relationships |
| DEP-03 | 3 | Feature-level FEEDS INTO relationships |
| DEP-04 | 3 | Blocker highlighting |
| DEP-05 | 3 | Mermaid-based for version control |
| INT-01 | 3.1 | Single file visualization (Excalidraw) |
| INT-02 | 3.1 | All 8 layers visually grouped |
| INT-03 | 3.1 | DEPENDS ON/BLOCKED BY shown as arrows |
| INT-04 | 3.1 | FEEDS INTO shown as arrows |
| INT-05 | 3.1 | Visual distinction by status |
| REV-01 | 4 | Color-coded emphasis $$$$$ to $ |
| REV-02 | 4 | Summary table ranking by revenue |
| REV-03 | 4 | Visual distinction live/planned/blocked |
| CORE-01 | 5 | Export capability PNG/SVG |
| CORE-02 | 1 | Updatable via markdown editing |
| CORE-03 | 1 | Works within VSCode |
| CORE-04 | 1 | Version controlled in git |

---
*Roadmap created: 2026-01-29*
*Phase 2 completed: 2026-01-29*
*Phase 3 completed: 2026-01-29*
*Phase 3.1 inserted: 2026-01-29 — Interactive Dependency Explorer*
*Phase 3.1 pivoted: 2026-01-29 — Cytoscape.js → Excalidraw (layout issues)*
*Phase 4 completed: 2026-01-29 — Revenue heatmap + summary table in Cytoscape*
*Phase 5 completed: 2026-01-30 — Export capabilities + multi-select + tabbed documentation*
*All phases complete! Ready for `/gsd:add-phase` or `/gsd:new-milestone`*
