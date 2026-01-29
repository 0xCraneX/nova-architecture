# Nova Architecture Visualizer

## What This Is

A multi-view visualization system for Nova Wallet's super-app architecture. Transforms the strategic architecture document into interactive, collapsible visualizations that can be used from internal planning through CEO presentations to team leader alignment. Built on Markmap (for hierarchies) and Excalidraw/Mermaid (for flows and diagrams).

## Core Value

Make Nova's complex 6-layer architecture understandable at a glance, with the ability to drill down into any section. Different views reveal different insights (structure, dependencies, revenue, timeline).

## Requirements

### Validated

(None yet — ship to validate)

### Active

- [ ] Full hierarchy mindmap showing all 6 layers + XP system + core wallet
- [ ] High-level dependency diagram (layer-to-layer relationships)
- [ ] Detailed dependency diagram (feature-level DEPENDS ON/FEEDS INTO)
- [ ] Revenue heatmap with visual emphasis on $ potential ($$$$$→$)
- [ ] Timeline/roadmap view showing shipping order and blockers
- [ ] All visualizations updatable via markdown editing
- [ ] Collapsible/zoomable interaction where possible
- [ ] Export capability for presentations (PNG/SVG/PDF)

### Out of Scope

- Real-time data integration (manual updates are fine) — complexity vs value
- Custom web application — using existing tools (Markmap, Excalidraw, Mermaid)
- Mobile-optimized views — desktop/presentation focus
- Version history/diffing — git handles this

## Context

**Source data:** `nova-2.0-architecture.txt` - comprehensive strategic document covering:
- 6 main layers: Financial, Social, Identity, Customization, Discovery, Entertainment
- Cross-cutting XP System
- Core Wallet foundation
- B2B/Secondary products (Spektr, Telenova, Vault)
- Infrastructure & Analytics
- External dependencies (Parity, Hydration, Treasury)
- Revenue potential mapping ($$$$$→$)
- Dependency relationships (DEPENDS ON, FEEDS INTO)

**Tools available:**
- Markmap VSCode extension (installed) - markdown → collapsible mindmap
- Excalidraw - visual diagramming
- Mermaid - text-based diagrams (flowcharts, Gantt)

**Audience progression:**
1. COO + right-hand (internal strategy)
2. CEO presentation
3. Team leaders (broader alignment)

## Constraints

- **Tool**: Must work with Markmap (already installed in VSCode)
- **Format**: Markdown-based for easy editing and version control
- **Maintenance**: Living document — must be easy to update as architecture evolves

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Markmap for hierarchy | Already installed, markdown-native, collapsible | — Pending |
| Mermaid for dependency diagrams | Text-based, version-controllable, embeddable | — Pending |
| Excalidraw for heatmap | Visual flexibility for color-coding revenue | — Pending |
| Multiple specialized views vs one mega-diagram | Different audiences need different insights | — Pending |

---
*Last updated: 2026-01-29 after initialization*
