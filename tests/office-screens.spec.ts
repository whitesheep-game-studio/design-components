import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 업무 분야 15개의 대표 화면. */
const IDS = 'accounting hr attendance logistics costing production crm sales scm trade purchase-ledger year-end-tax corporate-tax payroll statements'.split(' ').map((n) => `screen-${n}`);
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
type Stage = Awaited<ReturnType<typeof open>>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const num = (t: string) => Number(t.replace(/[^\d]/g, ''));

for (const [id, button, after] of [
  ['accounting', '1228-2 전표 확인하기', '확인했어요'],
  ['attendance', '하늘 님에게 물어보기', '하늘 님에게 물어봤어요'],
  ['production', '3라인 다시 돈다고 적기', '다시 돈다고 적었어요'],
  ['scm', '나무판 500장 주문하기', '주문했어요'],
  ['trade', '원산지증명서 부탁하기', '원산지증명서를 부탁했어요'],
  ['year-end-tax', '월세 서류 넣기', '월세 서류를 넣었어요'],
  ['payroll', '금액을 확인했어요', '금액을 확인했어요'],
]) test(`${id}: the main job is done once and focus goes to the title`, async ({ page }) => {
  const s = await open(page, `screen-${id}`);
  await s.getByRole('button', { name: button }).click();
  await expect(s.locator('.os-foot')).toHaveText(new RegExp(after));
  await expect(s.getByRole('button', { name: button })).toHaveCount(0);
  await expect(heading(s)).toBeFocused();
});

test('table totals are the sum of their rows', async ({ page }) => {
  for (const [id, cols] of [['accounting', [2]], ['costing', [1, 2]], ['purchase-ledger', [2, 3]], ['payroll', [1, 2, 3, 4]]] as [string, number[]][]) {
    const s = await open(page, `screen-${id}`);
    for (const c of cols) {
      const cells = await s.locator(`tbody tr > :nth-child(${c + 1})`).allTextContents();
      expect(cells.reduce((n, t) => n + num(t), 0), `${id} ${c}`).toBe(num(await s.locator(`tfoot tr > :nth-child(${c + 1})`).innerText()));
    }
  }
});

test('assets equal debts plus capital, and the other statement opens', async ({ page }) => {
  const s = await open(page, 'screen-statements');
  const cell = async (name: string) => num(await s.getByRole('row', { name: new RegExp(`^${name}`) }).locator('td').first().innerText());
  expect(await cell('부채 합계') + await cell('자본 합계')).toBe(await cell('자산 합계'));
  await s.getByRole('button', { name: '손익계산서' }).click();
  await expect(s.getByRole('row', { name: /^당기순이익/ })).toContainText('220');
});

test('a deal moves one stage and the month total follows', async ({ page }) => {
  const s = await open(page, 'screen-sales');
  await s.getByRole('button', { name: '도서관 서가, 계약 쪽으로 옮기기' }).click();
  await expect(heading(s)).toHaveText('이번 달 계약 3,900만 원');
  await expect(heading(s)).toBeFocused();
});

for (const platform of ['web', 'mobile', 'windows', 'macos']) {
  test(`${platform}: every office screen has its states and fits 360px`, async ({ page }) => {
    test.slow();
    await page.setViewportSize({ width: 360, height: 800 });
    for (const id of IDS) {
      const s = await open(page, id, platform);
      expect(await s.locator('.wc.os').first().evaluate((e) => e.scrollWidth - e.clientWidth), id).toBeLessThanOrEqual(1);
      for (const label of ['로딩', '빈 상태', '오류']) await s.getByLabel('상태', { exact: true }).selectOption({ label });
      await s.getByRole('button', { name: /다시/ }).first().click();
      await expect(s.locator('.wc.os').first()).toBeVisible();
    }
  });
}
