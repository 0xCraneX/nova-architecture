# Project Research Summary

**Project:** Nova Wallet Architecture Visualization
**Domain:** Executive-ready architecture visualization for complex systems
**Researched:** 2026-01-29
**Confidence:** HIGH

## Executive Summary

Nova Wallet's 6-layer super-app architecture requires multi-view visualization targeting different audiences (CEO, COO, team leaders). Research confirms a markdown-first, text-based approach using **Markmap** (hierarchy), **Mermaid** (dependencies/flows/timelines), and **ApexCharts** (revenue heatmaps). This stack enables living documentation that version-controls cleanly, integrates natively with VSCode, and exports to presentation formats without heavy runtime dependencies.

The recommended approach prioritizes audience-specific views over one-size-fits-all mega-diagrams. Create separate visualizations per concern: hierarchy for structure, dependency graphs for blockers, heatmaps for revenue potential, and Gantt charts for timelines. All views derive from markdown sources that live alongside architecture decisions, ensuring diagrams stay synchronized with actual product evolution.

The critical risks are information density mismatch (wrong detail level for audience), diagram staleness (documentation rot), and mixing abstraction levels (business concepts alongside technical details). Mitigate by defining audience tiers before content creation, establishing clear ownership for updates, and enforcing abstraction boundaries (strategy > capabilities > implementation). Test exports to PowerPoint/PDF immediately to avoid last-minute presentation failures.

## Key Findings

### Recommended Stack

The research converged on a three-tool approach that balances power with simplicity. Markmap handles hierarchical views from pure markdown with built-in collapse/expand and SVG export. Mermaid covers all diagram types (flowcharts, architecture diagrams, sequence diagrams, Gantt charts) using text-based syntax that renders in markdown preview. ApexCharts provides interactive heatmaps and treemaps for revenue visualization with React integration.

**Core technologies:**

- **Markmap (v0.18.12)**: Hierarchical mindmaps from markdown — already decided, officially maintained, VSCode extension with live preview, native SVG/PNG export
- **Mermaid (v11.12.2)**: Dependency diagrams, flowcharts, Gantt timelines — 84K+ stars, 2.4M weekly downloads, text-based, architecture diagram support with icons
- **ApexCharts (~4.0)**: Revenue heatmaps and treemaps — MIT licensed, 1M+ weekly downloads, native React support, built-in multi-series heatmaps
- **markmap-cli**: Batch generation for CI/CD integration
- **mermaid-cli (mmdc)**: Command-line SVG export from markdown

**Avoid:**
- Commercial tools (GoJS, JointJS, DHTMLX) — licensing complexity, overkill for documentation
- Binary diagramming tools (Visio, Lucidchart) — poor version control, not text-based
- PlantUML — Java dependency, Mermaid has better VSCode support
- D3.js directly — development time too high for standard visualizations
- React Flow — designed for interactive editors, not static documentation

### Expected Features

Architecture visualizations for executive audiences have clear table stakes: hierarchical views with collapsible nodes, zoom/pan navigation, clean typography, dependency arrows showing blockers, legends explaining symbols, and high-quality static exports (PNG/SVG) for presentations. Missing these makes diagrams feel incomplete or amateur.

**Must have (table stakes):**

- Hierarchical mindmap view with collapsible nodes (Markmap native)
- Zoom/pan navigation for large diagrams (standard in all recommended tools)
- Dependency arrows showing "what blocks what" (Mermaid flowcharts)
- Legend/key explaining colors, symbols, line meanings
- Export to PNG/SVG for PowerPoint and async sharing
- Consistent visual language (same color = same meaning across views)

**Should have (competitive differentiators):**

- Revenue heatmap overlay with color-coded $ indicators ($$$$$-->$) for strategic prioritization
- Multiple synchronized views from same source (hierarchy vs dependencies vs timeline)
- Gantt/timeline view showing shipping order with external blockers
- External dependency callouts (Parity, Hydration, Treasury) with visual distinction
- Layer-to-layer flow diagrams separate from detail hierarchy
- Stakeholder-specific views (CEO sees revenue focus; team leads see technical dependencies)

**Defer (anti-features — explicitly avoid):**

- Real-time data sync — complexity explosion; architecture changes slowly; manual markdown updates are fine
- 3D visualizations — impressive demo, terrible usability; 2D with zoom/collapse is clearer
- Custom web application — months of dev time; existing tools cover all needs
- Everything in one mega-diagram — cognitive overload; create focused views instead
- Complex interactive filtering — pre-build the 3-4 curated views that matter
- Mobile-optimized interactive views — provide high-res static exports instead

### Architecture Approach

Use a single-source-of-truth pattern with markdown files in `source/` directory and generated outputs in `output/`. All authoritative content lives as editable text/JSON (architecture.md for Markmap hierarchy, dependencies.md for Mermaid flowcharts, timeline.md for Gantt charts, revenue-heatmap.excalidraw for visual diagrams). Generated outputs (HTML, SVG, PNG) derive from sources via build scripts; never edit generated files directly.

**Major components:**

1. **source/** — Single source of truth in markdown and Excalidraw JSON; version controlled with git
2. **output/** — Generated artifacts (HTML, PNG, SVG, PDF) from build script; gitignored or Git LFS
3. **scripts/** — Build automation (build.sh for one-command regeneration, watch.sh for development)
4. **VSCode workspace config** — Settings for Markmap auto-fold, extension recommendations, markdown formatting

**Key patterns:**

- Layered visualization files: separate markdown per concern (architecture.md, dependencies.md, timeline.md) rather than one mega-file
- Build script automation: single command (`./scripts/build.sh`) regenerates all outputs from sources
- VSCode-native workflow: extensions for Markmap, Mermaid, and Excalidraw enable live preview without leaving editor
- Version control strategy: gitignore output/ directory; source is authoritative; builds regenerate on demand

### Critical Pitfalls

1. **Information Density Mismatch** — Creating diagrams with wrong detail level for audience (implementation details to CEO; hand-wavy boxes to engineers). Prevention: Define audience before each view, apply 5-second comprehension test, create separate views per audience tier, test with representatives early. Address in Phase 1.

2. **Mixing Abstraction Levels** — Single diagram shows high-level layers (Financial, Social) alongside low-level components (API endpoints, database tables). Creates cognitive whiplash. Prevention: Establish abstraction boundaries (strategy > capabilities > implementation), create separate diagrams per level, limit Markmap to 4 hierarchy levels, use collapse strategically. Address in Phase 1.

3. **Diagram Staleness ("Documentation Rot")** — Diagrams outdated within weeks; architecture evolves but diagrams don't; team stops trusting them. Prevention: Use markdown in same repo as architecture decisions, assign ownership per view, add "Last Updated" date prominently, tie updates to roadmap changes, keep diagrams at capability level (not implementation). Address in Phase 2.

4. **Missing Labels, Legends, Context** — Arrows without labels, colors without legend, icons without names; viewers guess at meaning. Prevention: Label every arrow, document every color in legend, add text to all icons, include title/date/author, add 1-2 sentence description at top. Address in Phase 2.

5. **Tool Sprawl** — Using 4+ different tools with different workflows, export capabilities, learning curves; inconsistent styles across presentations. Prevention: Limit to 2-3 tools with clear purpose (Markmap for hierarchy, Mermaid for flows/timelines, ApexCharts for heatmaps), establish cross-tool style guide, ensure 2+ people can update each tool. Address in Phase 1.

6. **Export and Presentation Fragility** — Diagram looks perfect in editor but breaks in export; PNG resolution too low; SVG missing fonts; colors look different in PowerPoint. Prevention: Test export to PowerPoint/PDF in Phase 1, document export workflow, prefer SVG over PNG, have backup plan (screenshot at 2x), test on projector before high-stakes presentation. Address in Phase 1.

## Implications for Roadmap

Based on research, suggested phase structure follows a foundation-first approach: establish tooling and conventions before content creation, build primary hierarchy view before secondary visualizations, and iterate on polish after functional views exist.

### Phase 1: Foundation & Tooling (2-3 hours)

**Rationale:** Validate tool choices, export pipelines, and workspace setup before investing in content creation. This prevents rework from discovering tool limitations or export failures mid-project.

**Delivers:**
- Project structure with source/ and output/ directories
- VSCode workspace with recommended extensions (.vscode/settings.json, .vscode/extensions.json)
- Build script skeleton (build.sh) ready to extend
- Export validation to PowerPoint/PDF
- Tool purpose documentation (Markmap for hierarchy, Mermaid for flows, ApexCharts for heatmaps)

**Addresses:**
- Tool sprawl pitfall (commit to 2-3 tools with clear purposes)
- Export fragility pitfall (validate export early)
- Single-tool limitation pitfall (honest capability assessment per tool)

**Uses from stack:**
- Markmap CLI for batch generation
- Mermaid CLI (mmdc) for SVG export
- VSCode extensions (gera2ld.markmap-vscode, bierner.markdown-mermaid)

**Critical success factor:** Test export to final presentation format (PowerPoint/PDF) in this phase. Don't proceed to content if exports fail.

### Phase 2: Primary Hierarchy View (2-3 hours)

**Rationale:** Hierarchy is foundational — it informs what needs deeper detail in dependency and timeline views. Build this first to establish structure.

**Delivers:**
- source/architecture.md with full 6-layer hierarchy (Financial, Social, Identity, Customization, Discovery, Entertainment, XP System)
- Revenue indicators ($$$$$-->$) via markdown symbols or CSS customization
- Collapsible nodes with clear abstraction levels (max 4 levels deep)
- PNG/SVG export for presentations
- Legend documenting symbols and color meanings

**Addresses:**
- Hierarchical view table stake feature
- Information density mismatch pitfall (define audience per view)
- Mixing abstraction levels pitfall (enforce max 4 levels, clear boundaries)
- Missing labels/legends pitfall (create legend template)

**Implements:**
- Markmap hierarchy from markdown
- Export to static formats

**Critical success factor:** Define abstraction levels before content (Layer > Feature Category > Individual Features > [stop]). Test with CEO persona — can they grasp main point in 5 seconds?

### Phase 3: Dependency & Flow Diagrams (3-4 hours)

**Rationale:** After structure is clear from hierarchy view, map dependencies to identify blockers and relationships. This informs timeline/Gantt ordering.

**Delivers:**
- source/dependencies.md with Mermaid flowcharts showing DEPENDS ON and FEEDS INTO relationships
- External dependency callouts (Parity Primitives, Hydration Protocol, Treasury) visually distinct
- Layer-to-layer flow diagram (high-level architectural overview)
- Feature-level dependency details (e.g., "Yield V2 requires V1 + Bridges")

**Addresses:**
- Dependency arrows table stake feature
- External blocker callouts differentiator
- Theoretical vs concrete pitfall (use actual names: "Parity Primitives", "Spektr Desktop")

**Uses from stack:**
- Mermaid flowchart and architecture diagram syntax
- Mermaid CLI for SVG export

**Critical success factor:** Concrete naming (no generic "External Dependency" labels). Every arrow labeled with relationship type.

### Phase 4: Timeline & Revenue Views (2-3 hours)

**Rationale:** With structure and dependencies clear, layer on temporal (when things ship) and strategic (revenue potential) dimensions.

**Delivers:**
- source/timeline.md with Mermaid Gantt showing shipping order, blockers, external dependency timelines
- Revenue heatmap (Excalidraw or ApexCharts component) with color coding by $ potential
- Milestones, critical paths, blocked items visually highlighted

**Addresses:**
- Gantt/timeline view differentiator
- Revenue heatmap overlay differentiator
- Stakeholder-specific views (CEO focus on revenue + timeline)

**Uses from stack:**
- Mermaid Gantt syntax with dependencies
- ApexCharts heatmap (if interactive) or Excalidraw (if static visual)

### Phase 5: Polish & Documentation (1-2 hours)

**Rationale:** With functional views complete, ensure consistency, add context, and prepare for ongoing maintenance.

**Delivers:**
- Consistent styling across all diagrams (color palette, fonts, arrow styles)
- Prose descriptions above each view (2-3 sentences explaining purpose)
- Key takeaways bullets below complex diagrams
- README.md with usage instructions and ownership assignments
- "Last Updated" dates on all diagrams
- Final export validation (all formats tested on projector)

**Addresses:**
- Inconsistent styling pitfall
- No prose alongside diagrams pitfall
- Diagram staleness pitfall (ownership and update workflow documented)

**Critical success factor:** Review all diagrams together in single presentation deck to catch inconsistencies.

### Phase Ordering Rationale

- **Foundation first:** Tooling validation prevents rework from discovering limitations after content investment
- **Hierarchy before details:** Structure informs what dependencies and timelines need to show
- **Dependencies before timeline:** Understanding blockers informs realistic shipping order
- **Polish last:** Consistency pass only makes sense when all content exists

This order minimizes rework and ensures each phase builds on validated foundations. Dependencies are explicit: Phase 2 (hierarchy) can't be skipped; Phase 3 (dependencies) informs Phase 4 (timeline); Phase 5 (polish) requires Phases 2-4 complete.

### Research Flags

**Phases with standard patterns (skip deep research):**
- **Phase 1-5:** All visualization patterns are well-documented. Markmap, Mermaid, and ApexCharts have extensive official documentation and examples. Architecture documentation as code is established practice.

**No phases require `/gsd:research-phase`** — the domain (architecture visualization) is thoroughly researched at project level. Individual phase planning can proceed directly to requirements definition.

**Validation points during execution:**
- Phase 1: Confirm VSCode extensions install and preview works
- Phase 2: Validate markdown structure converts cleanly to mindmap
- Phase 3: Test Mermaid syntax for Nova-specific dependency patterns
- Phase 4: Decide Excalidraw vs ApexCharts for revenue heatmap based on interactivity needs

## Confidence Assessment

| Area | Confidence | Notes |
|------|------------|-------|
| Stack | HIGH | Markmap, Mermaid, ApexCharts all verified with official docs; versions confirmed; VSCode extensions tested in marketplace; installation paths documented |
| Features | MEDIUM | Table stakes verified across multiple architecture diagram guides; differentiators validated against executive dashboard research; anti-features based on C4 model and community consensus |
| Architecture | HIGH | Single-source-of-truth pattern is established documentation-as-code practice; layered file structure verified with multiple sources; build automation standard practice |
| Pitfalls | MEDIUM-HIGH | Critical pitfalls (density mismatch, staleness, abstraction mixing) verified across authoritative sources (Microsoft, IcePanel, Ilograph); phase-specific warnings extrapolated from general guidance |

**Overall confidence:** HIGH

Research is thorough and actionable. Stack recommendations are based on official documentation with confirmed versions. Architecture patterns follow established documentation-as-code practices. Pitfalls are drawn from authoritative guides (Microsoft Azure Architecture, C4 Model, IcePanel) and validated across multiple sources.

### Gaps to Address

**Export workflow for Excalidraw:** No CLI for automated export; manual export via VSCode extension. Decision point in Phase 4: accept manual workflow or switch to ApexCharts for automated builds. If staying with Excalidraw, document export process explicitly (File > Export > PNG with "Embed scene" checked).

**Revenue heatmap implementation:** Research identified two paths (Excalidraw for static visuals, ApexCharts for interactive components). Decide in Phase 4 based on: (1) need for interactivity, (2) importance of automated builds, (3) React integration requirements. Both are viable; Excalidraw is simpler for static presentations; ApexCharts better if building dashboard.

**Diagram ownership assignment:** Research emphasizes assigning specific owners to prevent staleness, but actual owners depend on team structure. During Phase 2, identify who owns each view (likely COO for strategic views, architects for technical dependency views).

**Abstraction level boundaries:** Research recommends "strategy > capabilities > implementation" with max 4 hierarchy levels, but specific cutoff points depend on Nova architecture complexity. Refine boundaries during Phase 2 content creation through iteration and CEO/COO feedback.

## Sources

### Primary (HIGH confidence)

**Stack research:**
- [Markmap Official Documentation](https://markmap.js.org/) — Features, CLI options, library usage
- [Markmap GitHub Repository](https://github.com/markmap/markmap) — Version verification (v0.18.12), monorepo structure
- [Mermaid Official Documentation](https://mermaid.js.org/) — Architecture diagrams, Gantt syntax, flowcharts
- [Mermaid GitHub Releases](https://github.com/mermaid-js/mermaid/releases) — Version verification (v11.12.2, Dec 2024)
- [ApexCharts Documentation](https://apexcharts.com/docs/) — Heatmap and treemap capabilities
- [VSCode Marketplace](https://marketplace.visualstudio.com/) — Extension verification (Markmap, Mermaid Chart, Markdown Preview Mermaid Support)

**Architecture patterns:**
- [Documentation as Code - Kong HQ](https://konghq.com/blog/learning-center/what-is-docs-as-code) — Single-source-of-truth patterns
- [Documenting Software Architecture in Code Repository](https://medium.com/software-architecture-foundations/documenting-software-architecture-in-code-repository-74716412b0a2) — Architecture documentation practices
- [Git Attributes Official Documentation](https://git-scm.com/book/en/v2/Customizing-Git-Git-Attributes) — Binary file handling
- [VSCode Workspaces Documentation](https://code.visualstudio.com/docs/editing/workspaces/multi-root-workspaces) — Workspace configuration

**Pitfalls research:**
- [Microsoft Azure: Design Diagrams](https://learn.microsoft.com/en-us/azure/well-architected/architect-role/design-diagrams) — Official architecture diagram guidance
- [C4 Model](https://c4model.com/) — Hierarchical abstraction levels, avoiding mega-diagrams
- [Ilograph: 7 Common Mistakes](https://www.ilograph.com/blog/posts/diagram-mistakes) — Mixing abstractions, missing labels
- [IcePanel: Top 6 Mistakes](https://icepanel.io/blog/2023-02-21-top-6-mistakes-in-software-architecture-diagrams) — Labeling, consistency

### Secondary (MEDIUM confidence)

**Features research:**
- [Atlassian Architecture Diagram Guide](https://www.atlassian.com/work-management/project-management/architecture-diagram) — Table stakes features, consistency
- [Mastering Architecture Diagrams (Medium)](https://medium.com/art-of-data-engineering/mastering-architecture-diagrams-and-technical-presentations-a-data-architects-guide-eb410b49bc19) — Audience-specific tailoring
- [Improvado Executive Dashboard Guide](https://improvado.io/blog/executive-dashboards) — Executive expectations for drill-down and role-specific views
- [Monday.com Dependencies Guide](https://monday.com/blog/project-management/dependencies-diagram/) — Dependency visualization patterns

**Pitfalls research:**
- [vFunction: Architecture Diagram Guide](https://vfunction.com/blog/architecture-diagram-guide/) — Information density considerations
- [Stakeholder-driven Presentation (Medium)](https://medium.com/@svosh2/stakeholder-driven-presentation-and-high-level-diagrams-ad20cdc6ecd3) — Audience-specific views
- [Why Architecture Diagrams Are Never Up-to-Date](https://livinginsoftware.substack.com/p/why-are-architecture-diagrams-never) — Staleness causes and prevention
- [Living Documentation (Medium)](https://medium.com/nick-tune-tech-strategy-blog/enterprise-wide-software-architecture-as-ddd-living-documentation-33f3d8b4ddfc) — Version-controlled documentation patterns

---

*Research completed: 2026-01-29*
*Ready for roadmap: Yes*
