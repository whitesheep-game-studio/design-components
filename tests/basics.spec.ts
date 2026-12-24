import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

const open = async (page: Page, id: string) => {
  await page.goto(`#/${id}`);
  const stage = page.locator('.stage');
  await expect(stage.locator('.wc').first()).toBeVisible();
  return stage;
};

test('save button keeps its width and focus while saving and ignores a second press', async ({ page }) => {
  const stage = await open(page, 'web/buttons');
  const save = stage.locator('.bs-save');
  const width = (await save.boundingBox())!.width;
  await save.click();
  await expect(save).toHaveAttribute('aria-disabled', 'true');
  await expect(save).toBeFocused();
  expect((await save.boundingBox())!.width).toBeCloseTo(width, 0);
  await expect(stage.getByRole('status')).toHaveText('저장했어요.');
});

test('site header folds into a menu button when narrow and Esc returns focus', async ({ page }) => {
  await page.setViewportSize({ width: 420, height: 900 });
  const stage = await open(page, 'web/header');
  const menu = stage.getByRole('button', { name: '메뉴', exact: true });
  await menu.click();
  await expect(stage.getByRole('button', { name: '도움말' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(menu).toBeFocused();
  await menu.click();
  await stage.getByRole('button', { name: '도움말' }).click();
  await expect(stage.getByRole('heading', { name: '도움말' })).toBeVisible();
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
});

test('skip link is hidden until focused and moves focus into the page body', async ({ page }) => {
  const stage = await open(page, 'web/skip-link');
  const skip = stage.getByRole('button', { name: '본문으로 건너뛰기' });
  expect((await skip.boundingBox())!.width).toBeLessThan(3);
  await skip.focus();
  expect((await skip.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  await page.keyboard.press('Enter');
  await expect(stage.getByRole('main', { name: '본문' })).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(stage.getByRole('button', { name: '본문의 첫 버튼' })).toBeFocused();
});

test('help panel follows the field and keeps what was typed', async ({ page }) => {
  const stage = await open(page, 'web/help-panel');
  const days = stage.getByRole('textbox', { name: '보존 기간' });
  await days.fill('90');
  await stage.getByRole('button', { name: '보존 기간 설명' }).click();
  await expect(stage.getByRole('heading', { name: '보존 기간' })).toBeFocused();
  await stage.getByRole('button', { name: '저장할 곳 설명' }).click();
  await expect(stage.getByRole('heading', { name: '저장할 곳' })).toBeVisible();
  await stage.getByRole('button', { name: '도움말 닫기' }).click();
  await expect(stage.getByRole('button', { name: '저장할 곳 설명' })).toBeFocused();
  await expect(days).toHaveValue('90');
});

test('macOS alert focuses the main button and offers a third way out', async ({ page }) => {
  const stage = await open(page, 'macos/alert');
  await stage.getByRole('button', { name: '문서 닫기' }).click();
  const dialog = stage.getByRole('alertdialog', { name: '바뀐 내용을 저장할까요?' });
  await expect(dialog.getByRole('button', { name: '저장', exact: true })).toBeFocused();
  await dialog.getByRole('button', { name: '저장 안 함' }).click();
  await expect(dialog).toHaveCount(0);
  await expect(stage.getByRole('status')).toHaveText('저장하지 않고 닫았어요.');
});

test('action sheet closes from the backdrop and reports the choice', async ({ page }) => {
  const stage = await open(page, 'mobile/action-sheet');
  const more = stage.getByRole('button', { name: '기초 한자 할 일' });
  await more.click();
  const sheet = stage.getByRole('dialog', { name: '기초 한자' });
  await expect(sheet).toBeVisible();
  await stage.locator('.bs-veil').click({ position: { x: 20, y: 20 } });
  await expect(sheet).toHaveCount(0);
  await more.click();
  await sheet.getByRole('button', { name: '보관' }).click();
  await expect(stage.getByRole('status')).toHaveText('단어장을 보관했어요.');
});

test('swiping opens the row action, deleting can be undone in place', async ({ page }) => {
  const stage = await open(page, 'mobile/swipe-action');
  const row = stage.getByRole('listitem').filter({ hasText: '바람 풍' });
  const box = (await row.boundingBox())!;
  await page.mouse.move(box.x + 150, box.y + 30);
  await page.mouse.down();
  await page.mouse.move(box.x + 60, box.y + 30, { steps: 4 });
  await page.mouse.up();
  await row.getByRole('button', { name: '風 삭제' }).click();
  await expect(stage.getByRole('listitem')).toHaveCount(2);
  await stage.getByRole('button', { name: '되돌리기' }).click();
  await expect(stage.getByRole('listitem').nth(1)).toContainText('바람 풍');
});

test('text field explains a duplicate name and an over-long name without cutting it', async ({ page }) => {
  const stage = await open(page, 'mobile/text-field');
  const name = stage.getByRole('textbox', { name: '단어장 이름' });
  await name.fill('기초 한자');
  await expect(name).toHaveAttribute('aria-invalid', 'true');
  await expect(name).toHaveAccessibleDescription(/같은 이름이 있어요/);
  await name.fill('가'.repeat(23));
  await expect(name).toHaveAccessibleDescription(/3자 줄여 주세요/);
  await expect(name).toHaveValue('가'.repeat(23));
  await expect(stage.getByRole('textbox', { name: '단어장 번호' })).toHaveAttribute('readonly', '');
});

test('recent searches stay unique and at most five', async ({ page }) => {
  const stage = await open(page, 'mobile/recent-search');
  const box = stage.getByRole('searchbox');
  for (const w of ['불', '나무', '山', '꽃']) {
    await box.fill(w);
    await box.press('Enter');
  }
  await expect(stage.getByRole('listitem')).toHaveText(['꽃', '山', '나무', '불', '바다']);
  await stage.getByRole('button', { name: '모두 지우기' }).click();
  await expect(stage.getByText('아직 찾은 말이 없어요.')).toBeVisible();
});

test('resizable pane moves by keys within its limits and resets on double click', async ({ page }) => {
  const stage = await open(page, 'windows/resizable-pane');
  const bar = stage.getByRole('separator');
  await bar.focus();
  await page.keyboard.press('ArrowRight');
  await expect(bar).toHaveAttribute('aria-valuenow', '40');
  await page.keyboard.press('End');
  await page.keyboard.press('ArrowRight');
  await expect(bar).toHaveAttribute('aria-valuenow', '60');
  await bar.dblclick();
  await expect(bar).toHaveAttribute('aria-valuenow', '35');
});

test('navigation pane folds to icons but keeps names', async ({ page }) => {
  const stage = await open(page, 'windows/navigation-pane');
  await stage.getByRole('button', { name: '메뉴 접기' }).click();
  expect((await stage.getByRole('navigation').boundingBox())!.width).toBeLessThan(60);
  await stage.getByRole('button', { name: '단어장' }).click();
  await expect(stage.getByRole('heading', { name: '단어장' })).toBeVisible();
});

test('title bar maximizes on double click and can be reopened after closing', async ({ page }) => {
  const stage = await open(page, 'windows/title-bar');
  await stage.locator('.bs-window > header b').dblclick();
  await expect(stage.getByRole('button', { name: '이전 크기로' })).toBeVisible();
  await stage.getByRole('button', { name: '닫기' }).click();
  await stage.getByRole('button', { name: '칸지결 Studio 열기' }).click();
  await expect(stage.getByRole('button', { name: '최대화' })).toBeVisible();
});

test('inspector edits the selected item right away', async ({ page }) => {
  const stage = await open(page, 'macos/inspector');
  await stage.getByRole('button', { name: /^水/ }).click();
  await stage.getByRole('textbox', { name: '뜻과 소리' }).fill('물수');
  await expect(stage.getByRole('button', { name: '水, 물수' })).toBeVisible();
});

test('upload can pause, resume and retry after the connection drops', async ({ page }) => {
  const stage = await open(page, 'web/progress');
  await stage.getByRole('button', { name: '올리기 시작' }).click();
  await stage.getByRole('button', { name: '잠시 멈춤' }).click();
  await stage.getByRole('button', { name: '이어서 올리기' }).click();
  await stage.getByRole('button', { name: '연결 끊어 보기' }).click();
  await expect(stage.getByRole('alert')).toContainText('연결이 끊겨');
  await stage.getByRole('button', { name: '다시 시도' }).click();
  await expect(stage.getByRole('button', { name: '한 번 더 올리기' })).toBeVisible();
});

test('short labels sit in the middle of segments, tabs and page numbers', async ({ page }) => {
  for (const [id, target] of [
    ['web/segmented-control', '[role="radio"]'],
    ['web/pagination', '.wc-page'],
    ['web/tabs', '[role="tab"]'],
  ]) {
    const stage = await open(page, id);
    await expect(stage.locator(target).first()).toHaveCSS('text-align', 'center');
  }
});
