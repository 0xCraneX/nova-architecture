import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const diagramPath = path.join(__dirname, '../output/nova-architecture-diagram.excalidraw');
const rawContent = fs.readFileSync(diagramPath, 'utf8');
// Remove BOM if present
const content = rawContent.replace(/^\uFEFF/, '');
const json = JSON.parse(content);

// Build element position map
const elements = {};
json.elements.forEach(el => {
  if (el.type === 'rectangle') {
    elements[el.id] = {
      x: el.x,
      y: el.y,
      width: el.width,
      height: el.height
    };
  }
});

let seed = 20001;
const newElements = [];

// BLOCKED BY / DEPENDS ON arrows (solid)
const blockedByArrows = [
  {from: "feat-lending", to: "feat-hydration", color: "#e74c3c"},
  {from: "feat-lp", to: "feat-hydration", color: "#e74c3c"},
  {from: "feat-yield-v1", to: "feat-hydration", color: "#e74c3c"},
  {from: "feat-yield-v1", to: "feat-swaps", color: "#f39c12"},
  {from: "feat-yield-v1", to: "feat-lending", color: "#f39c12"},
  {from: "feat-yield-v1", to: "feat-lp", color: "#f39c12"},
  {from: "feat-yield-v2", to: "feat-yield-v1", color: "#f39c12"},
  {from: "feat-yield-v2", to: "feat-bridges", color: "#f39c12"},
  {from: "feat-shots-real", to: "feat-legal", color: "#e74c3c"},
  {from: "feat-chat", to: "feat-parity", color: "#e74c3c"},
  {from: "feat-contacts", to: "feat-parity", color: "#e74c3c"},
  {from: "feat-groups", to: "feat-parity", color: "#e74c3c"},
  {from: "feat-groups", to: "feat-did", color: "#f39c12"},
  {from: "feat-social-payments", to: "feat-chat", color: "#f39c12"},
  {from: "feat-social-payments", to: "feat-contacts", color: "#f39c12"},
  {from: "feat-did", to: "feat-parity", color: "#e74c3c"},
  {from: "feat-credentials", to: "feat-parity", color: "#e74c3c"},
  {from: "feat-reputation", to: "feat-parity", color: "#e74c3c"},
  {from: "feat-pop", to: "feat-parity", color: "#e74c3c"},
  {from: "feat-themes", to: "layer-social", color: "#f39c12"},
  {from: "feat-profiles", to: "layer-social", color: "#f39c12"},
  {from: "feat-stickers", to: "layer-social", color: "#f39c12"}
];

// FEEDS INTO / ENABLES arrows (dashed green)
const feedsIntoArrows = [
  {from: "feat-shots-f2p", to: "feat-swaps"},
  {from: "feat-shots-f2p", to: "feat-lending"},
  {from: "feat-shots-f2p", to: "feat-dot-staking"},
  {from: "feat-shots-f2p", to: "feat-social-payments"},
  {from: "feat-shots-f2p", to: "feat-yield-v1"},
  {from: "feat-payment-rails", to: "feat-social-payments"},
  {from: "feat-chat", to: "layer-customization"},
  {from: "feat-chat", to: "feat-social-payments"},
  {from: "feat-contacts", to: "feat-social-payments"},
  {from: "feat-credentials", to: "feat-groups"},
  {from: "layer-social", to: "layer-customization"},
  {from: "layer-xp-system", to: "layer-customization"}
];

// Add BLOCKED BY arrows
blockedByArrows.forEach(arrow => {
  const fromEl = elements[arrow.from];
  const toEl = elements[arrow.to];
  if (fromEl && toEl) {
    const fromX = fromEl.x + fromEl.width / 2;
    const fromY = fromEl.y + fromEl.height;
    const toX = toEl.x + toEl.width / 2;
    const toY = toEl.y;

    newElements.push({
      id: `arrow-${arrow.from}-${arrow.to}`,
      type: "arrow",
      x: fromX,
      y: fromY,
      width: toX - fromX,
      height: toY - fromY,
      angle: 0,
      strokeColor: arrow.color,
      backgroundColor: "transparent",
      fillStyle: "solid",
      strokeWidth: 2,
      strokeStyle: "solid",
      roughness: 0,
      opacity: 100,
      roundness: { type: 2 },
      seed: seed++,
      version: 1,
      isDeleted: false,
      boundElements: null,
      link: null,
      locked: false,
      startArrowhead: null,
      endArrowhead: "arrow",
      points: [
        [0, 0],
        [toX - fromX, toY - fromY]
      ]
    });
  }
});

// Add FEEDS INTO arrows
feedsIntoArrows.forEach(arrow => {
  const fromEl = elements[arrow.from];
  const toEl = elements[arrow.to];
  if (fromEl && toEl) {
    const fromX = fromEl.x + fromEl.width / 2;
    const fromY = fromEl.y + fromEl.height;
    const toX = toEl.x + toEl.width / 2;
    const toY = toEl.y;

    newElements.push({
      id: `arrow-${arrow.from}-${arrow.to}-feeds`,
      type: "arrow",
      x: fromX,
      y: fromY,
      width: toX - fromX,
      height: toY - fromY,
      angle: 0,
      strokeColor: "#27ae60",
      backgroundColor: "transparent",
      fillStyle: "solid",
      strokeWidth: 2,
      strokeStyle: "dashed",
      roughness: 0,
      opacity: 100,
      roundness: { type: 2 },
      seed: seed++,
      version: 1,
      isDeleted: false,
      boundElements: null,
      link: null,
      locked: false,
      startArrowhead: null,
      endArrowhead: "arrow",
      points: [
        [0, 0],
        [toX - fromX, toY - fromY]
      ]
    });
  }
});

// Add new elements
json.elements = json.elements.concat(newElements);

// Write back
fs.writeFileSync(diagramPath, JSON.stringify(json, null, 2), 'utf8');

console.log(`Added ${newElements.length} arrows (${blockedByArrows.length} solid, ${feedsIntoArrows.length} dashed)`);
