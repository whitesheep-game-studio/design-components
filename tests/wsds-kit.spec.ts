import { test, expect } from '@playwright/test';

// WSDS 0.1.3 명세로 추가한 공통 컴포넌트의 핵심 상호작용. 예제는 .stage 안에서만 찾는다.
test('switch toggles immediately and disabled switch stays put', async ({ page }) => {
  await page.goto('#/windows/toggle-switch');
  const stage = page.locator('.stage');
  const dark = stage.getByRole('switch', { name: '어두운 화면' });
  await expect(dark).toHaveAttribute('aria-checked', 'false');
  await dark.click();
  await expect(dark).toHaveAttribute('aria-checked', 'true');
  await expect(stage.getByRole('switch', { name: '자동 동기화' })).toBeDisabled();
});

test('menu opens on first item, moves with arrows and Esc returns focus', async ({ page }) => {
  await page.goto('#/web/menu');
  const stage = page.locator('.stage');
  const trigger = stage.getByRole('button', { name: '파일 동작 더보기' });
  await trigger.click();
  await expect(stage.getByRole('menuitem', { name: /이름 바꾸기/ })).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(stage.getByRole('menuitem', { name: /복제/ })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(stage.getByRole('menu')).toHaveCount(0);
  await expect(trigger).toBeFocused();
});

test('picker selects with keyboard and shows the value', async ({ page }) => {
  await page.goto('#/mobile/picker');
  const stage = page.locator('.stage');
  await stage.getByRole('button', { name: /배송 국가/ }).click();
  const list = stage.getByRole('listbox');
  await list.focus();
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await expect(list).toHaveCount(0);
  await expect(stage.getByRole('button', { name: /배송 국가 일본/ })).toBeFocused();
});

test('date picker moves by arrow keys and blocks past dates', async ({ page }) => {
  await page.goto('#/macos/date-picker');
  const stage = page.locator('.stage');
  await stage.getByRole('button', { name: '달력에서 고르기' }).click();
  await expect(stage.getByRole('button', { name: '2026년 12월 24일' })).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('Enter');
  await expect(stage.getByLabel('방문 예약일')).toHaveValue('2026-12-25');
  await stage.getByLabel('방문 예약일').fill('2026-12-01');
  await expect(stage.getByText('오늘부터 2027-03-31까지 고를 수 있어요.')).toBeVisible();
});

test('wizard validates the current step before moving on', async ({ page }) => {
  await page.goto('#/web/wizard');
  const stage = page.locator('.stage');
  await stage.getByRole('button', { name: '다음' }).click();
  await expect(stage.getByText('이메일 형식을 확인해 주세요.')).toBeVisible();
  await stage.getByLabel('이메일').fill('sky@example.com');
  await stage.getByRole('button', { name: '다음' }).click();
  await expect(stage.getByRole('heading', { name: '프로필' })).toBeFocused();
  await expect(stage.locator('[aria-current="step"]')).toContainText('프로필');
});

test('search reports result count and offers a way out of no results', async ({ page }) => {
  await page.goto('#/macos/search-field');
  const stage = page.locator('.stage');
  const box = stage.getByRole('combobox', { name: '주문 검색' });
  await box.fill('키보드');
  await page.keyboard.press('Enter');
  await expect(stage.getByText('결과 1건')).toBeVisible();
  await box.fill('없는상품');
  await page.keyboard.press('Enter');
  await expect(stage.getByText(/맞는 주문이 없어요/)).toBeVisible();
});

test('dynamic island expands from compact and collapses from outside', async ({ page }) => {
  await page.goto('#/mobile/island-compact');
  const stage = page.locator('.stage');
  await stage.getByRole('button', { name: '집중 학습 펼치기' }).click();
  const group = stage.getByRole('group', { name: /집중 학습 타이머/ });
  await expect(group).toBeVisible();
  await stage.getByRole('button', { name: '확장 닫기' }).click();
  await expect(stage.getByRole('button', { name: '집중 학습 펼치기' })).toBeVisible();
});

test('iPhone Duo keeps the selected kanji when the device opens', async ({ page }) => {
  await page.goto('#/mobile/iphone-duo');
  const stage = page.locator('.stage');
  await stage.getByRole('option', { name: /빌 공/ }).click();
  await expect(stage.getByRole('heading', { name: '빌 공' })).toBeVisible();
  await stage.getByRole('radio', { name: '펼침', exact: true }).click();
  await expect(stage.getByRole('option', { name: /빌 공/ })).toHaveAttribute('aria-selected', 'true');
  await expect(stage.getByRole('heading', { name: '빌 공' })).toBeVisible();
});
