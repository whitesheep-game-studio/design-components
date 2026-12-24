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
  // design-system이 쓰는 색(1)과 손으로 정한 색(2)이 저마다 라이트·다크 한 쌍이다.
  const colors = css.slice(css.indexOf('/* 1. '), css.indexOf('/* 3. '));
  const rules = colors.split('{').slice(1).map((rule) => [...rule.matchAll(/(--ws-[\w-]+):/g)].map((m) => m[1])).filter((n) => n.length);
  expect(rules).toHaveLength(4);
  expect(rules.flat().length).toBeGreaterThan(60);
  expect(rules[1]).toEqual(rules[0]);
  expect(rules[3]).toEqual(rules[2]);
});

test('token kit and icon set follow the chosen theme', async ({ page }) => {
  const stage = await open(page, 'mobile/token-kit');
  const swatch = (name: string) => stage.locator('.wc-tk').evaluate((el, n) => getComputedStyle(el).getPropertyValue(n).trim(), name);
  const ratio = stage.locator('.wc-tk-sw').filter({ hasText: 'ws-inverse' }).first();
  expect(await swatch('--ws-primary')).toBe('#0a5fd0');
  const modern = await ratio.innerText();
  await stage.getByRole('button', { name: '다크' }).click();
  expect(await swatch('--ws-primary')).toBe('#71b3ff');
  await stage.getByRole('button', { name: '라이트' }).click();
  await page.getByLabel('테마', { exact: true }).selectOption('');
  expect(await swatch('--ws-primary')).toBe('#206a4e');
  // 견본에 적힌 대비 값도 다시 잰다.
  await expect(ratio).not.toHaveText(modern, { useInnerText: true });

  const icons = await open(page, 'mobile/icon-set', true);
  expect(await icons.locator('.wc-ic').evaluate((el) => getComputedStyle(el).getPropertyValue('--ws-primary').trim())).toBe('#71b3ff');
});

test('modern divides hand-made cards with a line, not a box', async ({ page }) => {
  const stage = await open(page, 'mobile/place-card');
  const card = stage.locator('.ai-answer').first();
  await expect(card).toHaveCSS('box-shadow', 'none');
  await expect(card).toHaveCSS('border-top-width', '1px');
  await page.getByLabel('테마', { exact: true }).selectOption('');
  await expect(card).not.toHaveCSS('box-shadow', 'none');
});

test('windows and macos take modern but keep their own controls', async ({ page }) => {
  const look = (selector: string, name: string) => page.locator('.stage ' + selector).first().evaluate((node, key) => getComputedStyle(node).getPropertyValue(key), name);
  for (const [id, button, height, title] of [['windows/content-dialog', '.wn-btn', '32px', '.kit-win-title'], ['macos/sheet', '.wx-btn', '24px', '.kit-mac-title']]) {
    await page.goto(`#/${id}`);
    await expect(page.locator('.stage .kit-view')).toBeVisible();
    const before = [await look(button, 'background-color'), await look(button, 'border-radius'), await look(title, 'background-color')];
    await page.getByLabel('테마', { exact: true }).selectOption('modern');
    expect(await token(page, '--ws-primary')).toBe('#0a5fd0');
    expect(await look(button, 'height')).toBe(height);
    expect(await look(button, 'border-radius')).toBe('999px');
    expect(await look(title, 'background-color')).toBe('rgb(243, 243, 246)');
    await page.getByLabel('다크 모드').check();
    expect(await token(page, '--ws-primary')).toBe('#71b3ff');
    expect(await look(title, 'background-color')).toBe('rgb(37, 37, 40)');
    await page.getByLabel('다크 모드').uncheck();
    await page.getByLabel('테마', { exact: true }).selectOption('');
    await expect.poll(async () => [await look(button, 'background-color'), await look(button, 'border-radius'), await look(title, 'background-color')]).toEqual(before);
  }
});

test('desktop button order stays with the platform in modern', async ({ page }) => {
  for (const [id, open, first, last] of [['windows/content-dialog', /창 닫기/, '저장', '취소'], ['macos/sheet', /내보내기/, '취소', '내보내기']] as const) {
    await page.goto(`#/${id}`);
    await page.getByLabel('테마', { exact: true }).selectOption('modern');
    await page.locator('.stage').getByRole('button', { name: open }).click();
    const names = await page.locator('.stage [role=dialog] button').allInnerTexts();
    expect([names[0], names.at(-1)]).toEqual([first, last]);
  }
});

test('the floating sheet sits above the bottom edge and leaves the screen completely', async ({ page }) => {
  const stage = await open(page, 'mobile/bottom-sheet');
  await stage.getByRole('button', { name: '학습 범위 바꾸기' }).click();
  const sheet = stage.locator('.wm-sheet');
  const screen = (await stage.locator('.kit-view').boundingBox())!;
  const bottom = screen.y + screen.height;
  await expect.poll(async () => { const b = (await sheet.boundingBox())!; return Math.round(bottom - b.y - b.height); }).toBe(36); // 여백 12 + 홈 표시줄 24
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
