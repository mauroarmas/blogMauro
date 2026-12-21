import test from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { startServer } from '../server.mjs';

test('panel mantiene ancho responsive, foco por teclado y controles etiquetados en escritorio y móvil', async () => {
  const app = await startServer({ port: 0 });
  const browser = await chromium.launch();
  try {
    for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
      const page = await browser.newPage({ viewport });
      await page.goto(app.url);
      await page.locator('#download:not([disabled])').waitFor();
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
      await page.locator('#profile').focus();
      assert.equal(await page.evaluate(() => document.activeElement?.id), 'profile');
      const missing = await page.evaluate(() =>
        [...document.querySelectorAll('input:not([type=hidden]),textarea,select,button')]
          .filter(node => node.offsetParent !== null && !node.getAttribute('aria-label') && !node.getAttribute('aria-labelledby') && !node.labels?.length && !node.textContent.trim() && !node.title)
          .map(node => `${node.tagName}:${node.name || node.id || node.type}`)
      );
      assert.deepEqual(missing, []);
      await page.close();
    }
  } finally {
    await browser.close();
    await app.close();
  }
});

test('contraste de colores de texto y foco del panel cumple WCAG AA', () => {
  const luminance = hex => {
    const colors = hex.match(/[0-9a-f]{2}/gi).map(v => parseInt(v, 16) / 255).map(v => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * colors[0] + 0.7152 * colors[1] + 0.0722 * colors[2];
  };
  const ratio = (a, b) => {
    const x = luminance(a);
    const y = luminance(b);
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
  };
  for (const [a, b] of [
    ['#eeeae2', '#11151b'],
    ['#9a9da5', '#11151b'],
    ['#d6b170', '#11151b'],
    ['#eeeae2', '#1b2028'],
    ['#d6b170', '#1b2028'],
    ['#171a20', '#d6b170'],
  ]) {
    assert.ok(ratio(a, b) >= 4.5, `${a} sobre ${b}`);
  }
});
