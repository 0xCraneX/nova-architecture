/**
 * Nova Architecture Explorer - Automated Export Script
 *
 * Generates high-resolution PNG and SVG exports using Playwright.
 * Usage: node scripts/export-explorer.js [--png] [--svg] [--all]
 *
 * Options:
 *   --png  Export PNG only
 *   --svg  Export SVG only (triggers browser export)
 *   --all  Export both (default)
 *
 * Prerequisites:
 *   npm install playwright
 *   npx playwright install chromium
 */

import { chromium } from 'playwright';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function exportExplorer() {
  const args = process.argv.slice(2);
  const exportPng = args.includes('--png') || args.includes('--all') || args.length === 0;
  const exportSvg = args.includes('--svg') || args.includes('--all') || args.length === 0;

  const outputDir = path.join(__dirname, '..', 'output');
  const htmlPath = path.join(outputDir, 'nova-explorer.html');
  const dateStr = new Date().toISOString().slice(0, 10);

  if (!fs.existsSync(htmlPath)) {
    console.error('Error: nova-explorer.html not found at', htmlPath);
    process.exit(1);
  }

  console.log('Starting Nova Explorer export...');

  const browser = await chromium.launch();
  const context = await browser.newContext({
    deviceScaleFactor: 2,  // High resolution
    viewport: { width: 1920, height: 1080 }
  });

  const page = await context.newPage();
  await page.goto(`file://${htmlPath}`);

  // Wait for Cytoscape to render
  await page.waitForFunction(() => {
    return typeof cy !== 'undefined' && cy.nodes().length > 0;
  }, { timeout: 10000 });

  // Give layout time to settle
  await page.waitForTimeout(1000);

  // Clear any highlights
  await page.evaluate(() => {
    cy.elements().removeClass('highlighted faded blocker-highlight enabler-highlight');
  });

  if (exportPng) {
    // Screenshot approach - captures exactly what's visible
    const pngPath = path.join(outputDir, `nova-architecture-${dateStr}.png`);

    // Fit view to show all nodes
    await page.evaluate(() => cy.fit());
    await page.waitForTimeout(500);

    await page.screenshot({
      path: pngPath,
      fullPage: false  // Just the viewport which contains the graph
    });

    console.log(`PNG exported: ${pngPath}`);
  }

  if (exportSvg) {
    // Use the in-browser SVG export by clicking the button
    // and capturing the download
    const downloadPromise = page.waitForEvent('download');
    await page.click('#export-svg');
    const download = await downloadPromise;

    const svgPath = path.join(outputDir, `nova-architecture-${dateStr}.svg`);
    await download.saveAs(svgPath);

    console.log(`SVG exported: ${svgPath}`);
  }

  await browser.close();
  console.log('Export complete!');
}

exportExplorer().catch(err => {
  console.error('Export failed:', err);
  process.exit(1);
});
