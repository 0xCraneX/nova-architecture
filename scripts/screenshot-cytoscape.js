import { chromium } from 'playwright';
import { fileURLToPath } from 'url';
import path from 'path';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const htmlPath = path.resolve(__dirname, '../output/nova-explorer.html');
const outputPath = path.resolve(__dirname, '../output/debug-screenshot.png');

async function captureScreenshot() {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });

  await page.goto(`file://${htmlPath}`);

  // Wait for Cytoscape to initialize and layout to complete
  await page.waitForFunction(() => {
    return window.cy && window.cy.nodes().length > 0;
  }, { timeout: 10000 });

  // Give layout algorithm time to settle
  await page.waitForTimeout(3000);

  await page.screenshot({ path: outputPath, fullPage: false });
  console.log(`Screenshot saved to: ${outputPath}`);

  await browser.close();
}

captureScreenshot().catch(console.error);
