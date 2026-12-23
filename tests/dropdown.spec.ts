import { expect, test } from '@playwright/test';

// 어느 컴포넌트에서 열어도 목록 표면과 줄이 같아야 한다. 값은 src/kit/tokens.css 의 --ws-pop-* · --ws-opt-*.
const ROW = { web: '40px', mobile: '48px', windows: '32px', macos: '28px' } as const;
const LISTS = [
  ['web', 'combobox', '[role=combobox]'],
  ['web', 'menu', '[aria-haspopup=menu]'],
  ['web', 'context-menu', '[aria-haspopup=menu]'],
  ['web', 'block-editor', '[aria-haspopup=menu]'],
  ['web', 'conversation-history', '[data-menu]'],
  ['mobile', 'long-press-menu', '[aria-haspopup=menu]'],
  ['windows', 'combo-box', '[aria-haspopup=listbox]'],
  ['windows', 'menu-bar', '[aria-haspopup=menu]'],
  ['macos', 'combo-box', '[role=combobox]'],
  ['macos', 'pull-down-menu', '[aria-haspopup=menu]'],
  ['macos', 'context-menu', '[aria-haspopup=menu]'],
] as const;

for (const [platform, id, trigger] of LISTS) {
  test(`${platform}/${id} uses the shared dropdown list`, async ({ page }) => {
    await page.goto(`#/${platform}/${id}`);
    await page.locator(`.ws ${trigger}`).first().click();
    const list = page.locator('.ws .ws-pop');
    await expect(list).toBeVisible();
    await expect(list).toHaveCSS('border-radius', platform === 'web' || platform === 'mobile' ? '12px' : '8px');
    await expect(list.locator('.ws-opt').first()).toHaveCSS('min-height', ROW[platform]);
  });
}

test('every native select in the kit shares one field and keeps keyboard selection', async ({ page }) => {
  for (const id of ['select', 'filter-bar', 'query-builder', 'kanban-board', 'audio-player', 'template-form']) {
    await page.goto(`#/web/${id}`);
    await expect(page.locator('.ws select').first()).toBeVisible();
    await expect(page.locator('.ws select:not(.ws-select)')).toHaveCount(0);
    await expect(page.locator('.ws select').first()).toHaveCSS('min-height', '44px');
  }
  await page.goto('#/web/select');
  const select = page.locator('.ws select');
  await select.focus();
  await page.keyboard.press('Space');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await expect(select).toHaveValue('학습 앱');
});
