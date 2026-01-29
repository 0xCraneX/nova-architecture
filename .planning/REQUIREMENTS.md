# Requirements: Nova Architecture Visualizer

**Defined:** 2026-01-29
**Core Value:** Make Nova's 6-layer architecture understandable at a glance with drill-down capability

## v1 Requirements

Requirements for initial release. Each maps to roadmap phases.

### Hierarchy View

- [ ] **HIER-01**: Full 6-layer structure rendered as collapsible mindmap
- [ ] **HIER-02**: Custom color coding by layer (Financial, Social, Identity, etc.)
- [ ] **HIER-03**: All sublayers expandable/collapsible in Markmap
- [ ] **HIER-04**: Source file is editable markdown for easy updates

### Dependency Diagrams

- [ ] **DEP-01**: High-level overview showing layer-to-layer relationships
- [ ] **DEP-02**: Feature-level detail showing all DEPENDS ON relationships
- [ ] **DEP-03**: Feature-level detail showing all FEEDS INTO relationships
- [ ] **DEP-04**: Blocker highlighting (visual emphasis on blocked items)
- [ ] **DEP-05**: Mermaid-based for version control and text editing

### Revenue Visualization

- [ ] **REV-01**: Color-coded emphasis from $$$$$ (hot) to $ (cool)
- [ ] **REV-02**: Summary table ranking features by revenue potential
- [ ] **REV-03**: Visual distinction between live, planned, and blocked features

### Core Infrastructure

- [ ] **CORE-01**: Export capability for presentations (PNG/SVG)
- [x] **CORE-02**: All visualizations updatable via markdown editing
- [x] **CORE-03**: Works within VSCode (Markmap extension)
- [x] **CORE-04**: Version controlled in git

## v2 Requirements

Deferred to future release. Tracked but not in current roadmap.

### Timeline/Roadmap View

- **TIME-01**: Shipping order visibility (what comes before what)
- **TIME-02**: Gantt-style timeline with dependencies
- **TIME-03**: Milestone markers

### Enhanced Interactivity

- **INT-01**: Interactive hover details for revenue items
- **INT-02**: Web-based viewer for non-VSCode users
- **INT-03**: Real-time collaboration features

## Out of Scope

Explicitly excluded. Documented to prevent scope creep.

| Feature | Reason |
|---------|--------|
| Timeline/Gantt chart | Vision document; timing will be discussed live |
| Real-time data integration | Manual updates are fine; complexity vs value |
| Custom web application | Using existing tools (Markmap, Mermaid) |
| Mobile-optimized views | Desktop/presentation focus |
| Automated sync with codebase | Architecture is conceptual, not code-derived |

## Traceability

Which phases cover which requirements. Updated during roadmap creation.

| Requirement | Phase | Status |
|-------------|-------|--------|
| HIER-01 | Phase 2 | Pending |
| HIER-02 | Phase 2 | Pending |
| HIER-03 | Phase 2 | Pending |
| HIER-04 | Phase 2 | Pending |
| DEP-01 | Phase 3 | Pending |
| DEP-02 | Phase 3 | Pending |
| DEP-03 | Phase 3 | Pending |
| DEP-04 | Phase 3 | Pending |
| DEP-05 | Phase 3 | Pending |
| REV-01 | Phase 4 | Pending |
| REV-02 | Phase 4 | Pending |
| REV-03 | Phase 4 | Pending |
| CORE-01 | Phase 5 | Pending |
| CORE-02 | Phase 1 | Complete |
| CORE-03 | Phase 1 | Complete |
| CORE-04 | Phase 1 | Complete |

**Coverage:**
- v1 requirements: 16 total
- Mapped to phases: 16
- Unmapped: 0

---
*Requirements defined: 2026-01-29*
*Last updated: 2026-01-29 after roadmap creation*
