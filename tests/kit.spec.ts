import { test, expect } from '@playwright/test';
import { unzipSync, strFromU8 } from 'fflate';
import { readFile } from 'node:fs/promises';
import { posix } from 'node:path';

test('every kit fits a phone and exports its complete dependency tree', async ({ page }) => {
  test.setTimeout(120000);
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.setViewportSize({ width: 375, height: 812 });
  for (const platform of ['web', 'mobile', 'windows', 'macos']) {
    await page.goto('#/' + platform + '/overview');
    const links = page.locator('.shelf article.tile > a');
    await links.first().waitFor();
    const paths = await links.evaluateAll((nodes) => nodes.map((node) => node.getAttribute('href')!));
    expect(new Set(paths).size).toBe(paths.length);
    for (const path of paths) {
      await page.goto(path);
      await page.locator('.stage .kit-view').waitFor();
      const link = page.getByRole('link', { name: /ZIP 다운로드/ });
      await link.waitFor();
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
        path,
      ).toBeTruthy();
      const pending = page.waitForEvent('download');
      await link.click();
      const download = await pending;
      const files = unzipSync(await readFile(await download.path()));
      await download.delete();
      expect(files['Example.tsx'], path).toBeDefined();
      for (const [name, data] of Object.entries(files)) {
        expect(data.length, name).toBeGreaterThan(0);
        for (const [, spec] of strFromU8(data).matchAll(/(?:import|from)\s+['"](\.[^'"]+)['"]/g)) {
          const base = posix.join(posix.dirname(name), spec);
          expect(
            ['', '.ts', '.tsx'].some((ext) => base + ext in files),
            path + ' ' + base,
          ).toBeTruthy();
        }
      }
    }
  }
  expect(errors).toEqual([]);
});
test('web tabs switch with arrow keys and wrap', async ({ page }) => {
  await page.goto('#/web/tabs');
  await page.getByRole('tab').first().focus();
  await page.keyboard.press('ArrowLeft');
  await expect(page.getByRole('tab', { selected: true })).toHaveText('도움말');
  await expect(page.getByRole('tabpanel')).toContainText('언어');
});
