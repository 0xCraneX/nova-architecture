# Phase 02: Primary Hierarchy View - Research

**Researched:** 2026-01-29
**Domain:** Markmap hierarchy rendering with custom color coding
**Confidence:** HIGH

## Summary

Phase 2 transforms Nova's 6-layer architecture (Financial, Social, Identity, Customization, Discovery, Entertainment, plus XP System and Core Wallet) from the existing `nova-2.0-architecture.txt` into an interactive, collapsible Markmap mindmap. The architecture source contains ~540 lines of structured content with clear layer boundaries, sub-features, revenue indicators, and dependency annotations.

Markmap supports the required features through frontmatter configuration: `colorFreezeLevel` locks branch colors at a specified depth (ideal for layer-level color coding), `initialExpandLevel` controls which nodes are collapsed on load, and `color` accepts an array of custom colors. For content beyond Markdown's 6 heading levels, nested bullet lists provide unlimited depth. Inline HTML (`<span style="color:X">`) enables per-node text styling for special annotations.

**Primary recommendation:** Structure the markdown with each main layer as H2 (`## Financial Layer`), feature categories as H3 (`### DeFi Corner`), and individual features as nested bullet lists. Use frontmatter `colorFreezeLevel: 2` to lock colors at the layer level, with a custom 8-color palette matching the 8 top-level sections.

## Standard Stack

### Core

| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| markmap-cli | latest | Generate HTML from markdown | Already validated in Phase 1, produces interactive HTML |
| markmap-lib | 0.18.x | Core transformation library | Parses markdown, extracts hierarchy |
| markmap-view | 0.18.x | Rendering engine | D3-based SVG rendering with zoom/pan/collapse |

### Supporting

| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| d3.schemeCategory10 | built-in | Default color palette | Fallback if custom colors not specified |
| markmap-vscode | latest | Live preview | Development workflow, already configured |

### Alternatives Considered

| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| markmap frontmatter colors | Custom CSS via extraCss | More control but requires hosting CSS file |
| HTML `<span>` for colors | Markdown syntax only | Cleaner but no per-node styling |
| Headings only | Nested lists | Lists allow >6 levels deep |

**Installation:** Already complete from Phase 1
```bash
npm install -g markmap-cli
```

## Architecture Patterns

### Recommended Markdown Structure

```
source/
├── nova-architecture.md      # Primary 6-layer hierarchy (Phase 2 deliverable)
├── test-hierarchy.md         # Existing test file
└── test-dependencies.md      # Existing test file
```

### Pattern 1: Layer-Level Color Freezing

**What:** Use `colorFreezeLevel: 2` to assign consistent colors to each top-level layer, with all children inheriting parent color.

**When to use:** Multi-layer architectures where layer identity matters more than individual feature distinction.

**Example:**
```yaml
---
markmap:
  colorFreezeLevel: 2
  color:
    - "#e74c3c"  # Financial Layer - Red (money)
    - "#3498db"  # Social Layer - Blue (communication)
    - "#9b59b6"  # Identity Layer - Purple (personal)
    - "#1abc9c"  # Customization Layer - Teal (creative)
    - "#f39c12"  # Discovery Layer - Orange (exploration)
    - "#e91e63"  # Entertainment Layer - Pink (fun)
    - "#2ecc71"  # XP System - Green (growth)
    - "#34495e"  # Core Wallet - Dark gray (foundation)
---
# Nova 2.0 Architecture

## Financial Layer
### DeFi Corner
- Swaps [LIVE]
- Lending/Borrow UI [NEW]
```

**Source:** [Markmap JSON Options Documentation](https://markmap.js.org/docs/json-options)

### Pattern 2: Heading + List Hybrid for Deep Hierarchy

**What:** Use H1-H3 for major sections, nested bullet lists for detail levels.

**When to use:** Content exceeds 4 logical levels (Nova has: Layer > Category > Feature > Sub-feature > Details).

**Example:**
```markdown
## Financial Layer
### DeFi Corner
- Swaps [LIVE]
  - Current: ~$2.1M volume/month
  - Revenue: Hydration referral fees
  - Potential: Batch fee addition
- Yield Optimizer V1 [PLANNED]
  - What: Intelligence layer for optimal yields
  - Revenue: Performance fee
  - BLOCKED BY: Swaps + Lending + LP
```

**Rationale:** Markdown allows 6 heading levels, but markmap handles nested lists to arbitrary depth. Nova content naturally fits 5-6 levels, so hybrid approach works well.

### Pattern 3: Inline Status Annotations

**What:** Use consistent markers for feature status and revenue potential.

**When to use:** Content has mixed states (LIVE, PLANNED, BLOCKED) and value tiers ($-$$$$$).

**Example:**
```markdown
- Swaps <span style="color:#27ae60">[LIVE]</span> <span style="color:#f1c40f">$$$</span>
- Lending UI <span style="color:#3498db">[NEW]</span> <span style="color:#f1c40f">$$$</span>
- Real-Money Prediction <span style="color:#e74c3c">[BLOCKED]</span> <span style="color:#f1c40f">$$$$$</span>
```

**Tradeoff:** Adds visual noise to source markdown but provides rich visual context in rendered mindmap.

**Source:** [Markmap GitHub Discussion #105](https://github.com/markmap/markmap/discussions/105)

### Pattern 4: Controlled Initial Collapse

**What:** Use `initialExpandLevel` to show appropriate detail on load.

**When to use:** Large hierarchies where full expansion overwhelms the viewer.

**Example:**
```yaml
---
markmap:
  initialExpandLevel: 2
---
```

**Values:**
- `1` = Show only top-level (root + first children)
- `2` = Show root + first two levels (recommended for overview)
- `3` = Show more detail (good for team leads)
- `-1` = Show everything expanded (default)

**Source:** [Markmap IMarkmapJSONOptions](https://markmap.js.org/api/interfaces/markmap-view.IMarkmapJSONOptions.html)

### Anti-Patterns to Avoid

- **Heading-only hierarchy:** Don't use `#` through `######` for 6+ level content; lists are unlimited.
- **No color strategy:** Without `colorFreezeLevel`, siblings get different colors, creating visual chaos.
- **Hardcoded HTML everywhere:** Reserve inline `<span>` styling for key annotations, not structural coloring.
- **Editing generated HTML:** Always modify `source/*.md`, never `output/*.html`.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Branch coloring | Custom CSS injection per node | `colorFreezeLevel` + `color` array | Built-in, tested, documented |
| Collapse control | JavaScript to collapse nodes | `initialExpandLevel` frontmatter | Native option, works offline |
| Status badges | Image files for [LIVE]/[NEW] | Inline `<span>` with color | Simpler, no asset management |
| Revenue indicators | Custom icons | Text symbols ($, $$, $$$) + color | Universally understood, no setup |

**Key insight:** Markmap's frontmatter options cover 90% of customization needs. The remaining 10% (per-node branch colors) requires API-level customization, which is overkill for this documentation project.

## Common Pitfalls

### Pitfall 1: Color Array Length Mismatch

**What goes wrong:** Defining fewer colors than top-level branches causes color cycling (branch 9 reuses color 1).

**Why it happens:** The `color` array is consumed sequentially; extras cycle back to start.

**How to avoid:** Count top-level branches (Nova has 8: Financial, Social, Identity, Customization, Discovery, Entertainment, XP, Core Wallet) and provide exactly 8 colors.

**Warning signs:** Two unrelated sections share the same color.

### Pitfall 2: Inconsistent Heading Levels

**What goes wrong:** Skipping heading levels (H2 to H4) creates unexpected hierarchy jumps.

**Why it happens:** Markdown allows it; markmap interprets it as intended structure.

**How to avoid:** Always use sequential heading levels (H1, H2, H3, not H1, H3).

**Warning signs:** Visual tree shows unexpected parent-child relationships.

### Pitfall 3: Windows Line Endings in Frontmatter

**What goes wrong:** YAML frontmatter not parsed correctly on Windows.

**Why it happens:** CRLF line endings can confuse frontmatter parsing.

**How to avoid:** Configure editor to use LF line endings for markdown files (VSCode setting: `"files.eol": "\n"`).

**Warning signs:** Frontmatter options (colors, collapse level) ignored despite correct syntax.

**Source:** [markmap-vscode Issue #41](https://github.com/markmap/markmap-vscode/issues/41)

### Pitfall 4: Information Density Mismatch

**What goes wrong:** CEO presentation has too much technical detail; team leads miss dependency information.

**Why it happens:** Single file serves multiple audiences.

**How to avoid:** Use `initialExpandLevel` to control default view; document which levels suit which audience.

**Warning signs:** Stakeholders ask "can you zoom out?" or "where's the detail?"

### Pitfall 5: No Legend for Color Meanings

**What goes wrong:** Viewers can't interpret what colors represent.

**Why it happens:** Color meaning is obvious to creator, not viewers.

**How to avoid:** Include legend in a dedicated section at bottom of mindmap, or as separate document.

**Warning signs:** "What does purple mean?" questions.

## Code Examples

### Complete Frontmatter Configuration

```yaml
---
markmap:
  colorFreezeLevel: 2
  initialExpandLevel: 2
  maxWidth: 300
  color:
    - "#e74c3c"  # Financial - Red
    - "#3498db"  # Social - Blue
    - "#9b59b6"  # Identity - Purple
    - "#1abc9c"  # Customization - Teal
    - "#f39c12"  # Discovery - Orange
    - "#e91e63"  # Entertainment - Pink
    - "#2ecc71"  # XP System - Green
    - "#34495e"  # Core Wallet - Dark Gray
---
```

**Source:** [Markmap JSON Options](https://markmap.js.org/docs/json-options)

### Layer Structure Template

```markdown
# Nova 2.0 Super App Architecture

## Financial Layer
> Revenue engine. Where the money comes from.

### DeFi Corner
- Swaps [LIVE] $$$
  - Current: ~$2.1M volume/month
  - Revenue: Hydration referral fees
- Lending/Borrow UI [NEW] $$$
  - BLOCKED BY: Hydration lending launch
- LP Provision UI [NEW] $$
  - Question: Do mobile users want to LP?

### Staking [LIVE] $$$
- DOT/KSM Staking
  - Current: 3M+ DOT in nomination pools
  - Zero-fee = key differentiator
- Parachain Staking [LIVE] $
  - Multiple networks supported
  - Needs cost review

### Prediction Markets
- Nova Shots F2P [LIVE] - Cost Center
  - 21k wallets, 89% repeat rate
  - FEEDS INTO: All monetizable features
- Nova Shots Real-Money [PLANNED] $$$$$
  - BLOCKED BY: Legal structure
```

### Inline Styling for Annotations

```markdown
- Yield V2 <span style="background-color:#27ae60;color:white;padding:0 4px;border-radius:3px">$$$$$</span>
- Identity Layer <span style="color:#9b59b6;font-style:italic">[~6 months out]</span>
- Analytics <span style="color:#e74c3c;font-weight:bold">BLOCKED</span>
```

**Source:** [Markmap GitHub Discussion #105](https://github.com/markmap/markmap/discussions/105)

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| `depth` parameter | `initialExpandLevel` | Markmap 0.15+ | New frontmatter key name |
| Custom CSS injection | `colorFreezeLevel` + `color` | Markmap 0.16+ | Built-in color control |
| External JS hacks | `extraJs`/`extraCss` options | Markmap 0.17+ | Cleaner customization |

**Deprecated/outdated:**
- `depth` parameter: Use `initialExpandLevel` instead
- Global CSS files: Use frontmatter `extraCss` for per-file customization

## Open Questions

1. **SVG/PNG Export from CLI**
   - What we know: markmap-cli only outputs HTML; no native SVG/PNG export
   - What's unclear: Whether we need static exports for presentations
   - Recommendation: Use browser "Save as PDF" or screenshot at 2x resolution; evaluate markmap-mcp-server if automated export becomes critical

2. **Per-Node Branch Colors**
   - What we know: Frontmatter colors apply at branch level, not per-node
   - What's unclear: Whether we need different colors for status ([LIVE] vs [BLOCKED])
   - Recommendation: Use text color via `<span>` for status; branch colors for layer identity

3. **Audience-Specific Views**
   - What we know: `initialExpandLevel` controls default collapse
   - What's unclear: Whether to create multiple files (CEO-view.md, team-view.md) or single file with different default levels
   - Recommendation: Start with single file, evaluate need for audience-specific variants in Phase 5 polish

## Sources

### Primary (HIGH confidence)
- [Markmap JSON Options](https://markmap.js.org/docs/json-options) - Frontmatter configuration, color options, initialExpandLevel
- [Markmap FAQ](https://markmap.js.org/docs/faq) - 6-level heading limit, list workaround
- [Markmap IMarkmapJSONOptions API](https://markmap.js.org/api/interfaces/markmap-view.IMarkmapJSONOptions.html) - Complete options interface
- [markmap-cli Documentation](https://markmap.js.org/docs/packages--markmap-cli) - CLI flags and usage

### Secondary (MEDIUM confidence)
- [GitHub Discussion #105](https://github.com/markmap/markmap/discussions/105) - Custom colors and icons, inline HTML workarounds
- [GitHub Discussion #123](https://github.com/markmap/markmap/discussions/123) - Available customization options
- [markmap-vscode Issue #41](https://github.com/markmap/markmap-vscode/issues/41) - Windows CRLF frontmatter issue

### Tertiary (LOW confidence)
- [Enterprise Architecture Diagrams Best Practice](https://www.avolutionsoftware.com/news/enterprise-architecture-best-practice-diagrams/) - Color coding conventions
- [C4 Model](https://c4model.com/) - Hierarchical abstraction, legend requirements

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH - Markmap validated in Phase 1, options documented officially
- Architecture: HIGH - Frontmatter patterns verified with official docs and GitHub discussions
- Pitfalls: MEDIUM-HIGH - Windows CRLF issue confirmed via GitHub issue; others derived from documentation

**Research date:** 2026-01-29
**Valid until:** 2026-03-01 (Markmap is stable; patterns unlikely to change)
