import { chromium } from 'playwright';
import { fileURLToPath } from 'url';
import path from 'path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const htmlPath = path.resolve(__dirname, '../output/nova-explorer.html');
const outputDir = path.resolve(__dirname, '../output');

async function testRevenueVisualization() {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });

  console.log('Loading nova-explorer.html...');
  await page.goto(`file://${htmlPath}`);

  // Wait for Cytoscape to initialize
  await page.waitForFunction(() => {
    return window.cy && window.cy.nodes().length > 0;
  }, { timeout: 10000 });
  await page.waitForTimeout(2000);

  // Test 1: Normal view
  console.log('\n=== Test 1: Normal View ===');
  await page.screenshot({ path: `${outputDir}/test-1-normal.png` });
  console.log('Screenshot: test-1-normal.png');

  // Verify filter buttons exist
  const allBtn = await page.$('#filter-all');
  const revenueBtn = await page.$('#filter-revenue');
  console.log(`Filter buttons: All=${!!allBtn}, Revenue=${!!revenueBtn}`);

  // Test 2: Click Revenue button
  console.log('\n=== Test 2: Revenue Mode ===');
  await page.click('#filter-revenue');
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${outputDir}/test-2-revenue-mode.png` });
  console.log('Screenshot: test-2-revenue-mode.png');

  // Verify revenue legend is visible
  const legendDisplay = await page.$eval('#revenue-legend', el => getComputedStyle(el).display);
  console.log(`Revenue legend visible: ${legendDisplay !== 'none'}`);

  // Verify revenue table is visible
  const tableDisplay = await page.$eval('#revenue-table', el => getComputedStyle(el).display);
  console.log(`Revenue table visible: ${tableDisplay !== 'none'}`);

  // Check table content
  const tableRows = await page.$$eval('#revenue-tbody tr', rows => rows.length);
  console.log(`Table rows: ${tableRows}`);

  // Check first row is tier-5 (highest revenue)
  const firstRowClass = await page.$eval('#revenue-tbody tr:first-child', el => el.className);
  console.log(`First row class: ${firstRowClass} (should contain tier-5)`);

  // Get first two features in table
  const topFeatures = await page.$$eval('#revenue-tbody tr:nth-child(-n+2) td:first-child',
    cells => cells.map(c => c.textContent));
  console.log(`Top 2 features: ${topFeatures.join(', ')}`);

  // Test 3: Verify heatmap colors via Cytoscape
  console.log('\n=== Test 3: Heatmap Colors ===');
  const tier5Nodes = await page.evaluate(() => {
    return cy.nodes('[revenue=5].revenue-mode').map(n => n.data('label'));
  });
  console.log(`Tier 5 ($$$$$) nodes with revenue-mode class: ${tier5Nodes.join(', ')}`);

  const tier5Count = await page.evaluate(() => cy.nodes('[revenue=5]').length);
  const tier4Count = await page.evaluate(() => cy.nodes('[revenue=4]').length);
  const tier3Count = await page.evaluate(() => cy.nodes('[revenue=3]').length);
  console.log(`Node counts - Tier5: ${tier5Count}, Tier4: ${tier4Count}, Tier3: ${tier3Count}`);

  // Test 4: Click a table row
  console.log('\n=== Test 4: Table Row Click ===');
  await page.click('#revenue-tbody tr:first-child');
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${outputDir}/test-4-table-click.png` });
  console.log('Screenshot: test-4-table-click.png');

  // Check info panel is visible
  const infoPanelDisplay = await page.$eval('#info-panel', el => getComputedStyle(el).display);
  console.log(`Info panel visible: ${infoPanelDisplay !== 'none'}`);

  // Check revenue row in info panel
  const revenueRowDisplay = await page.$eval('#info-revenue-row', el => getComputedStyle(el).display);
  const revenueValue = await page.$eval('#info-revenue', el => el.textContent);
  console.log(`Revenue row visible: ${revenueRowDisplay !== 'none'}, Value: ${revenueValue}`);

  // Test 5: Toggle off
  console.log('\n=== Test 5: Toggle Off ===');
  await page.click('#filter-all');
  await page.waitForTimeout(500);
  await page.screenshot({ path: `${outputDir}/test-5-toggle-off.png` });
  console.log('Screenshot: test-5-toggle-off.png');

  // Verify revenue legend is hidden
  const legendHidden = await page.$eval('#revenue-legend', el => getComputedStyle(el).display);
  console.log(`Revenue legend hidden: ${legendHidden === 'none'}`);

  // Verify revenue table is hidden
  const tableHidden = await page.$eval('#revenue-table', el => getComputedStyle(el).display);
  console.log(`Revenue table hidden: ${tableHidden === 'none'}`);

  // Verify revenue-mode class removed
  const revenueModeNodes = await page.evaluate(() => cy.nodes('.revenue-mode').length);
  console.log(`Nodes with revenue-mode class: ${revenueModeNodes} (should be 0)`);

  // Test 6: Status borders in revenue mode
  console.log('\n=== Test 6: Status Borders ===');
  await page.click('#filter-revenue');
  await page.waitForTimeout(500);

  // Check blocked node border style
  const blockedBorder = await page.evaluate(() => {
    const node = cy.nodes('[status="blocked"][revenue=5]').first();
    return node.style('border-style');
  });
  console.log(`Blocked node border-style: ${blockedBorder} (should be double)`);

  // Check live node border style
  const liveBorder = await page.evaluate(() => {
    const node = cy.nodes('[status="live"][revenue=3]').first();
    return node.style('border-style');
  });
  console.log(`Live node border-style: ${liveBorder} (should be solid)`);

  await browser.close();

  console.log('\n=== ALL TESTS COMPLETE ===');
  console.log('Screenshots saved to output/ directory');
}

testRevenueVisualization().catch(console.error);
