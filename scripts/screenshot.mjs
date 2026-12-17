import { chromium } from 'playwright';

const base = process.env.BASE_URL ?? 'http://localhost:4000';
const viewports = {
  mobile: { width: 390, height: 844 },
  desktop: { width: 1280, height: 800 },
};

const browser = await chromium.launch();
for (const [name, viewport] of Object.entries(viewports)) {
  const page = await browser.newPage({ viewport });
  await page.goto(base, { waitUntil: 'networkidle' });
  await page.screenshot({ path: `screenshots/home-${name}.png`, fullPage: true });
  await page.close();
}
await browser.close();
