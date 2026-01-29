# Phase 03: Dependency & Flow Diagrams - Research

**Researched:** 2026-01-29
**Domain:** Mermaid flowchart diagrams for dependency visualization
**Confidence:** HIGH

## Summary

Phase 3 visualizes the dependency relationships extracted from the Nova 2.0 architecture using Mermaid flowchart diagrams. The source document contains explicit dependency annotations: DEPENDS ON (blockers), FEEDS INTO (enablers), BLOCKED BY (external blockers), REQUIRES (prerequisites), and ENABLES (downstream unlocks). These relationships span both internal features (Yield V1 depends on Swaps + Lending + LP) and external systems (Hydration, Parity Primitives).

Mermaid flowcharts support all required visualization features: directional graphs (TB/LR/BT/RL), subgraphs for layer grouping, multiple edge styles (solid for internal, dotted for external), node styling via classDef for blocker highlighting, and link labels for relationship types. The VSCode extension `bierner.markdown-mermaid` is already configured in the project and supports Mermaid 11.12.0 with live preview.

The key architectural decision is creating multiple focused diagrams rather than one complex mega-diagram: (1) high-level layer-to-layer overview, (2) detailed DEPENDS ON relationships, (3) detailed FEEDS INTO relationships. This separation supports different audiences (executives see overview, team leads see detail) and keeps individual diagrams readable.

**Primary recommendation:** Create three Mermaid flowchart files in `source/`: `deps-overview.md` (layer-level), `deps-depends-on.md` (detailed blockers), `deps-feeds-into.md` (detailed enablers). Use consistent styling: red for blocked items, gray with dotted borders for external dependencies, solid arrows for internal relationships, dotted arrows for external. Include legend subgraphs in each diagram.

## Standard Stack

### Core

| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| Mermaid | 11.12.0 | Flowchart rendering | Industry standard, version control friendly, GitHub renders natively |
| @mermaid-js/mermaid-cli | latest | CLI export to SVG/PNG | Automated build pipeline, consistent output |
| bierner.markdown-mermaid | latest | VSCode live preview | Already configured in project, supports zoom/pan |

### Supporting

| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| ELK layout engine | optional | Complex diagram layout | Large diagrams with many crossing edges |
| dagre (default) | built-in | Standard layout | Most diagrams, simpler configuration |

### Alternatives Considered

| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| Mermaid flowchart | Mermaid architecture diagram | Architecture is newer (v11.1.0+), less mature, flowchart more established |
| Multiple .md files | Single file with multiple diagrams | Single file harder to navigate, update independently |
| SVG export | PNG export | SVG is scalable, editable, smaller file size; PNG for compatibility |
| ELK layout | dagre (default) | ELK better for complex diagrams but requires extra setup, not in all renderers |

**Installation:**
```bash
# CLI for build pipeline (if not installed)
npm install -g @mermaid-js/mermaid-cli

# Verify installation
mmdc --version
```

## Architecture Patterns

### Recommended File Structure

```
source/
+-- nova-architecture.md       # Primary hierarchy (Phase 2, existing)
+-- deps-overview.md           # High-level layer dependencies
+-- deps-depends-on.md         # Detailed DEPENDS ON relationships
+-- deps-feeds-into.md         # Detailed FEEDS INTO relationships
```

### Pattern 1: Layer-Level Dependency Overview

**What:** Abstract diagram showing which layers depend on which layers, without individual feature detail.

**When to use:** Executive presentations, understanding system structure at a glance.

**Example:**
```mermaid
---
config:
  theme: default
  flowchart:
    curve: basis
---
flowchart TB
    subgraph legend[Legend]
        L1[Internal Dependency]
        L2[External Dependency]:::external
        L1 --> L2
        L1 -.-> L2
    end

    subgraph external[External Systems]
        Hydration([Hydration]):::external
        Parity([Parity Primitives]):::external
    end

    Financial[Financial Layer]
    Social[Social Layer]
    Identity[Identity Layer]
    Customization[Customization Layer]

    Financial -.-> Hydration
    Social -.-> Parity
    Identity -.-> Parity
    Customization --> Social

    classDef external fill:#f5f5f5,stroke:#999,stroke-dasharray: 5 5
```

**Source:** [Mermaid Flowchart Syntax](https://mermaid.js.org/syntax/flowchart.html)

### Pattern 2: DEPENDS ON Detail View (Blockers)

**What:** Feature-level diagram showing what blocks what, with blocked items highlighted.

**When to use:** Sprint planning, identifying critical path, understanding blockers.

**Example:**
```mermaid
flowchart LR
    subgraph Financial[Financial Layer]
        Swaps[Swaps]
        Lending[Lending]:::blocked
        LP[LP Provision]
        YieldV1[Yield V1]:::blocked
        YieldV2[Yield V2]:::blocked
    end

    subgraph External
        Hydration([Hydration]):::external
    end

    YieldV1 -->|REQUIRES| Swaps
    YieldV1 -->|REQUIRES| Lending
    YieldV1 -->|REQUIRES| LP
    YieldV2 -->|REQUIRES| YieldV1

    Lending -.->|BLOCKED BY| Hydration
    Swaps -.-> Hydration
    LP -.-> Hydration
    YieldV1 -.-> Hydration

    classDef blocked fill:#ffcccc,stroke:#e74c3c,stroke-width:2px
    classDef external fill:#f5f5f5,stroke:#999,stroke-dasharray: 5 5
```

### Pattern 3: FEEDS INTO Detail View (Enablers)

**What:** Feature-level diagram showing what enables what, following the value flow.

**When to use:** Understanding feature value chains, prioritization decisions.

**Example:**
```mermaid
flowchart LR
    subgraph Financial[Financial Layer]
        NovaShotsF2P[Nova Shots F2P]
        PaymentRails[Payment Rails]
    end

    subgraph Social[Social Layer]
        Chat[Chat]
        Contacts[Contacts]
        SocialPayments[Social Payments]
    end

    subgraph Customization[Customization Layer]
        Themes[Themes]
        Stickers[Stickers]
    end

    NovaShotsF2P -->|FEEDS INTO| All[All Monetizable Features]
    PaymentRails -->|FEEDS INTO| Social
    Chat --> SocialPayments
    Contacts --> SocialPayments
    Social -->|ENABLES| Customization

    classDef enabler fill:#d4edda,stroke:#27ae60,stroke-width:2px
    class NovaShotsF2P,PaymentRails enabler
```

### Pattern 4: Bidirectional Relationships with Labels

**What:** Show both directions of relationships when features have mutual dependencies.

**When to use:** Complex interdependencies where A enables B but B also depends on A.

**Example:**
```mermaid
flowchart LR
    A[Feature A] <-->|mutual| B[Feature B]
    C[Feature C] -->|DEPENDS ON| A
    A -->|ENABLES| D[Feature D]
```

### Pattern 5: Subgraph Organization by Layer

**What:** Use subgraphs to visually group features by their architectural layer.

**When to use:** All dependency diagrams to maintain layer context.

**Example:**
```mermaid
flowchart TB
    subgraph Financial[Financial Layer]
        direction LR
        Swaps
        Lending
        LP
    end

    subgraph Social[Social Layer]
        direction LR
        Chat
        Contacts
    end

    Financial --> Social
```

### Anti-Patterns to Avoid

- **Mega-diagram with all relationships:** Creates visual chaos, hard to update, impossible to present. Split into focused views.
- **No legend:** Viewers won't understand what dotted vs solid lines mean, what colors represent.
- **Inconsistent edge direction:** Pick a convention (arrows point from depender to dependency OR from enabler to enabled) and stick to it.
- **Hardcoded colors in nodes:** Use `classDef` for reusable, maintainable styling.
- **Mixing DEPENDS ON and FEEDS INTO in same diagram:** These are inverse relationships with different semantic meaning; keep separate.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Arrow styling | Inline SVG manipulation | `linkStyle` directive | Mermaid handles edge rendering |
| Node highlighting | Custom CSS injection | `classDef` + `class` | Built-in, works across renderers |
| External system indication | Special node shapes | `([text])` stadium shape + `classDef external` | Convention is visually distinct |
| Layout optimization | Manual node positioning | `direction` in subgraphs, consider ELK for complex | Layout engines solve this |
| Relationship extraction | Manual listing | Parse from source/nova-architecture.md | Single source of truth |

**Key insight:** The dependency data already exists in structured form in `source/nova-architecture.md`. Extract relationships programmatically or manually into Mermaid syntax. Don't maintain duplicate data sources.

## Common Pitfalls

### Pitfall 1: Circular Dependency in Layout

**What goes wrong:** Defining `A --> B --> C --> A` causes layout engine confusion or cramped rendering.

**Why it happens:** Flowchart layout algorithms assume DAG (directed acyclic graph); cycles break assumptions.

**How to avoid:** For true circular dependencies, consider using `<-->` bidirectional arrow or restructure the diagram to show cycles as a separate subgraph.

**Warning signs:** Nodes overlap, edges cross unnecessarily, diagram looks "squished."

### Pitfall 2: Too Many Nodes in One Diagram

**What goes wrong:** Diagram becomes unreadable, edges cross constantly, text too small.

**Why it happens:** Trying to show every relationship in one view.

**How to avoid:** Split into overview (layer-level) and detail (feature-level per relationship type) diagrams. Rule of thumb: max 15-20 nodes per diagram.

**Warning signs:** Need to zoom out significantly to see whole diagram, can't read labels.

### Pitfall 3: Inconsistent Relationship Semantics

**What goes wrong:** Viewer confused about what arrows mean - do they point toward dependencies or away from them?

**Why it happens:** Different conventions in different diagrams, no legend.

**How to avoid:** Standardize: arrows point FROM depender TO dependency (X depends on Y means `X --> Y`). Document in legend.

**Warning signs:** Team asks "which way do the arrows go?"

### Pitfall 4: External Dependencies Indistinguishable

**What goes wrong:** External systems (Hydration, Parity Primitives) look the same as internal features.

**Why it happens:** Using same node style for everything.

**How to avoid:** Use stadium shape `([name])` for external, different fill color, dotted border via `classDef external`.

**Warning signs:** Viewer asks "is Hydration part of Nova?"

### Pitfall 5: Link Labels Cut Off or Overlap

**What goes wrong:** Relationship labels like "DEPENDS ON" overlap with edges or are truncated.

**Why it happens:** Default layout doesn't account for long labels; too many edges in small space.

**How to avoid:** Use short labels (abbreviations), increase `nodeSpacing` via config, or use link labels only for critical relationships.

**Warning signs:** Text illegible or overlapping.

### Pitfall 6: Mermaid Syntax in Markdown Code Block Not Rendering

**What goes wrong:** Triple backtick mermaid blocks show as text instead of diagram.

**Why it happens:** Missing VSCode extension, or using `.mmd` file extension without proper handling.

**How to avoid:** Use `.md` files with fenced code blocks; ensure `bierner.markdown-mermaid` extension is installed (already in project).

**Warning signs:** Raw mermaid text visible in preview.

## Code Examples

### Complete High-Level Overview Template

```markdown
# Nova Dependency Overview

## Layer Dependencies

```mermaid
---
config:
  theme: default
  flowchart:
    curve: basis
    nodeSpacing: 50
    rankSpacing: 60
---
flowchart TB
    %% Legend
    subgraph Legend
        direction LR
        int[Internal] --> dep[Dependency]
        ext[External]:::external -.-> target[Target]
    end

    %% External Systems
    subgraph External[External Dependencies]
        Hydration([Hydration]):::external
        Parity([Parity Primitives]):::external
        Legal([Legal Structure]):::external
    end

    %% Layers
    Financial[Financial Layer]
    Social[Social Layer]
    Identity[Identity Layer]
    Customization[Customization Layer]
    Discovery[Discovery Layer]
    Entertainment[Entertainment Layer]
    XP[XP System]
    Core[Core Wallet]

    %% Internal Dependencies
    Customization -->|value from| Social
    Entertainment --> XP

    %% External Dependencies
    Financial -.-> Hydration
    Social -.-> Parity
    Identity -.-> Parity
    Financial -.-> Legal

    %% Styling
    classDef external fill:#f5f5f5,stroke:#999,stroke-dasharray: 5 5
    classDef layer fill:#e3f2fd,stroke:#1976d2
    class Financial,Social,Identity,Customization,Discovery,Entertainment,XP,Core layer
```
```

**Source:** [Mermaid Flowchart Documentation](https://mermaid.js.org/syntax/flowchart.html)

### Blocked Feature Highlighting Template

```markdown
```mermaid
flowchart LR
    subgraph DeFi[DeFi Corner]
        Swaps[Swaps LIVE]:::live
        Lending[Lending NEW]:::blocked
        LP[LP Provision]
        YieldV1[Yield V1]:::blocked
        YieldV2[Yield V2]:::blocked
    end

    subgraph External
        Hydration([Hydration Timeline]):::external
    end

    YieldV1 -->|REQUIRES| Swaps
    YieldV1 -->|REQUIRES| Lending
    YieldV1 -->|REQUIRES| LP
    YieldV2 -->|REQUIRES| YieldV1
    YieldV2 -->|REQUIRES| Bridges

    Lending -.->|BLOCKED BY| Hydration

    classDef live fill:#d4edda,stroke:#27ae60
    classDef blocked fill:#ffcccc,stroke:#e74c3c,stroke-width:3px
    classDef external fill:#f5f5f5,stroke:#999,stroke-dasharray: 5 5
```
```

### FEEDS INTO Flow Template

```markdown
```mermaid
flowchart LR
    subgraph Prediction[Prediction Markets]
        NovaShotsF2P[Nova Shots F2P]:::feeder
    end

    subgraph Financial[Financial Layer]
        Swaps
        Lending
        Staking
    end

    subgraph Social[Social Layer]
        Chat
        Contacts
        SocialPayments[Social Payments]
    end

    NovaShotsF2P -->|user acquisition| Swaps
    NovaShotsF2P -->|user acquisition| Lending
    NovaShotsF2P -->|user acquisition| Staking
    NovaShotsF2P -->|user acquisition| Social

    Chat -->|ENABLES| SocialPayments
    Contacts -->|ENABLES| SocialPayments

    classDef feeder fill:#fff3cd,stroke:#ffc107,stroke-width:2px
```
```

### Mermaid CLI Export Command

```bash
# Export single diagram to SVG
npx mmdc -i source/deps-overview.md -o output/deps-overview.svg

# Export with custom theme
npx mmdc -i source/deps-depends-on.md -o output/deps-depends-on.svg -t default -b white

# Export to PNG (for presentations)
npx mmdc -i source/deps-feeds-into.md -o output/deps-feeds-into.png -w 1920 -H 1080
```

**Source:** [mermaid-cli GitHub](https://github.com/mermaid-js/mermaid-cli)

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| `graph` keyword | `flowchart` keyword | Mermaid 8.x | Flowchart has more features, subgraph direction |
| `dagre-d3` renderer | `dagre-wrapper` default | Mermaid 9.x | Better default layout |
| Manual edge styling | Edge IDs with `@` | Mermaid 11.0.0 | Can style edges by ID, not just index |
| Limited shapes | 30+ new shapes | Mermaid 11.3.0 | Document, database, process shapes available |
| No frontmatter config | YAML frontmatter | Mermaid 10.x | Configure directly in diagram file |

**Deprecated/outdated:**
- `graph` keyword: Use `flowchart` for new diagrams (more features, better subgraph handling)
- `dagre-d3` renderer: Use `dagre-wrapper` (default) or `elk` for complex diagrams
- Node IDs starting with `o` or `x`: Reserved for edge markers; avoid or quote

## Open Questions

1. **ELK Layout Requirement**
   - What we know: ELK provides better layout for complex diagrams; requires additional setup
   - What's unclear: Whether the dependency diagrams will be complex enough to warrant ELK
   - Recommendation: Start with dagre (default); evaluate ELK if diagrams become crowded with 20+ nodes

2. **Diagram Count vs. Comprehensiveness**
   - What we know: Three diagrams planned (overview, depends-on, feeds-into); could split further by layer
   - What's unclear: Whether per-layer diagrams would add value or fragment information
   - Recommendation: Start with three diagrams; add layer-specific views in Phase 5 polish if requested

3. **Build Script Integration**
   - What we know: Current build.ps1 handles markmap; mermaid-cli uses different command (mmdc)
   - What's unclear: Whether mermaid markdown should render in .md preview only or also export to standalone SVG
   - Recommendation: Support both - preview in markdown for development, SVG export for sharing/embedding

4. **Relationship Extraction Automation**
   - What we know: Dependencies are documented in nova-architecture.md with consistent markers
   - What's unclear: Whether manual extraction or scripted parsing is appropriate
   - Recommendation: Manual extraction for Phase 3 (only ~30-40 relationships); consider automation if architecture document grows significantly

## Sources

### Primary (HIGH confidence)

- [Mermaid Flowchart Syntax](https://mermaid.js.org/syntax/flowchart.html) - Complete syntax reference, node shapes, edge types, subgraphs
- [Mermaid Flowchart Config Schema](https://mermaid.js.org/config/schema-docs/config-defs-flowchart-diagram-config.html) - nodeSpacing, rankSpacing, curve, defaultRenderer
- [Mermaid Theme Configuration](https://mermaid.js.org/config/theming.html) - Built-in themes, themeVariables, base theme customization
- [mermaid-cli GitHub](https://github.com/mermaid-js/mermaid-cli) - CLI options, output formats, configuration

### Secondary (MEDIUM confidence)

- [Markdown Preview Mermaid Support](https://marketplace.visualstudio.com/items?itemName=bierner.markdown-mermaid) - VSCode extension features, Mermaid 11.12.0 support
- [GitHub Issue #391 - Subgraph Styling](https://github.com/mermaid-js/mermaid/issues/391) - classDef works on subgraphs (merged)
- [draw.io Mermaid ELK Blog](https://www.drawio.com/blog/mermaid-elk-layout) - ELK layout benefits for complex diagrams

### Tertiary (LOW confidence)

- [Gradle module-graph plugin](https://github.com/iurysza/module-graph) - Dependency visualization patterns (not Mermaid-specific but pattern reference)
- WebSearch results on dependency graph conventions - Arrow direction semantics vary by domain

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH - Mermaid is established, mermaid-cli documented, VSCode extension already configured
- Architecture patterns: HIGH - Flowchart syntax verified with official docs, classDef styling confirmed
- Pitfalls: MEDIUM-HIGH - Based on official docs and GitHub issues; layout complexity pitfalls from general diagramming experience

**Research date:** 2026-01-29
**Valid until:** 2026-03-01 (Mermaid stable; major syntax unlikely to change)
