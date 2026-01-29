# Phase 4: Revenue Visualization - Research

**Researched:** 2026-01-29
**Domain:** Cytoscape.js revenue heatmap extension
**Confidence:** HIGH

## Summary

Phase 4 extends the existing Cytoscape.js interactive explorer (`output/nova-explorer.html`) with revenue potential visualization. The core requirement is adding a heatmap color overlay showing $$$$$ (highest) to $ (lowest) revenue features, plus a summary table ranking features by revenue potential.

Research confirms Cytoscape.js natively supports continuous color mapping through its `mapData()` style function. This allows mapping a numeric revenue tier (1-5) directly to a hot-to-cool color gradient in the stylesheet without additional libraries. The existing explorer already has the architecture for this: nodes have data attributes, styles are defined in a stylesheet, and status-based coloring is already implemented.

The key decision is whether to use mapData() for continuous gradient coloring or discrete selectors for categorical tiers. Given that revenue is categorical (5 tiers), discrete selectors provide more precise control and clearer visual distinction. A sequential color palette from red/orange (hot, $$$$$ = 5) to blue/gray (cool, $ = 1) follows data visualization best practices for financial data.

**Primary recommendation:** Add `revenue` data attribute (numeric 1-5) to feature nodes, then add discrete CSS-like style selectors for each tier mapping to a sequential hot-to-cool palette. Implement revenue toggle in filter controls and add HTML summary table below the legend.

## Standard Stack

The established libraries/tools for this domain:

### Core
| Library | Version | Purpose | Why Standard |
|---------|---------|---------|--------------|
| Cytoscape.js | 3.33.0 | Graph visualization (already in project) | Existing; mapData() supports color mapping |
| dagre | 0.7.4 | Layout algorithm (already in project) | Existing dependency |
| cytoscape-dagre | 2.5.0 | Hierarchical layout (already in project) | Existing dependency |

### Supporting
| Library | Version | Purpose | When to Use |
|---------|---------|---------|-------------|
| None required | - | - | All functionality achievable with existing Cytoscape.js |

### Alternatives Considered
| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| Discrete selectors | mapData() continuous | mapData interpolates colors; discrete gives exact tier colors |
| HTML table overlay | Cytoscape node positioning | HTML table is simpler, can be sorted, better for scanning |
| cytoscape-popper + Tippy.js | Built-in info panel | Already have info panel; tooltips add complexity for minimal gain |

**No new dependencies required.** All functionality uses existing Cytoscape.js features.

## Architecture Patterns

### Recommended Changes to Existing Structure
```
output/
└── nova-explorer.html     # Extend with revenue visualization
    - Add revenue data to nodes
    - Add revenue style selectors
    - Add revenue toggle filter
    - Add revenue summary table HTML
    - Extend info panel with revenue tier

source/
└── nova-architecture.md   # Already has revenue annotations ($-$$$$$)
```

### Pattern 1: Numeric Revenue Tier Data Attribute
**What:** Add revenue tier as numeric 1-5 (not string "$$$") for easier comparison/sorting
**When to use:** Required for both mapData() and discrete styling to work properly
**Example:**
```javascript
// In nodes array - add revenue tier
{ data: { id: 'yieldv2', label: 'Yield V2', layer: 'Financial', status: 'blocked', revenue: 5 } },
{ data: { id: 'shots-real', label: 'Nova Shots Real', layer: 'Financial', status: 'blocked', revenue: 5 } },
{ data: { id: 'yieldv1', label: 'Yield V1', layer: 'Financial', status: 'blocked', revenue: 4 } },
{ data: { id: 'swaps', label: 'Swaps', layer: 'Financial', status: 'live', revenue: 3 } },
{ data: { id: 'lending', label: 'Lending', layer: 'Financial', status: 'blocked', revenue: 3 } },
{ data: { id: 'staking', label: 'Staking', layer: 'Financial', status: 'live', revenue: 3 } },
{ data: { id: 'lp', label: 'LP Provision', layer: 'Financial', status: 'blocked', revenue: 2 } },
{ data: { id: 'bridges', label: 'Bridges', layer: 'Financial', status: 'live', revenue: 2 } },
{ data: { id: 'partner-tasks', label: 'Partner Tasks', layer: 'XP System', status: 'planned', revenue: 2 } },
{ data: { id: 'onoff-ramps', label: 'On/Off Ramps', layer: 'Financial', status: 'live', revenue: 1 } },
{ data: { id: 'dapp-browser', label: 'DApp Browser', layer: 'Discovery', status: 'live', revenue: 1 } },
// Features with no explicit revenue get revenue: 0
```

### Pattern 2: Sequential Hot-to-Cool Color Palette
**What:** 5-tier sequential palette from red (high) to blue/gray (low)
**When to use:** REV-01 requirement - color-coded emphasis
**Example:**
```javascript
// Revenue tier color palette (warm=high, cool=low)
const revenueColors = {
  5: '#e74c3c',  // $$$$$ - Red (hottest)
  4: '#f39c12',  // $$$$ - Orange
  3: '#f1c40f',  // $$$ - Yellow
  2: '#3498db',  // $$ - Blue
  1: '#95a5a6',  // $ - Gray-blue (coolest)
  0: null        // No revenue data - don't color
};
```

### Pattern 3: Discrete Style Selectors for Revenue Tiers
**What:** CSS-like selectors for each revenue tier
**When to use:** Provides precise control over tier colors
**Example:**
```javascript
// Source: Cytoscape.js style documentation
style: [
  // Existing status styles...

  // Revenue tier overlays (applied when revenue mode active)
  {
    selector: 'node[revenue=5].revenue-mode',
    style: {
      'background-color': '#e74c3c',
      'border-color': '#c0392b',
      'border-width': 4
    }
  },
  {
    selector: 'node[revenue=4].revenue-mode',
    style: {
      'background-color': '#f39c12',
      'border-color': '#d68910',
      'border-width': 3
    }
  },
  {
    selector: 'node[revenue=3].revenue-mode',
    style: {
      'background-color': '#f1c40f',
      'border-color': '#d4ac0d',
      'border-width': 3
    }
  },
  {
    selector: 'node[revenue=2].revenue-mode',
    style: {
      'background-color': '#3498db',
      'border-color': '#2980b9',
      'border-width': 2
    }
  },
  {
    selector: 'node[revenue=1].revenue-mode',
    style: {
      'background-color': '#95a5a6',
      'border-color': '#7f8c8d',
      'border-width': 2
    }
  }
]
```

### Pattern 4: Alternative - mapData() Continuous Mapping
**What:** Use mapData() for continuous gradient instead of discrete
**When to use:** If smoother gradient preferred over distinct tiers
**Example:**
```javascript
// Source: Cytoscape.js mapData documentation
{
  selector: 'node[revenue].revenue-mode',
  style: {
    'background-color': 'mapData(revenue, 1, 5, #95a5a6, #e74c3c)'
  }
}
```
**Note:** mapData interpolates between endpoints. With 5 tiers, discrete selectors give more control.

### Pattern 5: Filter Toggle for Revenue Mode
**What:** Add "Revenue" button to filter group that toggles revenue coloring
**When to use:** REV-01 requirement - user can switch to revenue view
**Example:**
```javascript
// Add to filter group HTML
<button id="filter-revenue" class="filter-btn">Revenue</button>

// Toggle handler
document.getElementById('filter-revenue').addEventListener('click', function() {
  const isActive = this.classList.toggle('active');

  cy.startBatch();
  if (isActive) {
    // Add revenue-mode class to enable revenue styling
    cy.nodes('[revenue]').addClass('revenue-mode');
    // Hide nodes without revenue data
    cy.nodes('[!revenue], [revenue=0]').addClass('faded');
  } else {
    cy.nodes().removeClass('revenue-mode');
    cy.nodes().removeClass('faded');
  }
  cy.endBatch();

  // Show/hide revenue legend
  document.getElementById('revenue-legend').style.display = isActive ? 'block' : 'none';
});
```

### Pattern 6: Revenue Summary Table
**What:** HTML table ranking features by revenue potential
**When to use:** REV-02 requirement - scannable ranked list
**Example:**
```html
<div id="revenue-table" style="display: none;">
  <h3>Revenue Ranking</h3>
  <table>
    <thead>
      <tr><th>Feature</th><th>Tier</th><th>Status</th></tr>
    </thead>
    <tbody>
      <tr class="tier-5"><td>Yield V2</td><td>$$$$$</td><td class="status-blocked">Blocked</td></tr>
      <tr class="tier-5"><td>Nova Shots Real</td><td>$$$$$</td><td class="status-blocked">Blocked</td></tr>
      <tr class="tier-4"><td>Yield V1</td><td>$$$$</td><td class="status-blocked">Blocked</td></tr>
      <tr class="tier-3"><td>Swaps</td><td>$$$</td><td class="status-live">Live</td></tr>
      <!-- ... -->
    </tbody>
  </table>
</div>
```

### Pattern 7: Combined Status + Revenue Visual
**What:** Show both status (live/blocked/planned) and revenue tier simultaneously
**When to use:** REV-03 requirement - visual distinction between status types
**Example:**
```javascript
// Use border for status, background for revenue
// When revenue mode is active:
{
  selector: 'node[status="blocked"].revenue-mode',
  style: {
    'border-style': 'double',
    'border-width': 5
  }
},
{
  selector: 'node[status="live"].revenue-mode',
  style: {
    'border-style': 'solid'
  }
},
{
  selector: 'node[status="planned"].revenue-mode',
  style: {
    'border-style': 'dashed'
  }
}
```

### Anti-Patterns to Avoid
- **String revenue values ("$$$"):** Don't store "$$$" as data - use numeric 1-5 for sorting/comparison
- **Removing existing status colors:** Don't replace status styling - layer revenue on top or use toggle
- **Too many colors:** Don't use 10+ colors - 5 tiers is the max for heatmaps before confusion
- **Rainbow palette:** Don't use red-orange-yellow-green-blue-purple - no intuitive order

## Don't Hand-Roll

Problems that look simple but have existing solutions:

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Color interpolation | RGB math | Cytoscape mapData() | Handles color spaces correctly |
| Data-to-style mapping | Manual if/else | Cytoscape selectors | Declarative, maintainable |
| Sorting table data | Manual DOM manipulation | Array.sort() + template | Simpler, standard approach |
| Tooltips | Custom positioning | Existing info panel | Already implemented, works |

**Key insight:** Cytoscape.js already has all the styling infrastructure needed. The work is data transformation (add revenue tiers) and CSS-like style rules, not new functionality.

## Common Pitfalls

### Pitfall 1: Revenue Overwriting Status
**What goes wrong:** Revenue colors hide whether feature is live/blocked/planned
**Why it happens:** Both revenue and status want to control background-color
**How to avoid:** Use border for status, background for revenue, OR toggle between views
**Warning signs:** User can't tell if high-revenue feature is live or blocked

### Pitfall 2: Non-Revenue Features Hidden
**What goes wrong:** Core Wallet, Social Layer features disappear when revenue mode enabled
**Why it happens:** Overly aggressive filtering of nodes without revenue data
**How to avoid:** Fade (opacity 0.3) instead of hide, or show but with neutral color
**Warning signs:** Graph looks incomplete, missing layer context

### Pitfall 3: Table Not Sorted
**What goes wrong:** Revenue table shows features in arbitrary order
**Why it happens:** Iterating nodes in graph order, not revenue order
**How to avoid:** Sort array by revenue tier descending before rendering table
**Warning signs:** User can't quickly find highest-revenue opportunities

### Pitfall 4: Color Accessibility
**What goes wrong:** Red-green colorblind users can't distinguish tiers
**Why it happens:** Using red/green as contrasting colors
**How to avoid:** Use red-orange-yellow-blue-gray (avoids red-green contrast)
**Warning signs:** Certain tier pairs look identical to some users

### Pitfall 5: Filter State Conflicts
**What goes wrong:** Enabling revenue mode while "Blockers" filter active creates confusing state
**Why it happens:** Multiple independent toggles affecting same elements
**How to avoid:** Clear highlights when switching modes; revenue mode is a new filter option, not additive
**Warning signs:** Some nodes highlighted multiple colors, inconsistent appearance

## Code Examples

Verified patterns for implementation:

### Complete Revenue Data Structure
```javascript
// Map from source markdown $ notation to numeric tier
// Source: nova-architecture.md revenue annotations
const revenueData = {
  // Tier 5 - $$$$$ (Highest)
  'yieldv2': 5,          // Yield Optimizer V2 (Cross-Chain) [PLANNED] $$$$$
  'shots-real': 5,       // Nova Shots (Real-Money) [PLANNED] $$$$$ - HIGHEST CEILING

  // Tier 4 - $$$$
  'yieldv1': 4,          // Yield Optimizer V1 (Polkadot) [PLANNED] $$$$

  // Tier 3 - $$$
  'swaps': 3,            // Swaps [LIVE] $$$
  'lending': 3,          // Lending/Borrow UI [NEW] $$$
  'staking': 3,          // Staking [LIVE] $$$

  // Tier 2 - $$
  'lp': 2,               // LP Provision UI [NEW] $$
  'bridges': 2,          // Bridges [LIVE] $$
  'partner-tasks': 2,    // Partner Task Integration [PLANNED] $$

  // Tier 1 - $
  'onoff-ramps': 1,      // On/Off Ramps [implicit $ - Payments & Fiat section]
  'debit-card': 1,       // Polkadot Debit Card [implicit $]
  'dapp-browser': 1,     // DApp Browser [LIVE] $
  'banner-ads': 1,       // Banner Ads [NEW] $
  'push-notifs': 1,      // Push Notifications [LIVE] $
  'asset-screen': 1,     // Asset Screen [LIVE] $
  'governance': 1        // Governance [LIVE] $

  // All other features: revenue = 0 (no direct revenue)
};
```

### Revenue Style Selectors (Complete)
```javascript
// Add to existing style array
// Revenue mode styles - applied when .revenue-mode class active

// Tier colors (background)
{ selector: 'node[revenue=5].revenue-mode', style: { 'background-color': '#e74c3c' } },
{ selector: 'node[revenue=4].revenue-mode', style: { 'background-color': '#f39c12' } },
{ selector: 'node[revenue=3].revenue-mode', style: { 'background-color': '#f1c40f' } },
{ selector: 'node[revenue=2].revenue-mode', style: { 'background-color': '#3498db' } },
{ selector: 'node[revenue=1].revenue-mode', style: { 'background-color': '#bdc3c7' } },
{ selector: 'node[revenue=0].revenue-mode, node[!revenue].revenue-mode',
  style: { 'background-color': '#ecf0f1', 'opacity': 0.5 } },

// Status distinction via border (in revenue mode)
{ selector: 'node[status="live"].revenue-mode',
  style: { 'border-width': 3, 'border-color': '#27ae60', 'border-style': 'solid' } },
{ selector: 'node[status="blocked"].revenue-mode',
  style: { 'border-width': 4, 'border-color': '#c0392b', 'border-style': 'double' } },
{ selector: 'node[status="planned"].revenue-mode',
  style: { 'border-width': 2, 'border-color': '#7f8c8d', 'border-style': 'dashed' } }
```

### Revenue Toggle Implementation
```javascript
// Revenue filter button
var revenueMode = false;

document.getElementById('filter-revenue').addEventListener('click', function() {
  revenueMode = !revenueMode;
  this.classList.toggle('active', revenueMode);

  cy.startBatch();

  if (revenueMode) {
    // Enable revenue styling
    cy.nodes('[layer]').addClass('revenue-mode');
    // Show revenue legend, hide status legend
    document.getElementById('revenue-legend').style.display = 'block';
    document.getElementById('revenue-table').style.display = 'block';
  } else {
    // Disable revenue styling
    cy.nodes().removeClass('revenue-mode');
    document.getElementById('revenue-legend').style.display = 'none';
    document.getElementById('revenue-table').style.display = 'none';
  }

  cy.endBatch();
});
```

### Revenue Summary Table Generation
```javascript
// Generate revenue table from node data
function generateRevenueTable() {
  const features = cy.nodes('[layer][revenue]').map(node => ({
    id: node.id(),
    label: node.data('label'),
    revenue: node.data('revenue'),
    status: node.data('status'),
    layer: node.data('layer')
  }));

  // Sort by revenue descending, then by label
  features.sort((a, b) => {
    if (b.revenue !== a.revenue) return b.revenue - a.revenue;
    return a.label.localeCompare(b.label);
  });

  const tierSymbols = { 5: '$$$$$', 4: '$$$$', 3: '$$$', 2: '$$', 1: '$' };

  const rows = features
    .filter(f => f.revenue > 0)
    .map(f => `
      <tr class="tier-${f.revenue}">
        <td>${f.label}</td>
        <td class="tier-symbol">${tierSymbols[f.revenue]}</td>
        <td class="status-${f.status}">${f.status}</td>
      </tr>
    `).join('');

  document.getElementById('revenue-tbody').innerHTML = rows;
}
```

### Info Panel Revenue Extension
```javascript
// Extend existing info panel update
function updateInfoPanel(node) {
  // ... existing code ...

  // Add revenue info
  const revenue = node.data('revenue');
  const tierSymbols = { 5: '$$$$$', 4: '$$$$', 3: '$$$', 2: '$$', 1: '$', 0: '-' };
  document.getElementById('info-revenue').textContent = tierSymbols[revenue || 0];
  document.getElementById('info-revenue').className = 'info-value tier-' + (revenue || 0);
}
```

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| Separate revenue diagram | Integrated in explorer | Phase 4 | Single source of truth |
| Static color assignment | Dynamic mapData/selectors | Cytoscape.js 3.x | Data-driven styling |
| Treemap for revenue | Heatmap overlay on graph | User decision | Preserves graph context |

**Deprecated/outdated:**
- Separate Mermaid diagram for revenue: Integrated Cytoscape is better (user decision)
- Manual DOM styling: Use Cytoscape style selectors

## Open Questions

Things that couldn't be fully resolved:

1. **Revenue mode as separate filter or overlay?**
   - What we know: Could be additive (revenue + blockers) or exclusive (revenue replaces other filters)
   - What's unclear: Does user want to see "blocked high-revenue features" specifically?
   - Recommendation: Make exclusive filter for simplicity; can add combined mode later if requested

2. **Table position and size**
   - What we know: Needs to be visible in revenue mode without obscuring graph
   - What's unclear: Optimal position (bottom? side panel? collapsible?)
   - Recommendation: Start with fixed position bottom-left, collapsible; user can provide feedback

3. **Features without explicit revenue annotation**
   - What we know: Many features in source don't have $ annotation
   - What's unclear: Should they show as tier 0, or be inferred from context?
   - Recommendation: Default to 0 (no direct revenue); user can manually annotate more features

## Sources

### Primary (HIGH confidence)
- Cytoscape.js official documentation: https://js.cytoscape.org/
- Cytoscape.js style/mapData: https://github.com/cytoscape/cytoscape.js/blob/master/documentation/md/style.md
- Phase 3.1 Research (existing implementation): `.planning/phases/03.1-interactive-dependency-explorer/03.1-RESEARCH.md`
- Existing explorer: `output/nova-explorer.html`

### Secondary (MEDIUM confidence)
- Data visualization color practices: https://www.sigmacomputing.com/blog/7-best-practices-for-using-color-in-data-visualizations
- Heatmap color palettes: https://vwo.com/blog/heatmap-colors/
- Financial dashboard colors: https://www.phoenixstrategy.group/blog/best-color-palettes-for-financial-dashboards
- Datawrapper color scale guide: https://www.datawrapper.de/blog/which-color-scale-to-use-in-data-vis

### Tertiary (LOW confidence)
- Community patterns for Cytoscape.js heatmap implementations

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH - Using existing Cytoscape.js, no new dependencies
- Architecture: HIGH - Patterns verified against existing implementation and official docs
- Pitfalls: HIGH - Based on existing Phase 3.1 implementation experience

**Research date:** 2026-01-29
**Valid until:** 2026-02-28 (stable domain, 30 days reasonable)
