# Feature Landscape: Architecture Visualization

**Domain:** Architecture visualization tools for complex systems (6-layer super-app with dependencies, revenue mapping, external blockers)
**Researched:** 2026-01-29
**Audience:** CEO, COO, Team Leaders
**Overall Confidence:** MEDIUM (verified with official docs and multiple sources)

---

## Table Stakes

Features users expect. Missing = product feels incomplete or unusable for executive presentations.

| Feature | Why Expected | Complexity | Notes |
|---------|--------------|------------|-------|
| **Hierarchical view (mindmap)** | Shows structure at a glance; executives expect to see "the big picture" | Low | Markmap handles this natively from markdown |
| **Collapsible nodes** | 6 layers + subitems = overwhelming if always expanded; must zoom to relevant section | Low | Built into Markmap |
| **Zoom/pan navigation** | Large diagrams need exploration without losing context | Low | Standard in most visualization libraries |
| **Clean, readable typography** | Executives judge professionalism by presentation quality | Low | Default fonts usually adequate; may need minor CSS |
| **Export to static image (PNG/SVG)** | Presentations, documents, async sharing require non-interactive formats | Low | Markmap supports PNG/SVG export |
| **Dependency arrows** | "What blocks what" is critical for roadmap discussions | Medium | Requires Mermaid flowchart or dedicated diagram; Markmap doesn't do this |
| **Legend/key** | New viewers need to understand symbols, colors, line meanings | Low | Manual addition; often overlooked |
| **Consistent visual language** | Same color = same meaning across all views; prevents confusion | Low | Design discipline, not technical complexity |
| **Mobile-friendly static export** | CEOs review materials on phones/tablets | Low | PNG export solves this; interactive views are desktop-only |

### Table Stakes Rationale

These features represent what any C-suite audience expects when reviewing architecture diagrams. Research from [Mastering Architecture Diagrams](https://medium.com/art-of-data-engineering/mastering-architecture-diagrams-and-technical-presentations-a-data-architects-guide-eb410b49bc19) emphasizes that executives prefer high-level visuals with the ability to drill down, while [Atlassian's architecture diagram guide](https://www.atlassian.com/work-management/project-management/architecture-diagram) notes that using standard notations and maintaining consistency across diagrams is fundamental for clear communication.

---

## Differentiators

Features that set the visualization apart. Not expected, but impressive when present.

| Feature | Value Proposition | Complexity | Notes |
|---------|-------------------|------------|-------|
| **Revenue heatmap overlay** | Visual emphasis on $ potential ($$$$$-->$) makes strategic priorities obvious | Medium | Color-coded nodes by revenue; Markmap supports custom CSS, Excalidraw for standalone |
| **Multiple synchronized views** | Same data, different lenses (hierarchy vs dependencies vs timeline) | High | Requires coordinated data model; markdown source generates multiple outputs |
| **Blocker/dependency highlighting** | Red visual treatment for blocked items catches attention immediately | Low | Custom CSS for nodes with "BLOCKED" or external dependencies |
| **Interactive filtering** | Show only Financial layer, or only $$$+ items | High | Not native to Markmap; would require custom JS or separate filtered views |
| **Gantt/timeline view** | Shipping order with blockers visualized temporally | Medium | Mermaid Gantt or dedicated tool; separate from hierarchy view |
| **External dependency callouts** | Visually distinct treatment for Parity, Hydration, Treasury dependencies | Low | Icon or color coding; CSS-achievable |
| **Layer-to-layer flow diagram** | High-level "how data/value flows between layers" separate from hierarchy | Medium | Mermaid flowchart; architectural overview distinct from detail |
| **Click-to-navigate** | Click a node in high-level view, jump to detail in another view | High | Requires custom tooling; HTML anchors work for basic linking |
| **Stakeholder-specific views** | CEO sees revenue focus; team leads see technical dependencies | Medium | Multiple markdown files with different emphasis; not dynamic |
| **Animation for presentations** | Progressive reveal of layers during live presentations | Medium | PowerPoint/Keynote for actual presentation; static exports for async |

### Differentiator Rationale

Research from [Improvado's executive dashboard guide](https://improvado.io/blog/executive-dashboards) emphasizes that executives value drill-down capabilities and role-specific views. The C4 model ([c4model.com](https://c4model.com/)) advocates for multiple abstraction levels organized hierarchically. Revenue heatmaps draw from business visualization patterns documented by [heatmap.com](https://www.heatmap.com/) which shows "revenue tied to every pixel" as transformative for decision-making.

---

## Anti-Features

Features to explicitly NOT build. Common mistakes in this domain.

| Anti-Feature | Why Avoid | What to Do Instead |
|--------------|-----------|-------------------|
| **Real-time data sync** | Complexity explosion; architecture changes slowly; manual updates are fine | Update markdown when architecture changes; version with git |
| **3D visualizations** | Impressive demo, terrible usability; harder to read, no added insight | 2D with clear layers; depth comes from zoom/collapse, not literal depth |
| **Custom web application** | Months of dev time for marginal gain over existing tools | Markmap + Mermaid + Excalidraw cover all needs |
| **Everything in one mega-diagram** | Cognitive overload; no one can absorb 6 layers + dependencies + revenue + timeline simultaneously | Multiple focused views: hierarchy, dependencies, revenue, timeline |
| **Complex interactive filtering** | High effort, rarely used; executives want curated views, not tools | Pre-build the 3-4 views that matter; let viewers collapse/expand |
| **Animated transitions** | Motion sickness, distraction, professionalism concerns | Snap transitions; let content speak |
| **Dark mode variations** | Nice-to-have that delays shipping; exports should work on any background | Light mode only initially; white backgrounds for printability |
| **Collaborative editing** | Git handles versioning; real-time collab adds complexity without value for strategic docs | Single author (COO/architect) maintains source; others consume views |
| **Mobile-optimized interactive views** | Scope creep; desktop/presentation is the use case | Provide high-res static exports for mobile review |
| **Version diffing UI** | Git diff on markdown is sufficient; visual diff is complex | Use git history; regenerate views when source changes |

### Anti-Feature Rationale

[Ilograph's blog on diagram mistakes](https://www.ilograph.com/blog/posts/diagram-mistakes) warns against mixing abstraction levels and creating diagrams that try to show everything at once. The PROJECT.md explicitly marks real-time data integration and mobile optimization as out of scope. The C4 model's success comes from its layered approach - not a single diagram that contains everything.

---

## Feature Dependencies

```
Core Infrastructure
    |
    v
[Markdown Source] --> nova-2.0-architecture.txt
    |
    +----> [Markmap Hierarchy View] (standalone, no dependencies)
    |           |
    |           +----> PNG/SVG Export (depends on hierarchy)
    |
    +----> [Mermaid Dependency Diagram] (depends on extracted relationships)
    |           |
    |           +----> PNG/SVG Export (depends on diagram)
    |
    +----> [Mermaid Gantt/Timeline] (depends on extracted timeline data)
    |           |
    |           +----> PNG/SVG Export (depends on gantt)
    |
    +----> [Revenue Heatmap] (Excalidraw or custom CSS)
                |
                +----> PNG/SVG Export (depends on heatmap)

Legend:
- Hierarchy view: Foundation - build first
- Other views: Can be built in parallel after hierarchy exists
- Exports: Trivial once views exist
```

### Critical Path

1. **Hierarchy mindmap** (foundational - no dependencies)
2. **Dependency diagram** (can start immediately, different tool)
3. **Revenue heatmap** (can start immediately, different tool)
4. **Timeline/Gantt** (can start immediately, different tool)
5. **Exports** (last - trivial once views exist)

---

## MVP Recommendation

For MVP, prioritize these features to deliver value quickly:

### Phase 1: Immediate Value (1-2 hours)
1. **Full hierarchy mindmap** - All 6 layers visible, collapsible (Markmap)
2. **Revenue visual indicators** - Color or emoji markers for $$$$$ to $ (CSS customization)
3. **PNG export** - For async sharing with CEO

### Phase 2: Dependency Clarity (2-3 hours)
4. **Layer-to-layer flow diagram** - High-level Mermaid showing how layers connect
5. **Detailed dependency diagram** - Feature-level BLOCKED BY / FEEDS INTO relationships
6. **External blocker callouts** - Parity, Hydration, Treasury visually distinct

### Phase 3: Timeline & Polish (2-3 hours)
7. **Gantt timeline** - Shipping order with blockers (Mermaid Gantt)
8. **Legend/key** - Document what colors and icons mean
9. **Multiple static exports** - One for hierarchy, one for dependencies, one for timeline

### Defer to Post-MVP
- **Interactive filtering** - Pre-curated views are sufficient
- **Click-to-navigate between views** - Manual navigation is fine
- **Animation/progressive reveal** - PowerPoint handles this for live presentations
- **Stakeholder-specific variants** - Start with one comprehensive view, specialize later

---

## View Types Needed for Nova Architecture

Based on the project context, these specific visualization types are required:

### 1. Hierarchy Mindmap (Markmap)
**Purpose:** Show structure - "What does Nova consist of?"
**Content:**
- 6 main layers (Financial, Social, Identity, Customization, Discovery, Entertainment)
- Cross-cutting XP System
- Core Wallet foundation
- B2B products (Spektr, Telenova, Vault)
- Infrastructure & Analytics

**Markmap Strengths:** Native markdown, collapsible, zoomable, VSCode integration

### 2. Dependency Graph (Mermaid Flowchart)
**Purpose:** Show blockers - "What blocks what?"
**Content:**
- DEPENDS ON relationships (red)
- FEEDS INTO relationships (blue/green)
- External dependencies highlighted (Parity, Hydration, Treasury)

**Key Relationships from Architecture Doc:**
```
Yield V1 --> requires --> Swaps + Lending + LP
Yield V2 --> requires --> V1 + Bridges
Cosmetics value --> requires --> Social Layer
Token-gated groups --> requires --> Identity Layer
Real-money prediction --> blocked by --> Legal structure
Advertising optimization --> requires --> Analytics
```

### 3. Revenue Heatmap (Excalidraw or CSS-enhanced Markmap)
**Purpose:** Show money - "Where's the revenue potential?"
**Visual Treatment:**
- $$$$$ ($1M+): Bold red/gold, largest
- $$$$ ($200k-1M): Orange
- $$$ ($50-200k): Yellow
- $$ ($10-50k): Light green
- $ (<$10k): Gray/muted

### 4. Timeline/Roadmap (Mermaid Gantt)
**Purpose:** Show shipping order - "When does what ship?"
**Content:**
- LIVE features (already shipped)
- PLANNED features (with dependencies)
- BLOCKED items (with blocker identified)
- External dependency timelines (Parity Primitives ~6 months)

---

## Executive-Ready Checklist

What makes visualizations "executive-ready" based on research:

### Visual Quality
- [ ] Clean, professional typography
- [ ] Consistent color scheme (company colors or neutral)
- [ ] Adequate whitespace (not cluttered)
- [ ] High-resolution exports (min 2x for Retina displays)

### Content Quality
- [ ] Clear title on every view
- [ ] Legend explaining all symbols/colors
- [ ] Date of last update visible
- [ ] Source document referenced

### Cognitive Load
- [ ] No more than 7 items visible at any level without expanding
- [ ] Progressive disclosure (collapse to summary, expand for detail)
- [ ] Most important items (revenue drivers, blockers) visually emphasized

### Stakeholder Fit
- [ ] CEO: Revenue focus, strategic blockers, timeline
- [ ] COO: Full detail, all dependencies, operational view
- [ ] Team Leads: Their layer expanded, connections to other layers shown

---

## Sources

**HIGH Confidence (Official Documentation):**
- [Markmap Official](https://markmap.js.org/) - Feature capabilities, markdown syntax
- [Mermaid Official Docs](https://mermaid.js.org/) - Architecture diagrams, Gantt syntax
- [C4 Model](https://c4model.com/) - Hierarchical abstraction levels

**MEDIUM Confidence (Verified with Multiple Sources):**
- [Atlassian Architecture Diagram Guide](https://www.atlassian.com/work-management/project-management/architecture-diagram) - Best practices, consistency
- [Mastering Architecture Diagrams](https://medium.com/art-of-data-engineering/mastering-architecture-diagrams-and-technical-presentations-a-data-architects-guide-eb410b49bc19) - Audience-specific tailoring
- [Improvado Executive Dashboard Guide](https://improvado.io/blog/executive-dashboards) - Executive expectations, drill-down patterns
- [Monday.com Dependencies Guide](https://monday.com/blog/project-management/dependencies-diagram/) - Dependency visualization patterns

**LOW Confidence (Single Source, Unverified):**
- [Ilograph Diagram Mistakes](https://www.ilograph.com/blog/posts/diagram-mistakes) - Anti-patterns (single source but well-reasoned)
- [Heatmap.com](https://www.heatmap.com/) - Revenue heatmap patterns (commercial context)
