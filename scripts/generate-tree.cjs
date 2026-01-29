// Generate Excalidraw tree diagrams for Nova Architecture
// TOP-DOWN TREE LAYOUT like a mindmap
const fs = require('fs');
const path = require('path');

// Color definitions
const COLORS = {
  financial: '#e74c3c',
  social: '#3498db',
  identity: '#9b59b6',
  customization: '#1abc9c',
  discovery: '#f39c12',
  entertainment: '#e91e63',
  xp: '#2ecc71',
  core: '#34495e',
  external: '#7f8c8d',
  root: '#2c3e50',
  blocked: '#c0392b',
  blockedArrow: '#c0392b',
  dependsArrow: '#e67e22',
  feedsArrow: '#27ae60'
};

function lighten(hex, amount = 0.3) {
  const num = parseInt(hex.slice(1), 16);
  const r = Math.min(255, ((num >> 16) & 0xff) + Math.floor((255 - ((num >> 16) & 0xff)) * amount));
  const g = Math.min(255, ((num >> 8) & 0xff) + Math.floor((255 - ((num >> 8) & 0xff)) * amount));
  const b = Math.min(255, (num & 0xff) + Math.floor((255 - (num & 0xff)) * amount));
  return `rgba(${r}, ${g}, ${b}, 0.25)`;
}

// Track all element positions for arrow creation
const positions = {};

function createRect(id, x, y, w, h, strokeColor, bgColor, strokeWidth = 2, strokeStyle = 'solid') {
  positions[id] = { x, y, w, h, cx: x + w/2, cy: y + h/2 };
  return {
    id, type: 'rectangle', x, y, width: w, height: h, angle: 0,
    strokeColor, backgroundColor: bgColor, fillStyle: 'solid',
    strokeWidth, strokeStyle, roughness: 0, opacity: 100,
    roundness: { type: 3 }, seed: Math.floor(Math.random() * 100000),
    version: 1, isDeleted: false, boundElements: null, link: null, locked: false
  };
}

function createText(id, x, y, text, fontSize, color) {
  return {
    id, type: 'text', x, y, width: text.length * fontSize * 0.55, height: fontSize * 1.4,
    angle: 0, strokeColor: color, backgroundColor: 'transparent', fillStyle: 'solid',
    strokeWidth: 1, strokeStyle: 'solid', roughness: 0, opacity: 100, roundness: null,
    seed: Math.floor(Math.random() * 100000), version: 1, isDeleted: false,
    boundElements: null, link: null, locked: false, text, fontSize, fontFamily: 1,
    textAlign: 'center', verticalAlign: 'middle', baseline: Math.floor(fontSize * 0.8)
  };
}

function createLine(id, points, strokeColor, strokeWidth = 1, strokeStyle = 'solid') {
  const [startX, startY] = points[0];
  return {
    id, type: 'line', x: startX, y: startY,
    width: Math.abs(points[points.length-1][0] - startX),
    height: Math.abs(points[points.length-1][1] - startY),
    angle: 0, strokeColor, backgroundColor: 'transparent', fillStyle: 'solid',
    strokeWidth, strokeStyle, roughness: 0, opacity: 100, roundness: { type: 2 },
    seed: Math.floor(Math.random() * 100000), version: 1, isDeleted: false,
    boundElements: null, link: null, locked: false,
    points: points.map(p => [p[0] - startX, p[1] - startY]),
    lastCommittedPoint: null, startBinding: null, endBinding: null,
    startArrowhead: null, endArrowhead: null
  };
}

function createArrow(id, startX, startY, endX, endY, strokeColor, strokeWidth = 2, strokeStyle = 'solid') {
  return {
    id, type: 'arrow', x: startX, y: startY, width: endX - startX, height: endY - startY,
    angle: 0, strokeColor, backgroundColor: 'transparent', fillStyle: 'solid',
    strokeWidth, strokeStyle, roughness: 0, opacity: 100, roundness: { type: 2 },
    seed: Math.floor(Math.random() * 100000), version: 1, isDeleted: false,
    boundElements: null, link: null, locked: false,
    points: [[0, 0], [endX - startX, endY - startY]],
    lastCommittedPoint: null, startBinding: null, endBinding: null,
    startArrowhead: null, endArrowhead: 'arrow'
  };
}

// Layout constants
const LAYER_Y = 180;
const LAYER_SPACING_Y = 150;
const ROOT_WIDTH = 300;
const ROOT_HEIGHT = 60;
const LAYER_WIDTH = 160;
const LAYER_HEIGHT = 50;
const CAT_WIDTH = 130;
const CAT_HEIGHT = 40;
const FEAT_WIDTH = 145;
const FEAT_HEIGHT = 36;

// Tree data with explicit column assignments for better layout
const layers = [
  { id: 'financial', label: 'Financial Layer', color: COLORS.financial, col: 0,
    categories: [
      { id: 'defi', label: 'DeFi Corner', features: [
        { id: 'swaps', label: 'Swaps [LIVE] $$$' },
        { id: 'lending', label: 'Lending [BLOCKED] $$$', blocked: true },
        { id: 'lp', label: 'LP Provision [BLOCKED] $$', blocked: true },
        { id: 'bridges', label: 'Bridges [LIVE] $$' },
        { id: 'yield-v1', label: 'Yield V1 [BLOCKED] $$$$', blocked: true },
        { id: 'yield-v2', label: 'Yield V2 [BLOCKED] $$$$$', blocked: true }
      ]},
      { id: 'staking', label: 'Staking', features: [
        { id: 'dot-staking', label: 'DOT/KSM Staking [LIVE] $$$' },
        { id: 'para-staking', label: 'Parachain Staking [LIVE] $' }
      ]},
      { id: 'payments', label: 'Payments & Fiat', features: [
        { id: 'ramps', label: 'On/Off Ramps [LIVE] $' },
        { id: 'debit-card', label: 'Debit Card [LIVE] $' },
        { id: 'payment-rails', label: 'Payment Rails [PLANNED]' }
      ]},
      { id: 'prediction', label: 'Prediction Markets', features: [
        { id: 'shots-f2p', label: 'Nova Shots F2P [LIVE]' },
        { id: 'shots-real', label: 'Nova Shots Real [BLOCKED] $$$$$', blocked: true }
      ]}
    ]},
  { id: 'social', label: 'Social Layer', color: COLORS.social, col: 1, features: [
    { id: 'chat', label: 'Chat [PLANNED]' },
    { id: 'contacts', label: 'Contacts [PLANNED]' },
    { id: 'groups', label: 'Groups [PLANNED]' },
    { id: 'social-payments', label: 'Social Payments [PLANNED]' }
  ]},
  { id: 'identity', label: 'Identity Layer', color: COLORS.identity, col: 2, features: [
    { id: 'did', label: 'DID [PLANNED]' },
    { id: 'credentials', label: 'Credentials [PLANNED]' },
    { id: 'reputation', label: 'Reputation [PLANNED]' },
    { id: 'pop', label: 'Proof of Personhood [PLANNED]' }
  ]},
  { id: 'customization', label: 'Customization Layer', color: COLORS.customization, col: 3, features: [
    { id: 'themes', label: 'Wallet Themes [PLANNED]' },
    { id: 'profile', label: 'Profile Customization [PLANNED]' },
    { id: 'stickers', label: 'Stickers & Emojis [PLANNED]' },
    { id: 'rarity', label: 'Rarity Tiers [PLANNED]' }
  ]},
  { id: 'discovery', label: 'Discovery Layer', color: COLORS.discovery, col: 4, features: [
    { id: 'dapp-browser', label: 'DApp Browser [LIVE] $' },
    { id: 'news-feed', label: 'News Feed [NEW]' },
    { id: 'alerts', label: 'Alerts [PARTIAL]' },
    { id: 'banner-ads', label: 'Banner Ads [NEW] $' },
    { id: 'push-notif', label: 'Push Notif [LIVE] $' },
    { id: 'asset-screen', label: 'Asset Screen [LIVE] $' }
  ]},
  { id: 'entertainment', label: 'Entertainment Layer', color: COLORS.entertainment, col: 5, features: [
    { id: 'shots-ref', label: 'Nova Shots (see Financial)' },
    { id: 'quests', label: 'Quests [PLANNED]' }
  ]},
  { id: 'xp', label: 'XP System', color: COLORS.xp, col: 6, features: [
    { id: 'points-levels', label: 'Points/Levels' },
    { id: 'decay', label: 'Decay Mechanic' },
    { id: 'lifetime', label: 'Lifetime Score' },
    { id: 'xp-sources', label: 'XP Sources' },
    { id: 'xp-unlocks', label: 'XP Unlocks' },
    { id: 'xp-quests', label: 'Quests' },
    { id: 'leaderboards', label: 'Leaderboards' },
    { id: 'partner-tasks', label: 'Partner Tasks [PLANNED] $$' }
  ]},
  { id: 'core', label: 'Core Wallet', color: COLORS.core, col: 7, features: [
    { id: 'account-mgmt', label: 'Account Mgmt [LIVE]' },
    { id: 'network-support', label: 'Network Support [LIVE]' },
    { id: 'connectivity', label: 'Connectivity [LIVE]' },
    { id: 'hw-wallets', label: 'Hardware Wallets [LIVE]' },
    { id: 'governance', label: 'Governance [LIVE] $' },
    { id: 'address-book', label: 'Address Book [PLANNED]' },
    { id: 'history', label: 'Multi-chain History [PLANNED]' },
    { id: 'light-clients', label: 'Light Clients [PLANNED]' }
  ]}
];

const externals = [
  { id: 'hydration', label: 'Hydration [EXTERNAL]' },
  { id: 'parity', label: 'Parity Primitives [EXTERNAL]' },
  { id: 'legal', label: 'Legal Structure [EXTERNAL]' }
];

// Dependencies
const deps = {
  blockedBy: [
    ['lending', 'hydration'], ['lp', 'hydration'], ['yield-v1', 'hydration'],
    ['shots-real', 'legal'],
    ['chat', 'parity'], ['contacts', 'parity'], ['groups', 'parity'],
    ['did', 'parity'], ['credentials', 'parity'], ['reputation', 'parity'], ['pop', 'parity']
  ],
  dependsOn: [
    ['yield-v1', 'swaps'], ['yield-v1', 'lending'], ['yield-v1', 'lp'],
    ['yield-v2', 'yield-v1'], ['yield-v2', 'bridges'],
    ['groups', 'did'], ['social-payments', 'chat'], ['social-payments', 'contacts']
  ],
  feedsInto: [
    ['shots-f2p', 'swaps'], ['shots-f2p', 'lending'], ['shots-f2p', 'dot-staking'],
    ['shots-f2p', 'social-payments'], ['payment-rails', 'social-payments'],
    ['chat', 'themes'], ['xp-sources', 'themes']
  ]
};

function generateTree(includeDeps = false) {
  const elements = [];

  // Calculate total width needed
  const COL_WIDTH = 480;
  const TOTAL_WIDTH = 8 * COL_WIDTH;
  const ROOT_X = TOTAL_WIDTH / 2 - ROOT_WIDTH / 2;
  const ROOT_Y = 50;

  // Root node
  elements.push(createRect('root', ROOT_X, ROOT_Y, ROOT_WIDTH, ROOT_HEIGHT, COLORS.root, lighten(COLORS.root, 0.2), 3));
  elements.push(createText('root-txt', ROOT_X + 30, ROOT_Y + 18, 'Nova 2.0 Super App', 18, '#ffffff'));

  const rootCX = ROOT_X + ROOT_WIDTH / 2;
  const rootBottom = ROOT_Y + ROOT_HEIGHT;

  // Draw each layer column
  layers.forEach((layer, layerIdx) => {
    const layerX = 50 + layer.col * COL_WIDTH + (COL_WIDTH - LAYER_WIDTH) / 2;
    const layerCX = layerX + LAYER_WIDTH / 2;

    // Layer node
    elements.push(createRect(`layer-${layer.id}`, layerX, LAYER_Y, LAYER_WIDTH, LAYER_HEIGHT, layer.color, lighten(layer.color), 2));
    elements.push(createText(`layer-${layer.id}-txt`, layerX + 8, LAYER_Y + 14, layer.label, 12, layer.color));

    // Line from root to layer
    elements.push(createLine(`ln-root-${layer.id}`, [
      [rootCX, rootBottom], [rootCX, rootBottom + 25], [layerCX, LAYER_Y - 25], [layerCX, LAYER_Y]
    ], '#888888', 1));

    let nextY = LAYER_Y + LAYER_HEIGHT + 40;

    if (layer.categories) {
      // Has categories
      const catCount = layer.categories.length;
      const catSpacing = (COL_WIDTH - 40) / catCount;

      layer.categories.forEach((cat, catIdx) => {
        const catX = 50 + layer.col * COL_WIDTH + 20 + catIdx * catSpacing;
        const catY = nextY;
        const catCX = catX + CAT_WIDTH / 2;

        elements.push(createRect(`cat-${cat.id}`, catX, catY, CAT_WIDTH, CAT_HEIGHT, layer.color, lighten(layer.color, 0.4), 1));
        elements.push(createText(`cat-${cat.id}-txt`, catX + 5, catY + 10, cat.label, 10, layer.color));

        // Line from layer to category
        elements.push(createLine(`ln-${layer.id}-${cat.id}`, [
          [layerCX, LAYER_Y + LAYER_HEIGHT], [catCX, catY]
        ], layer.color, 1));

        // Features under this category - stack vertically
        const featY = catY + CAT_HEIGHT + 30;
        cat.features.forEach((feat, featIdx) => {
          const fx = catX + (CAT_WIDTH - FEAT_WIDTH) / 2;
          const fy = featY + featIdx * (FEAT_HEIGHT + 15);
          const fCX = fx + FEAT_WIDTH / 2;

          const stroke = feat.blocked ? COLORS.blocked : layer.color;
          const sw = feat.blocked ? 3 : 1;

          elements.push(createRect(`feat-${feat.id}`, fx, fy, FEAT_WIDTH, FEAT_HEIGHT, stroke, lighten(layer.color, 0.5), sw));
          elements.push(createText(`feat-${feat.id}-txt`, fx + 5, fy + 9, feat.label, 9, '#333333'));

          // Line from category to first feature, then feature to feature
          if (featIdx === 0) {
            elements.push(createLine(`ln-${cat.id}-${feat.id}`, [
              [catCX, catY + CAT_HEIGHT], [fCX, fy]
            ], layer.color, 1));
          } else {
            const prevFeat = cat.features[featIdx - 1];
            const prevY = featY + (featIdx - 1) * (FEAT_HEIGHT + 15) + FEAT_HEIGHT;
            elements.push(createLine(`ln-${prevFeat.id}-${feat.id}`, [
              [fCX, prevY], [fCX, fy]
            ], layer.color, 1));
          }
        });
      });
    } else if (layer.features) {
      // Direct features - stack vertically under layer
      const featY = nextY;
      layer.features.forEach((feat, featIdx) => {
        const fx = layerX + (LAYER_WIDTH - FEAT_WIDTH) / 2;
        const fy = featY + featIdx * (FEAT_HEIGHT + 15);
        const fCX = fx + FEAT_WIDTH / 2;

        const stroke = feat.blocked ? COLORS.blocked : layer.color;
        const sw = feat.blocked ? 3 : 1;

        elements.push(createRect(`feat-${feat.id}`, fx, fy, FEAT_WIDTH, FEAT_HEIGHT, stroke, lighten(layer.color, 0.5), sw));
        elements.push(createText(`feat-${feat.id}-txt`, fx + 5, fy + 9, feat.label, 9, '#333333'));

        // Line from layer to first feature, then feature to feature
        if (featIdx === 0) {
          elements.push(createLine(`ln-${layer.id}-${feat.id}`, [
            [layerCX, LAYER_Y + LAYER_HEIGHT], [fCX, fy]
          ], layer.color, 1));
        } else {
          const prevFeat = layer.features[featIdx - 1];
          const prevY = featY + (featIdx - 1) * (FEAT_HEIGHT + 15) + FEAT_HEIGHT;
          elements.push(createLine(`ln-${prevFeat.id}-${feat.id}`, [
            [fCX, prevY], [fCX, fy]
          ], layer.color, 1));
        }
      });
    }
  });

  // External dependencies at bottom
  const EXT_Y = 1650;
  elements.push(createText('ext-title', 100, EXT_Y - 30, 'External Dependencies', 16, COLORS.external));

  externals.forEach((ext, idx) => {
    const ex = 100 + idx * 280;
    elements.push(createRect(`ext-${ext.id}`, ex, EXT_Y, 220, 45, COLORS.external, 'rgba(127, 140, 141, 0.15)', 2, 'dashed'));
    elements.push(createText(`ext-${ext.id}-txt`, ex + 10, EXT_Y + 12, ext.label, 11, COLORS.external));
  });

  // Add dependency arrows if requested
  if (includeDeps) {
    // Legend
    const legendX = 3300;
    const legendY = 50;
    elements.push(createRect('legend-bg', legendX - 10, legendY - 10, 280, 140, '#dddddd', '#fafafa', 1));
    elements.push(createText('legend-title', legendX, legendY, 'Dependency Legend', 14, '#333333'));

    // Blocked by (red solid)
    elements.push(createLine('leg-blocked', [[legendX, legendY + 45], [legendX + 60, legendY + 45]], COLORS.blockedArrow, 3));
    elements.push(createText('leg-blocked-txt', legendX + 75, legendY + 37, 'BLOCKED BY', 11, COLORS.blockedArrow));

    // Depends on (orange solid)
    elements.push(createLine('leg-depends', [[legendX, legendY + 75], [legendX + 60, legendY + 75]], COLORS.dependsArrow, 2));
    elements.push(createText('leg-depends-txt', legendX + 75, legendY + 67, 'DEPENDS ON', 11, COLORS.dependsArrow));

    // Feeds into (green dashed)
    elements.push(createLine('leg-feeds', [[legendX, legendY + 105], [legendX + 60, legendY + 105]], COLORS.feedsArrow, 2, 'dashed'));
    elements.push(createText('leg-feeds-txt', legendX + 75, legendY + 97, 'FEEDS INTO', 11, COLORS.feedsArrow));

    // Create arrows for each dependency type
    let arrowId = 0;

    // Helper to get element center
    function getPos(id) {
      const p = positions[`feat-${id}`] || positions[`ext-${id}`];
      if (!p) console.log(`Warning: position not found for ${id}`);
      return p;
    }

    // BLOCKED BY arrows (from feature to external blocker)
    deps.blockedBy.forEach(([from, to]) => {
      const fromPos = getPos(from);
      const toPos = getPos(to);
      if (fromPos && toPos) {
        elements.push(createArrow(`arr-blocked-${arrowId++}`, fromPos.cx, fromPos.y + fromPos.h, toPos.cx, toPos.y, COLORS.blockedArrow, 3));
      }
    });

    // DEPENDS ON arrows (between features)
    deps.dependsOn.forEach(([from, to]) => {
      const fromPos = getPos(from);
      const toPos = getPos(to);
      if (fromPos && toPos) {
        // Connect right side to left side for horizontal deps
        const startX = fromPos.x + fromPos.w;
        const endX = toPos.x;
        elements.push(createArrow(`arr-depends-${arrowId++}`, fromPos.cx, fromPos.cy, toPos.cx, toPos.cy, COLORS.dependsArrow, 2));
      }
    });

    // FEEDS INTO arrows (between features)
    deps.feedsInto.forEach(([from, to]) => {
      const fromPos = getPos(from);
      const toPos = getPos(to);
      if (fromPos && toPos) {
        elements.push(createArrow(`arr-feeds-${arrowId++}`, fromPos.cx, fromPos.cy, toPos.cx, toPos.cy, COLORS.feedsArrow, 2, 'dashed'));
      }
    });
  }

  return elements;
}

// Generate files
const base = {
  type: 'excalidraw',
  version: 2,
  source: 'nova-tree-generator',
  appState: { viewBackgroundColor: '#ffffff', gridSize: null }
};

// Clean tree (no deps)
const cleanElements = generateTree(false);
fs.writeFileSync(
  path.join(__dirname, '..', 'output', 'nova-tree.excalidraw'),
  JSON.stringify({ ...base, elements: cleanElements }, null, 2)
);
console.log('Created: output/nova-tree.excalidraw (' + cleanElements.length + ' elements)');

// Tree with deps
// Reset positions for fresh generation
Object.keys(positions).forEach(k => delete positions[k]);
const depsElements = generateTree(true);
fs.writeFileSync(
  path.join(__dirname, '..', 'output', 'nova-tree-deps.excalidraw'),
  JSON.stringify({ ...base, elements: depsElements }, null, 2)
);
console.log('Created: output/nova-tree-deps.excalidraw (' + depsElements.length + ' elements)');

console.log('\nPositions tracked:', Object.keys(positions).length);
console.log('Done!');
