import { chromium } from 'playwright';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });
  const htmlPath = path.join(__dirname, '..', 'output', 'nova-explorer.html');
  await page.goto('file:///' + htmlPath.replace(/\\/g, '/'));
  await page.waitForFunction(() => typeof cy !== 'undefined' && cy.nodes().length > 0);
  await page.waitForTimeout(1000);

  // Screenshot default mode
  await page.screenshot({ path: path.join(__dirname, '..', 'output', 'debug-default-mode.png') });
  console.log('Default mode screenshot saved');

  // Click on Yield V2 node (high revenue feature with extended data)
  await page.evaluate(() => {
    const yieldV2 = cy.getElementById('yieldv2');
    if (yieldV2.length > 0) {
      yieldV2.emit('tap');
    }
  });
  await page.waitForTimeout(500);

  await page.screenshot({ path: path.join(__dirname, '..', 'output', 'debug-panel-overview.png') });
  console.log('Panel overview tab screenshot saved');

  // Click Business tab
  await page.click('.panel-tab[data-tab="business"]');
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(__dirname, '..', 'output', 'debug-panel-business.png') });
  console.log('Panel business tab screenshot saved');

  // Click Technical tab
  await page.click('.panel-tab[data-tab="technical"]');
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(__dirname, '..', 'output', 'debug-panel-technical.png') });
  console.log('Panel technical tab screenshot saved');

  // Test multi-select - add directly to selectedNodes and update panel
  await page.evaluate(() => {
    const shots = cy.getElementById('shots-real');
    if (shots.length > 0) {
      // Add to selection programmatically
      selectedNodes.push(shots);
      highlightSelected();
      updateMultiNodePanel();
    }
  });
  await page.waitForTimeout(500);
  await page.screenshot({ path: path.join(__dirname, '..', 'output', 'debug-multi-select.png') });
  console.log('Multi-select screenshot saved');

  // Check panel content
  const panelCheck = await page.evaluate(() => {
    const results = [];
    const panel = document.getElementById('info-panel');
    results.push('Panel visible: ' + (getComputedStyle(panel).display !== 'none'));

    const tabs = document.querySelectorAll('.panel-tab');
    results.push('Tabs found: ' + tabs.length);

    const singleView = document.getElementById('single-node-view');
    const multiView = document.getElementById('multi-node-view');
    results.push('Single view display: ' + getComputedStyle(singleView).display);
    results.push('Multi view display: ' + getComputedStyle(multiView).display);

    return results.join('\n');
  });
  console.log(panelCheck);

  await browser.close();
})();
