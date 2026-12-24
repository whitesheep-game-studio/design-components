import { expect, test, type Page } from '@playwright/test';
import { strFromU8, unzipSync } from 'fflate';
import { readFile } from 'node:fs/promises';

/** modern 테마(WSDS): 고른 화면에만 먹고, 복사 묶음에 따라가고, 띄운 시트가 끝까지 닫힌다. */
const open = async (page: Page, id: string, dark = false) => {
  await page.goto(`#/${id}`);
  await expect(page.locator('.stage .kit-view')).toBeVisible();
  await page.getByLabel('테마', { exact: true }).selectOption('modern');
  if (dark) await page.getByLabel('다크 모드').check();
  return page.locator('.stage');
};
const token = (page: Page, name: string) =>
  page.locator('.stage .kit-view').evaluate((el, n) => getComputedStyle(el).getPropertyValue(n).trim(), name);

test('modern sets its own light and dark colors and turns off again', async ({ page }) => {
  for (const id of ['mobile/list-item', 'web/buttons']) {
    await open(page, id);
    expect(await token(page, '--ws-primary')).toBe('#0a5fd0');
    await page.getByLabel('다크 모드').check();
    expect(await token(page, '--ws-primary')).toBe('#71b3ff');
    await page.getByLabel('다크 모드').uncheck();
    await page.getByLabel('테마', { exact: true }).selectOption('');
    expect(await token(page, '--ws-primary')).toBe('#206a4e');
    await expect(page.locator('.stage [data-skin]')).toHaveCount(0);
  }
});

test('modern redefines every light color in the dark block', async () => {
  const css = await readFile('src/kit/themes/modern.css', 'utf8');
  const names = (start: string) => {
    const from = css.indexOf(start);
    return [...css.slice(from, css.indexOf('\n}', from)).matchAll(/(--ws-[\w-]+):/g)].map((m) => m[1]);
  };
  const light = names('/* 1. ');
  expect(light.length).toBeGreaterThan(20);
  expect(names('/* 2. ')).toEqual(light);
});

test('windows and macos do not offer modern', async ({ page }) => {
  for (const id of ['windows/toggle-switch', 'macos/switch']) {
    await page.goto(`#/${id}`);
    await expect(page.locator('.stage .kit-view')).toBeVisible();
    await expect(page.getByLabel('테마', { exact: true })).toHaveCount(0);
  }
});

test('the floating sheet sits above the bottom edge and leaves the screen completely', async ({ page }) => {
  const stage = await open(page, 'mobile/bottom-sheet');
  await stage.getByRole('button', { name: '학습 범위 바꾸기' }).click();
  const sheet = stage.locator('.wm-sheet');
  const screen = (await stage.locator('.kit-view').boundingBox())!;
  const bottom = screen.y + screen.height;
  await expect.poll(async () => { const b = (await sheet.boundingBox())!; return Math.round(bottom - b.y - b.height); }).toBe(12);
  // 닫히는 동안 가장 멀리 간 거리를 잰다. 바닥 여백 12px 까지 내려가야 끝에서 끊기지 않는다.
  const travel = sheet.evaluate((el) => new Promise<number>((done) => {
    let last = 0;
    const height = (el as HTMLElement).offsetHeight;
    const step = () => {
      if (!el.isConnected) return done(last - height);
      last = Math.max(last, new DOMMatrix(getComputedStyle(el).transform).f);
      requestAnimationFrame(step);
    };
    step();
  }));
  await page.keyboard.press('Escape');
  expect(await travel).toBeGreaterThan(8);
});

test('the exported bundle carries the chosen theme', async ({ page }) => {
  await open(page, 'mobile/bottom-tabs');
  const link = page.getByRole('link', { name: /ZIP 다운로드/ });
  const read = () => link.evaluate(async (a) => [...new Uint8Array(await (await fetch((a as HTMLAnchorElement).href)).arrayBuffer())]);
  await expect.poll(async () => Object.keys(unzipSync(new Uint8Array(await read())))).toContain('ws/themes/modern.css');
  const files = unzipSync(new Uint8Array(await read()));
  expect(strFromU8(files['Example.tsx'])).toContain('data-skin="modern"');
  expect(strFromU8(files['Example.tsx'])).toContain("import './ws/themes/modern.css'");
  await page.getByLabel('테마', { exact: true }).selectOption('');
  await expect.poll(async () => Object.keys(unzipSync(new Uint8Array(await read())))).not.toContain('ws/themes/modern.css');
});

test('modern keeps switches as switches and fits 360px', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  for (const id of ['mobile/notification-settings', 'mobile/template-home', 'mobile/bottom-sheet', 'web/side-nav', 'web/data-table']) {
    await open(page, id, true);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), id).toBeTruthy();
  }
  const stage = await open(page, 'mobile/notification-settings');
  expect((await stage.getByRole('switch').first().boundingBox())!.width).toBeGreaterThan(40);
});
