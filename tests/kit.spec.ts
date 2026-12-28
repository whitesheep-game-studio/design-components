import { test, expect } from '@playwright/test';
import { unzipSync, strFromU8 } from 'fflate';
import { readFile } from 'node:fs/promises';
import { posix } from 'node:path';

// 예제가 800종을 넘어 한 테스트로는 6분을 넘기도 한다. 플랫폼마다 넷으로 나눠 빠짐없이 본다.
const PARTS = 4;
for (const platform of ['web', 'mobile', 'windows', 'macos']) for (let part = 0; part < PARTS; part++)
  test(`every ${platform} kit fits a phone and exports its complete dependency tree (${part + 1}/${PARTS})`, async ({ page }) => {
    test.setTimeout(360000);
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('#/' + platform + '/overview');
    const links = page.locator('.shelf article.tile > a');
    await links.first().waitFor();
    const paths = await links.evaluateAll((nodes) => nodes.map((node) => node.getAttribute('href')!));
    expect(new Set(paths).size).toBe(paths.length);
    for (const path of paths.filter((_, i) => i % PARTS === part)) {
      await page.goto(path);
      await page.locator('.stage .kit-view').waitFor();
      // 같은 문서 안의 주소 이동이라 이전 항목의 화면이 잠시 남는다. 이 항목의 ZIP 링크가 뜰 때까지 기다린다.
      const link = page.getByRole('link', { name: /ZIP 다운로드/ }).and(page.locator(`a[download="${path.replace(/^#\//, '').replace('/', '-')}.zip"]`));
      await link.waitFor();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), path).toBeTruthy();
      // 같은 문서 안에서 다운로드를 연달아 누르면 Chromium 이 가끔 클릭을 무시한다(main 에서도 재현). 최대 3번 누른다.
      let download;
      for (let attempt = 0; !download && attempt < 3; attempt++) {
        const pending = page.waitForEvent('download', { timeout: 5000 }).catch(() => undefined);
        await link.click();
        download = await pending;
      }
      expect(download, path + ' download').toBeDefined();
      if (!download) continue;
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
    expect(errors).toEqual([]);
  });
test('web tabs switch with arrow keys and wrap', async ({ page }) => {
  await page.goto('#/web/tabs');
  await page.getByRole('tab').first().focus();
  await page.keyboard.press('ArrowLeft');
  await expect(page.getByRole('tab', { selected: true })).toHaveText('교환·반품');
  await expect(page.getByRole('tabpanel')).toContainText('7일');
});
test('token kit recomputes contrast in dark mode and icon set filters, resizes and copies', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: async (t: string) => {
          (window as unknown as { copied: string }).copied = t;
        },
      },
    });
  });
  await page.goto('#/web/token-kit');
  const kit = page.locator('.stage .wc-tk').first();
  await expect(kit.locator('.wc-tk-sw')).toHaveCount(25);
  const link = kit.locator('.wc-tk-sw', { hasText: '링크' }).first().locator('.ratio');
  const light = await link.textContent();
  await kit.getByRole('button', { name: '다크' }).click();
  await expect(kit).toHaveAttribute('data-theme', 'dark');
  await expect(link).not.toHaveText(light ?? '');
  await expect(kit.locator('.ratio.ok').first()).toBeVisible();
  await page.goto('#/macos/icon-set');
  const set = page.locator('.stage .wc-ic').first();
  await expect(set.locator('.wc-ic-cell')).toHaveCount(102);
  await set.getByRole('textbox', { name: '아이콘 이름 검색' }).fill('visib');
  await expect(set.locator('.wc-ic-cell')).toHaveCount(2);
  await set.getByRole('button', { name: '40', exact: true }).click();
  await expect(set.locator('.wc-ic-cell svg').first()).toHaveAttribute('width', '40');
  await set.locator('.wc-ic-cell').first().click();
  await expect(set.getByRole('status')).toHaveText('visibility 복사함');
});
test('table of contents is one component: side tracks scroll, sheet searches and returns focus', async ({ page }) => {
  await page.goto('#/windows/table-of-contents');
  const toc = page.locator('.stage .wc-toc').first();
  const side = toc.getByRole('navigation', { name: '목차' });
  await expect(side.getByRole('link', { name: '소개' })).toHaveAttribute('aria-current', 'location');
  await side.getByRole('link', { name: '설정' }).click();
  await expect(toc.getByRole('heading', { name: '설정' })).toBeFocused();
  await expect(side.getByRole('link', { name: '설정' })).toHaveAttribute('aria-current', 'location');
  await page.goto('#/mobile/table-of-contents');
  const m = page.locator('.stage .wc-toc').first();
  const trigger = m.getByRole('button', { name: '목차' });
  await trigger.click();
  const sheet = m.getByRole('dialog', { name: '목차' });
  await expect(sheet.getByRole('textbox', { name: '목차에서 찾기' })).toBeFocused();
  await page.keyboard.type('글꼴');
  await expect(sheet.getByRole('link')).toHaveCount(1);
  await sheet.getByRole('link', { name: '글꼴' }).click();
  await expect(sheet).toHaveCount(0);
  await expect(m.getByRole('heading', { name: '글꼴' })).toBeFocused();
  await m.getByRole('button', { name: '목차' }).click();
  await page.keyboard.press('Escape');
  await expect(m.getByRole('button', { name: '목차' })).toBeFocused();
});
