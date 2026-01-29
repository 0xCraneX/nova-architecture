# Domain Pitfalls: Architecture Visualization

**Domain:** Architecture visualization for executive presentations (super-app with 6 layers, revenue mapping)
**Researched:** 2026-01-29
**Confidence:** MEDIUM-HIGH (verified across multiple authoritative sources)

---

## Critical Pitfalls

Mistakes that cause rewrites, wasted effort, or loss of stakeholder trust.

---

### Pitfall 1: Information Density Mismatch

**What goes wrong:** Creating diagrams with the wrong level of detail for the audience. Showing implementation details to the CEO, or showing only high-level boxes to engineers trying to understand dependencies.

**Why it happens:** Creators default to their own mental model. Technical people add technical detail; strategists keep things abstract. Neither validates with the actual audience first.

**Consequences:**
- CEO loses interest or confidence ("I don't understand what I'm looking at")
- Team leaders can't translate strategy to their work ("This doesn't tell me anything useful")
- Time wasted on diagrams nobody uses

**Warning signs:**
- Diagram takes more than 30 seconds to explain to its intended audience
- Stakeholder asks "but what does this actually mean?"
- Technical jargon in executive views; hand-wavy labels in engineering views

**Prevention:**
1. Define audience BEFORE creating each view
2. Apply the "5-second test": can audience grasp main point in 5 seconds?
3. Create separate views for different audiences (hierarchy view for CEOs, dependency view for engineers)
4. Test with one representative of each audience early

**Phase to address:** Phase 1 (Foundation) - define audience tiers and information needs before any diagrams

**Sources:** [Stakeholder-driven presentation](https://medium.com/@svosh2/stakeholder-driven-presentation-and-high-level-diagrams-ad20cdc6ecd3), [vFunction Architecture Guide](https://vfunction.com/blog/architecture-diagram-guide/)

---

### Pitfall 2: Mixing Abstraction Levels

**What goes wrong:** A single diagram shows high-level layers (Financial, Social) alongside low-level components (specific API endpoints, database tables). Creates cognitive whiplash.

**Why it happens:** The creator wants to show "everything" in one view. Markmap's hierarchical structure makes it tempting to keep drilling down indefinitely within a single map.

**Consequences:**
- Viewers lose the forest for the trees
- Diagram becomes unnavigable (too many nodes to expand/collapse meaningfully)
- Updates become painful (changing a low-level detail requires updating the master diagram)

**Warning signs:**
- More than 4 hierarchy levels in a single mindmap
- Mixing business concepts ("Discovery Layer") with technical artifacts ("PostgreSQL") at the same level
- Revenue annotations ($$$) next to API endpoints

**Prevention:**
1. Establish clear abstraction boundaries: Strategy (layers) > Capabilities (features) > Implementation (tech)
2. Create separate diagrams per level, linked via navigation
3. Use Markmap's collapse feature strategically: always show top 2 levels, collapse rest
4. Rule: If a node contains both business language AND technical language, it's too deep

**Phase to address:** Phase 1 (Foundation) - define abstraction levels and which tools serve which level

**Sources:** [Ilograph: 7 Common Mistakes](https://www.ilograph.com/blog/posts/diagram-mistakes), [IcePanel: Top 6 Mistakes](https://icepanel.io/blog/2023-02-21-top-6-mistakes-in-software-architecture-diagrams)

---

### Pitfall 3: Diagram Staleness ("Documentation Rot")

**What goes wrong:** Diagrams become outdated within weeks. Architecture evolves, but diagrams don't. Team stops trusting them; eventually stops looking at them.

**Why it happens:**
- Updating diagrams feels like separate work from "real" work
- No ownership assigned (everyone's job = nobody's job)
- Diagrams live in tools divorced from development workflow (Visio, Lucidchart cloud)

**Consequences:**
- Wrong decisions based on stale information
- CEO presentation shows architecture that no longer exists
- Diagram becomes artifact of historical curiosity, not living documentation

**Warning signs:**
- "When was this last updated?" is frequently asked
- Diagrams show features that were never built or were deprecated
- Discrepancy between diagram and team's verbal description of system

**Prevention:**
1. Use markdown-based diagrams (Markmap, Mermaid) in same repo as architecture decisions
2. Assign ownership: specific person responsible for each view
3. Add "Last Updated" date prominently on every diagram
4. Tie updates to decision points: roadmap change = diagram review
5. Keep diagrams at a level that doesn't change with every sprint (capabilities, not implementations)

**Phase to address:** Phase 2 (Structure) - establish update workflow alongside initial diagram creation

**Sources:** [Why Architecture Diagrams Are Never Up-to-Date](https://livinginsoftware.substack.com/p/why-are-architecture-diagrams-never), [Living Documentation via Medium](https://medium.com/nick-tune-tech-strategy-blog/enterprise-wide-software-architecture-as-ddd-living-documentation-33f3d8b4ddfc)

---

### Pitfall 4: Missing Labels, Legends, and Context

**What goes wrong:** Arrows without labels. Colors without legend. Icons without names. Viewers guess at meaning; different viewers guess differently.

**Why it happens:** Creator knows what everything means; assumes viewers will too. "It's obvious" is the most dangerous phrase in diagramming.

**Consequences:**
- Misinterpretation (arrow read as data flow when it means dependency)
- Arguments in meetings about what diagram "really shows"
- Diagram useless to anyone not present during creation

**Warning signs:**
- Any unlabeled line or arrow
- Colors used without accompanying legend
- Icons from cloud providers (AWS, Azure) without text labels
- Diagram requires verbal explanation to be understood

**Prevention:**
1. Every arrow gets a label (even if just "depends on" or "calls")
2. Every color has meaning documented in legend
3. Every icon has accompanying text name
4. Include title, date, and author on every diagram
5. Add 1-2 sentence description at top of each view

**Phase to address:** Phase 2 (Structure) - establish visual conventions as part of diagram templates

**Sources:** [IcePanel: Top 6 Mistakes](https://icepanel.io/blog/2023-02-21-top-6-mistakes-in-software-architecture-diagrams), [Ilograph: 7 Common Mistakes](https://www.ilograph.com/blog/posts/diagram-mistakes)

---

## Moderate Pitfalls

Mistakes that cause delays, confusion, or technical debt in visualization assets.

---

### Pitfall 5: Tool Sprawl

**What goes wrong:** Using Markmap for hierarchy, Excalidraw for one diagram, Mermaid for another, Draw.io for something else, PowerPoint for presentations. Each tool has different update workflows, export capabilities, and learning curves.

**Why it happens:** Each tool is "best" for one thing. Reasonable choices individually, chaotic collectively.

**Consequences:**
- Updates require switching between 4+ tools
- Inconsistent visual styles across presentations
- Knowledge fragmentation (only one person knows each tool)
- Export headaches (different formats, resolutions, behaviors)

**Warning signs:**
- "Which tool is that diagram in again?"
- Inconsistent styling between views in same presentation
- Single point of failure (only Maria knows Excalidraw)

**Prevention:**
1. Limit to 2-3 tools with clear purpose for each (e.g., Markmap for hierarchy, Mermaid for flows)
2. Establish style guide that works across tools (colors, fonts, naming conventions)
3. Document tool purposes and capabilities in PROJECT.md
4. Ensure at least 2 people can update each tool's diagrams

**Phase to address:** Phase 1 (Foundation) - commit to tool choices and document rationale

---

### Pitfall 6: Single-Tool Limitations

**What goes wrong:** Forcing everything into one tool. Using Markmap for dependency diagrams that need cycles. Using Mermaid for freeform revenue heatmaps. The result is awkward, limited, or ugly.

**Why it happens:** Opposite of tool sprawl — desire for simplicity leads to mismatched tool-task pairings.

**Consequences:**
- Diagrams that look wrong or are hard to read
- Workarounds that break when tool updates
- Giving up on needed views because "our tool can't do that"

**Warning signs:**
- Fighting the tool ("I wish I could...")
- Excessive manual positioning/hacking
- Abandoning useful views because "too hard"

**Prevention:**
1. Match tool to task: hierarchies (Markmap), flows/dependencies (Mermaid), freeform visual (Excalidraw)
2. Accept that 2-3 tools is the sweet spot
3. Document what each tool is good and bad at
4. Don't try to make Markmap do Mermaid's job or vice versa

**Phase to address:** Phase 1 (Foundation) - tool selection with honest capability assessment

---

### Pitfall 7: Export and Presentation Fragility

**What goes wrong:** Diagram looks perfect in editor but breaks in export. PNG resolution too low. SVG has missing fonts. PDF crops content. Colors look different in PowerPoint.

**Why it happens:** Export is treated as afterthought. Testing export to final presentation format happens too late.

**Consequences:**
- Last-minute scramble before CEO presentation
- Blurry images in important deck
- "Good enough" compromises that undermine professionalism

**Warning signs:**
- Export never tested until day before presentation
- "It looks fine on my machine" but not in projected meeting
- Manual screenshot because export doesn't work

**Prevention:**
1. Test export to final presentation format in Phase 1
2. Document export workflow (tool > format > resolution > embed method)
3. Prefer SVG over PNG where possible (scales cleanly)
4. Have a backup plan (screenshot at 2x zoom, manual recreation in PowerPoint)
5. Test on projector/screen-share before high-stakes presentation

**Phase to address:** Phase 1 (Foundation) - validate export pipeline before investing in content

**Sources:** [Microsoft Architecture Diagrams Guide](https://learn.microsoft.com/en-us/azure/well-architected/architect-role/design-diagrams)

---

### Pitfall 8: Theoretical Instead of Concrete

**What goes wrong:** Creating abstract "how a super-app could work" diagrams instead of "how Nova Wallet's architecture actually works." Generic boxes like "Authentication Service" instead of specific names.

**Why it happens:** Creators want diagrams to be reusable or avoid committing to specifics. Fear of being wrong.

**Consequences:**
- Diagrams don't help actual decision-making
- Team can't map diagram to real code/systems
- Looks like template pulled from the internet

**Warning signs:**
- Generic labels that could apply to any company
- No named services, APIs, or products
- Diagram could be used by competitor without modification

**Prevention:**
1. Use actual names: "Nova XP System" not "Gamification Layer"
2. Reference real products: "Spektr Desktop" not "Secondary Product"
3. Include specific dependencies: "Depends on Hydration Protocol" not "External Dependency"
4. Ask: "Would this diagram be useless to a competitor?" If no, it's too generic.

**Phase to address:** Phase 2 (Structure) - concrete naming conventions

**Sources:** [Ilograph: 7 Common Mistakes](https://www.ilograph.com/blog/posts/diagram-mistakes)

---

## Minor Pitfalls

Mistakes that cause annoyance but are quickly fixable.

---

### Pitfall 9: Over-Nesting in Markmap

**What goes wrong:** Hierarchies nested 6+ levels deep. Collapsing/expanding becomes tedious. The "map" becomes a narrow vertical tree.

**Prevention:**
- Limit to 4 levels in any single view
- Split deep hierarchies into linked sub-maps
- Use "..." notation for deliberately collapsed sections

**Phase to address:** Phase 2 (Structure) - hierarchy depth guidelines

---

### Pitfall 10: Inconsistent Styling

**What goes wrong:** Different colors, fonts, or arrow styles in different diagrams within the same presentation. Looks unprofessional; creates unconscious confusion.

**Prevention:**
- Define color palette upfront (5-7 colors max)
- Document styling rules in a simple guide
- Review all diagrams together before presentation

**Phase to address:** Phase 2 (Structure) - visual standards document

---

### Pitfall 11: No Prose Alongside Diagrams

**What goes wrong:** Diagram exists in isolation without explanatory text. Viewers must interpret meaning without context.

**Prevention:**
- Add 2-3 sentence overview above each diagram
- Include "Key Takeaways" bullets below
- For complex diagrams, add callouts explaining notable patterns

**Phase to address:** Phase 3 (Content) - content templates include prose sections

**Sources:** [Ilograph: 7 Common Mistakes](https://www.ilograph.com/blog/posts/diagram-mistakes)

---

## Phase-Specific Warnings

| Phase | Likely Pitfall | Mitigation |
|-------|----------------|------------|
| Phase 1: Foundation | Tool sprawl OR single-tool limitations | Commit to 2-3 tools with clear purposes; test export immediately |
| Phase 1: Foundation | Export fragility discovered late | Validate export to PowerPoint/PDF in first week |
| Phase 2: Structure | Mixing abstraction levels | Define level boundaries before content; review each view against criteria |
| Phase 2: Structure | Missing labels/legends | Create template with mandatory legend section |
| Phase 3: Content | Information density mismatch | Test each view with representative of target audience |
| Phase 3: Content | Theoretical instead of concrete | Review: would competitor find this useful? If yes, make it more specific |
| Phase 4: Polish | Inconsistent styling | Final styling pass across all diagrams together |
| Phase 4: Polish | No prose | Add overview and key takeaways to each diagram |
| Ongoing: Maintenance | Diagram staleness | Assign owners; tie updates to roadmap decisions; visible "last updated" dates |

---

## Nova-Specific Risk Assessment

Given the project context (6-layer super-app, CEO presentation, living document), the highest-risk pitfalls are:

1. **Information Density Mismatch** (Critical) - Multiple audiences (CEO, COO, team leaders) with very different needs from the same underlying content. Must create audience-specific views, not one-size-fits-all.

2. **Diagram Staleness** (Critical) - "Living document with frequent updates" means staleness risk is elevated. Markdown-based tools (Markmap, Mermaid) help but ownership and update triggers must be explicit.

3. **Mixing Abstraction Levels** (Critical) - 6 layers + XP system + B2B products + infrastructure is complex. Temptation to show everything at once will be strong. Resist.

4. **Export Fragility** (Moderate) - CEO presentation means export quality is non-negotiable. Test early.

5. **Tool Sprawl** (Moderate) - Three tools mentioned (Markmap, Excalidraw, Mermaid) is reasonable but at the edge. Clear purpose delineation essential.

---

## Sources

**HIGH confidence (official documentation, authoritative guides):**
- [Microsoft Azure: Design Diagrams](https://learn.microsoft.com/en-us/azure/well-architected/architect-role/design-diagrams)
- [Ilograph Blog: 7 Common Mistakes](https://www.ilograph.com/blog/posts/diagram-mistakes)
- [IcePanel: Top 6 Mistakes](https://icepanel.io/blog/2023-02-21-top-6-mistakes-in-software-architecture-diagrams)
- [Structurizr: Diagrams as Code](https://structurizr.com/)

**MEDIUM confidence (multiple credible sources agreeing):**
- [vFunction: Architecture Diagram Guide](https://vfunction.com/blog/architecture-diagram-guide/)
- [IcePanel: Pros and Cons of Diagram-as-Code](https://icepanel.io/blog/2025-02-05-the-pros-and-cons-of-diagram-as-code-for-software-architecture)
- [Stakeholder-driven presentation (Medium)](https://medium.com/@svosh2/stakeholder-driven-presentation-and-high-level-diagrams-ad20cdc6ecd3)
- [Living Documentation (Medium)](https://medium.com/nick-tune-tech-strategy-blog/enterprise-wide-software-architecture-as-ddd-living-documentation-33f3d8b4ddfc)
- [Why Architecture Diagrams Are Never Up-to-Date](https://livinginsoftware.substack.com/p/why-are-architecture-diagrams-never)

**LOW confidence (community wisdom, needing validation):**
- Markmap-specific limitations (limited official documentation on pitfalls)
