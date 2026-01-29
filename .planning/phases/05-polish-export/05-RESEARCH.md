# Phase 5: Polish & Export - Research

**Researched:** 2026-01-29
**Domain:** Cytoscape.js Visual Design, Export Workflows, Executive Presentation Standards
**Confidence:** MEDIUM

## Summary

Phase 5 involves a significant visual overhaul of the Cytoscape.js interactive explorer to achieve Figma/FigJam-level aesthetics suitable for CEO/COO presentations. The research covers three primary domains: (1) Cytoscape.js styling capabilities and limitations, (2) professional color palettes and typography for executive presentations, and (3) export workflows for PNG/SVG output.

Key findings indicate that Cytoscape.js has extensive styling capabilities but lacks native shadow support. The export path should use the built-in `cy.png()` method for high-resolution PNG exports and the `cytoscape-svg` extension for SVG exports. For Figma/FigJam aesthetic, focus should be on: generous padding, rounded corners, a refined warm-neutral color palette, clear visual hierarchy through size differentiation, and proper typography with readable font sizes.

**Primary recommendation:** Implement a visual overhaul using Cytoscape.js native styling (larger nodes, 12-16px fonts, generous padding, refined color palette with warm neutrals), add feature descriptions to the info panel, create high-resolution exports via `cy.png()` with scale factor, and add SVG export via `cytoscape-svg` extension.

## Standard Stack

### Core (Already in Use)
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| Cytoscape.js | 3.33.0 | Graph visualization | Already implemented; extensive styling API |
| dagre | 0.7.4 | Hierarchical layout | Already implemented; LR tree layout |
| cytoscape-dagre | 2.5.0 | Layout integration | Already implemented |

### Supporting (New for Phase 5)
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| cytoscape-svg | latest | SVG export | When user needs vector export for presentations |
| Playwright | (existing) | Screenshot automation | High-resolution PNG export with deviceScaleFactor |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| cytoscape-svg | cy.png() only | PNG is raster; SVG needed for infinite scaling in presentations |
| Manual export | Playwright automation | Automation ensures consistent, high-quality exports |

**Installation:**
```bash
npm install cytoscape-svg
```

## Architecture Patterns

### Recommended Approach for Visual Overhaul

**Pattern: Layered Style System**

Organize styles into logical layers:
1. **Base styles** - Default node/edge appearance
2. **Type-specific styles** - Layer nodes vs feature nodes vs root
3. **Status styles** - live/blocked/planned/external
4. **Mode styles** - Revenue mode, highlight mode
5. **Interactive styles** - Hover, selected, faded states

```javascript
// Example: Layered style organization
style: [
  // 1. Base - all nodes
  { selector: 'node', style: { /* defaults */ } },

  // 2. Type-specific - more specific selectors override
  { selector: 'node[?isLayer]', style: { /* layer styling */ } },
  { selector: 'node[layer]', style: { /* feature nodes */ } },

  // 3. Status - applied on top of type
  { selector: 'node[status="live"]', style: { /* live colors */ } },

  // 4. Mode - toggleable via classes
  { selector: 'node.revenue-mode', style: { /* revenue colors */ } },

  // 5. Interactive - highest priority
  { selector: 'node.highlighted', style: { /* highlight */ } }
]
```

### Pattern: Info Panel Expansion

For feature descriptions, expand the existing info panel:

```javascript
// Add description to node data
{ data: {
  id: 'swaps',
  label: 'Swaps',
  description: 'Current: ~$2.1M volume/month. Revenue: Hydration referral fees.',
  // ... other data
}}

// Display in panel on click
function updateInfoPanel(nodeData) {
  document.getElementById('info-description').textContent =
    nodeData.description || 'No description available';
}
```

### Pattern: Export Workflow

```javascript
// PNG Export with high resolution
function exportPNG() {
  const pngData = cy.png({
    output: 'blob-promise',
    scale: 2,  // 2x resolution for retina
    bg: '#ffffff',  // White background for presentations
    full: true  // Entire graph, not just viewport
  });
  // Download blob
}

// SVG Export (requires cytoscape-svg)
function exportSVG() {
  const svgContent = cy.svg({
    scale: 1,
    full: true,
    bg: '#ffffff'
  });
  // Download as .svg file
}
```

### Anti-Patterns to Avoid

- **Overcrowded nodes:** Don't cram too much text into small nodes; use info panel for details
- **Too many colors:** Stick to 5-6 colors maximum to avoid visual chaos
- **Inconsistent sizing:** Maintain clear size hierarchy (root > layers > features)
- **Shadows:** Don't attempt shadows - they're not reliably supported in Cytoscape.js
- **Hover tooltips for long content:** Use click-to-reveal panels instead (per user decision)

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| SVG export | Custom canvas-to-SVG conversion | cytoscape-svg extension | Handles edge cases, curves, labels correctly |
| High-res PNG | Manual canvas scaling | cy.png() with scale option | Built-in, handles pixel ratio correctly |
| Color palette | Random color picking | Established warm-neutral palette | WCAG compliance, professional appearance |
| Screenshot automation | Manual screenshots | Playwright with deviceScaleFactor | Consistent, reproducible, high-resolution |

**Key insight:** Cytoscape.js has mature export capabilities built-in. The main gap is SVG export which `cytoscape-svg` fills. Don't reinvent these wheels.

## Common Pitfalls

### Pitfall 1: Shadow Attempts
**What goes wrong:** Trying to add drop shadows to nodes for depth effect
**Why it happens:** CSS box-shadow works everywhere else, seems natural
**How to avoid:** Cytoscape.js removed shadow support due to Canvas scaling issues. Use visual hierarchy through size, color saturation, and borders instead.
**Warning signs:** Shadows rendering incorrectly at different zoom levels

### Pitfall 2: Font Size Too Small at Zoom
**What goes wrong:** Labels become unreadable when zoomed out
**Why it happens:** Using absolute font sizes without considering zoom behavior
**How to avoid:** Use `min-zoomed-font-size` property to hide labels when they'd be too small. Start with larger base font sizes (12-16px for features, 14-18px for layers).
**Warning signs:** Squinting to read labels, labels overlapping

### Pitfall 3: PNG Export Memory Issues
**What goes wrong:** Browser hangs or crashes on large graph exports
**Why it happens:** Very high scale factors create enormous canvas buffers
**How to avoid:** Use `output: 'blob-promise'` for non-blocking export. Keep scale factor reasonable (2-3x). Use maxWidth/maxHeight constraints.
**Warning signs:** Browser becomes unresponsive during export

### Pitfall 4: Color Accessibility
**What goes wrong:** Colors look similar to colorblind users, or lack sufficient contrast
**Why it happens:** Choosing colors for aesthetics without WCAG verification
**How to avoid:** Maintain 3:1 minimum contrast ratio for graph elements. Use texture/pattern or border styles as secondary encoding, not just color. Test with accessibility tools.
**Warning signs:** Relying on color alone to convey status

### Pitfall 5: Inconsistent Node Sizing
**What goes wrong:** Some labels get cut off, others have too much padding
**Why it happens:** Using fixed widths with variable-length labels
**How to avoid:** Use `width: 'label'` for auto-sizing based on content, or set generous minimum widths. Add consistent padding.
**Warning signs:** Text overflow, uneven visual rhythm

### Pitfall 6: SVG Export Style Differences
**What goes wrong:** SVG export looks different from on-screen rendering
**Why it happens:** Some CSS properties don't translate perfectly to SVG
**How to avoid:** Test SVG exports early. Keep styling simple (solid fills, basic borders). Verify in target applications (PowerPoint, Keynote).
**Warning signs:** Gradients, complex borders rendering incorrectly in SVG

## Code Examples

### Example 1: Professional Node Styling (Figma-inspired)

```javascript
// Source: Cytoscape.js style documentation + research synthesis
// Larger, more readable nodes with generous padding

// Layer nodes - prominent, colorful headers
{
  selector: 'node[?isLayer]',
  style: {
    'label': 'data(label)',
    'text-valign': 'center',
    'text-halign': 'center',
    'font-size': '14px',
    'font-weight': '600',
    'font-family': '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    'color': '#ffffff',
    'width': '140px',
    'height': '44px',
    'background-color': 'data(layerColor)',
    'border-width': 2,
    'border-color': '#333',
    'border-opacity': 0.3,
    'shape': 'roundrectangle',
    'corner-radius': 8
  }
}

// Feature nodes - clean, readable, status-colored
{
  selector: 'node[layer]',
  style: {
    'label': 'data(label)',
    'text-valign': 'center',
    'text-halign': 'center',
    'font-size': '12px',
    'font-weight': '500',
    'font-family': '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    'color': '#1a1a2e',
    'width': 'label',
    'height': '36px',
    'padding': '16px',
    'shape': 'roundrectangle',
    'corner-radius': 6,
    'background-color': '#f8f9fa',
    'border-width': 2,
    'border-color': '#6c757d'
  }
}
```

### Example 2: Refined Status Color Palette (Warm Neutrals)

```javascript
// Source: Research synthesis from professional dashboard guidelines
// Warm neutrals with clear status differentiation

// Live - confident green, solid presence
{
  selector: 'node[status="live"]',
  style: {
    'background-color': '#e8f5e9',  // Soft green background
    'border-color': '#2e7d32',       // Strong green border
    'border-width': 2.5
  }
}

// Blocked - attention-grabbing but not alarming
{
  selector: 'node[status="blocked"]',
  style: {
    'background-color': '#ffebee',  // Soft red/pink background
    'border-color': '#c62828',       // Strong red border
    'border-width': 3,
    'border-style': 'solid'          // Solid, not dashed in normal mode
  }
}

// Planned - warm amber, indicates future
{
  selector: 'node[status="planned"]',
  style: {
    'background-color': '#fff8e1',  // Warm cream/amber
    'border-color': '#f9a825',       // Golden amber border
    'border-width': 2
  }
}

// External - subtle, de-emphasized
{
  selector: 'node[status="external"]',
  style: {
    'background-color': '#fafafa',  // Nearly white
    'border-color': '#9e9e9e',       // Gray border
    'border-style': 'dashed',
    'border-width': 2,
    'font-style': 'italic',
    'color': '#616161'
  }
}
```

### Example 3: PNG Export with High Resolution

```javascript
// Source: Cytoscape.js documentation - cy.png() / cy.jpg()
// Non-blocking high-resolution export

async function exportHighResPNG() {
  const blob = await cy.png({
    output: 'blob-promise',  // Non-blocking
    scale: 2,                 // 2x for retina quality
    bg: '#ffffff',           // White background for presentations
    full: true               // Entire graph
  });

  // Create download link
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'nova-architecture.png';
  link.click();
  URL.revokeObjectURL(url);
}
```

### Example 4: SVG Export with cytoscape-svg

```javascript
// Source: cytoscape-svg GitHub documentation
// Requires: npm install cytoscape-svg

import svg from 'cytoscape-svg';
cytoscape.use(svg);

function exportSVG() {
  const svgContent = cy.svg({
    scale: 1,
    full: true,
    bg: '#ffffff'
  });

  // Create download
  const blob = new Blob([svgContent], { type: 'image/svg+xml' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'nova-architecture.svg';
  link.click();
  URL.revokeObjectURL(url);
}
```

### Example 5: Expanded Info Panel with Description

```html
<!-- Extended info panel structure -->
<div id="info-panel">
  <h2 id="info-name">Node Name</h2>
  <div class="info-row">
    <span class="info-label">Layer:</span>
    <span class="info-value" id="info-layer">-</span>
  </div>
  <div class="info-row">
    <span class="info-label">Status:</span>
    <span class="info-value" id="info-status">-</span>
  </div>
  <!-- NEW: Description section -->
  <div id="info-description-section" style="margin-top: 12px; display: none;">
    <div class="info-label" style="margin-bottom: 4px;">Description:</div>
    <div id="info-description" style="font-size: 12px; color: #444; line-height: 1.5;"></div>
  </div>
</div>
```

```javascript
// Update info panel to show description
cy.on('tap', 'node[layer]', function(evt) {
  const nodeData = evt.target.data();

  // ... existing info panel updates ...

  // Description handling
  const descSection = document.getElementById('info-description-section');
  const descText = document.getElementById('info-description');

  if (nodeData.description) {
    descText.textContent = nodeData.description;
    descSection.style.display = 'block';
  } else {
    descSection.style.display = 'none';
  }
});
```

### Example 6: Last Updated Timestamp

```javascript
// Add timestamp to legend or control panel
const lastUpdated = new Date().toLocaleDateString('en-US', {
  year: 'numeric',
  month: 'short',
  day: 'numeric'
});

// Insert into DOM
const timestampEl = document.createElement('div');
timestampEl.className = 'last-updated';
timestampEl.style.cssText = 'font-size: 10px; color: #999; margin-top: 12px;';
timestampEl.textContent = `Last updated: ${lastUpdated}`;
document.getElementById('legend').appendChild(timestampEl);
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| Shadow properties | Removed from Cytoscape.js | v3.0 (2017) | Use visual hierarchy via size/color instead |
| Fixed node sizes | `width: 'label'` auto-sizing | Always available | Better label readability |
| Blocking PNG export | `output: 'blob-promise'` | Recent versions | UI doesn't freeze on export |
| Browser screenshot | Playwright with deviceScaleFactor | Ongoing best practice | Consistent high-res output |

**Deprecated/outdated:**
- Shadow style properties: Removed in Cytoscape.js 3.0; use border emphasis and color saturation instead
- Synchronous image export: Use blob-promise output for better UX

## Open Questions

1. **Font licensing in exports**
   - What we know: System fonts (-apple-system, etc.) may not embed in SVG
   - What's unclear: Whether target presentation apps will render correctly
   - Recommendation: Test with common fonts that embed well; consider web-safe fallbacks

2. **Optimal scale factor for exports**
   - What we know: 2x works well for most cases; higher may cause memory issues
   - What's unclear: Target display resolution for presentations (1080p? 4K?)
   - Recommendation: Default to 2x; provide option for 3x if needed

3. **SVG compatibility with PowerPoint/Keynote**
   - What we know: Basic SVG imports work
   - What's unclear: Complex styling (gradients, curves) may render differently
   - Recommendation: Test exports in actual target applications early

## Sources

### Primary (HIGH confidence)
- [Cytoscape.js Official Documentation](https://js.cytoscape.org/) - Styling API, export methods
- [Cytoscape.js style.md](https://github.com/cytoscape/cytoscape.js/blob/master/documentation/md/style.md) - Complete style property reference
- [cytoscape-svg GitHub](https://github.com/kinimesi/cytoscape-svg) - SVG export extension
- [Playwright Screenshots Documentation](https://playwright.dev/docs/screenshots) - deviceScaleFactor, high-res options

### Secondary (MEDIUM confidence)
- [Figma Learn - Corner Radius](https://help.figma.com/hc/en-us/articles/360050986854-Adjust-corner-radius-and-smoothing) - Rounded corner design patterns
- [WCAG Contrast Guidelines](https://webaim.org/articles/contrast/) - Accessibility requirements
- [SlideUpLift Color Palettes](https://slideuplift.com/blog/best-powerpoint-color-palettes-you-should-use/) - Executive presentation color trends
- [Phoenix Strategy Group - Dashboard Colors](https://www.phoenixstrategy.group/blog/best-color-palettes-for-financial-dashboards) - Financial dashboard palette guidance

### Tertiary (LOW confidence)
- [Cytoscape.js Shadow Issue #831](https://github.com/cytoscape/cytoscape.js/issues/831) - Shadow removal reasoning
- [Graph Drawing Best Practices](https://www.numberanalytics.com/blog/graph-drawing-best-practices) - General graph aesthetics

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH - Using established Cytoscape.js capabilities and documented extension
- Visual styling: MEDIUM - Recommendations synthesized from multiple sources; specific values need testing
- Export workflow: HIGH - Official documentation clearly covers PNG; cytoscape-svg well-documented
- Color palette: MEDIUM - Based on current design trends; specific hex values are recommendations

**Research date:** 2026-01-29
**Valid until:** 2026-03-01 (60 days - visual design principles are stable)
