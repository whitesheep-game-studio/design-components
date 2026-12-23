import { expect, test, type Page } from '@playwright/test';

/** 2026-12-23 전수검수에서 나온 문제가 되돌아오지 않는지 본다. */
const open = async (page: Page, id: string) => {
  await page.goto(`#/${id}`);
  await expect(page.locator('.stage .kit-view')).toBeVisible();
  return page.locator('.stage');
};

/** 가운데서 바깥으로 짚어 실제로 눌리는 높이를 잰다. */
const hitHeight = (page: Page, selector: string) =>
  page.locator('.stage').locator(selector).first().evaluate((el) => {
    el.scrollIntoView({ block: 'center' });
    const r = el.getBoundingClientRect();
    const x = r.x + r.width / 2, y = r.y + r.height / 2;
    const hit = (dy: number) => el.contains(document.elementFromPoint(x, y + dy));
    let up = 0, down = 0;
    while (up < 60 && hit(-up - 1)) up++;
    while (down < 60 && hit(down + 1)) down++;
    return up + down + 1;
  });

for (const [id, selector, min] of [
  ['mobile/list-item', '.wc-switch', 48], ['mobile/notification', '.wc-switch', 48], ['mobile/tag-input', '.wc-tag > button', 48],
  ['mobile/token-field', '.h2-tok > button', 48], ['mobile/search-scope', '.hg-scope button', 48], ['mobile/widget', '.hg-w-btn', 48],
  ['mobile/token-kit', '.wc-tk-mode button', 48], ['mobile/color-picker', '.hg-accent-btn', 48], ['mobile/liquid-glass', '.lg-modes button', 48],
  ['macos/panel', '.hg-panel-close', 24], ['macos/switch', '.wc-switch', 24], ['windows/toggle-switch', '.wc-switch', 24],
] as const)
  test(`${id} touch target is at least ${min}`, async ({ page }) => {
    await open(page, id);
    // 소수점 좌표에서는 한 칸 모자라게 잴 수 있다.
    expect(await hitHeight(page, selector)).toBeGreaterThanOrEqual(min - 1);
  });

test('skeleton avatars stay round and rows keep a visible divider', async ({ page }) => {
  for (const id of ['web/skeleton', 'windows/skeleton', 'macos/skeleton']) {
    const stage = await open(page, id);
    const avatar = stage.locator('.wc-avatar-i, .wc-sk.is-avatar').first();
    const box = (await avatar.boundingBox())!;
    expect(Math.abs(box.width - box.height)).toBeLessThan(1);
    expect(await stage.locator('.wc-line').nth(1).evaluate((el) => getComputedStyle(el).backgroundImage)).toContain('linear-gradient');
  }
});

test('battle result keeps the main button in the middle', async ({ page }) => {
  const stage = await open(page, 'web/battle-result');
  const center = async (s: string) => { const b = (await stage.locator(s).boundingBox())!; return b.x + b.width / 2; };
  expect(Math.abs((await center('.bt-end > .is-wide')) - (await center('.bt-end')))).toBeLessThan(1);
});

test('destructive confirm says what is lost and uses the danger color', async ({ page }) => {
  const stage = await open(page, 'mobile/confirm');
  await stage.getByRole('button', { name: '기록 초기화' }).click();
  const dialog = stage.getByRole('dialog');
  await expect(dialog).toHaveAccessibleDescription(/되돌릴 수 없어요/);
  await expect(dialog.getByRole('button', { name: '취소' })).toBeFocused();
  await expect(dialog.getByRole('button', { name: '초기화' })).toHaveClass(/danger/);
});

test('org chart focuses the tree item itself and moves by keys', async ({ page }) => {
  const stage = await open(page, 'web/org-chart');
  await stage.getByRole('treeitem', { selected: true }).focus();
  await page.keyboard.press('ArrowLeft');
  await expect(stage.getByRole('treeitem', { name: /^개발실/ })).toBeFocused();
});

test('share sheet is modal and keeps focus inside', async ({ page }) => {
  const stage = await open(page, 'mobile/share-sheet');
  await stage.getByRole('button', { name: '공유' }).click();
  const dialog = stage.getByRole('dialog', { name: '공유' });
  await expect(dialog).toHaveAttribute('aria-modal', 'true');
  await expect(dialog.getByRole('button', { name: '닫기' })).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  expect(await dialog.evaluate((el) => el.contains(document.activeElement))).toBe(true);
  await page.keyboard.press('Escape');
  await expect(stage.getByRole('button', { name: '공유' })).toBeFocused();
});

test('shortcut hints follow the platform', async ({ page }) => {
  await expect((await open(page, 'macos/command-palette')).locator('.bz-open kbd')).toHaveText('⌘K');
  await expect((await open(page, 'windows/command-palette')).locator('.bz-open kbd')).toHaveText('Ctrl K');
  await expect((await open(page, 'mobile/command-palette')).locator('.bz-open kbd')).toHaveCount(0);
  await expect((await open(page, 'mobile/tag-input')).locator('.wc-tagbox')).not.toContainText('Enter');
});

test('tables have a name and column headers have a scope', async ({ page }) => {
  for (const id of ['web/leaderboard', 'web/pivot-table', 'web/data-table']) {
    const stage = await open(page, id);
    await expect(stage.getByRole('table').first()).toHaveAccessibleName(/.+/);
    expect(await stage.locator('thead th:not([scope])').count()).toBe(0);
  }
});
