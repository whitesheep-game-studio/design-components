import { expect, test, type Page } from '@playwright/test';

/** 새 컴포넌트 128종과 modern 테마 검수에서 나온 문제가 되돌아오지 않게 지킨다. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto('about:blank');
  await page.goto(`#/${platform}/${id}`);
  const s = page.locator('.stage .kit-view');
  await expect(s).toBeVisible();
  return s;
};
const state = (s: Awaited<ReturnType<typeof open>>, label: string) => s.getByLabel('상태', { exact: true }).selectOption({ label });

test('being safe is told only once the line is back', async ({ page }) => {
  const s = await open(page, 'disaster-alert');
  await s.getByRole('button', { name: 'English' }).click();
  await state(s, '오프라인');
  await expect(s.getByText('You are offline')).toBeVisible();
  await s.getByRole('button', { name: 'Tell others I am safe' }).click();
  await expect(s.getByText(/Not sent yet/)).toBeVisible();
  await expect(s.getByText(/We told 3/)).toHaveCount(0);
  await state(s, '정상');
  await expect(s.getByText(/Back online\. We told 3/)).toBeVisible();
});

test('a cut line never says a home was made safe', async ({ page }) => {
  const s = await open(page, 'home-alert');
  await s.getByText('물', { exact: true }).click();
  await state(s, '오프라인');
  await expect(s.getByRole('button', { name: /수도 밸브/ })).toBeDisabled();
  await expect(s.getByText(/밸브를 잠갔어요/)).toHaveCount(0);
});

test('a report and a refund are not received while offline', async ({ page }) => {
  let s = await open(page, 'report-form');
  await state(s, '오프라인');
  await s.getByText('나나 다른 사람을 괴롭혀요').click();
  await s.getByRole('button', { name: '신고하기' }).click({ force: true });
  await expect(s.getByText(/접수 번호/)).toHaveCount(0);
  s = await open(page, 'order-problem');
  await state(s, '오프라인');
  await s.getByText('떡볶이').click();
  await s.getByText('빠졌어요').click();
  await s.getByRole('button', { name: /알리기|돌려받기$/ }).last().click({ force: true });
  await expect(s.getByText(/접수 번호/)).toHaveCount(0);
});

test('joining a known trouble offline is kept, not sent', async ({ page }) => {
  const s = await open(page, 'street-report');
  await s.getByText('가로등이 꺼졌어요').click();
  await s.getByRole('button', { name: '지금 여기' }).click();
  await state(s, '오프라인');
  await s.getByRole('button', { name: '나도 함께 알리기' }).click();
  await expect(s.getByRole('heading', { name: '이 기기에 적어 두었어요' })).toBeFocused();
});

test('a shop risk stays in sight before anything is picked', async ({ page }) => {
  const s = await open(page, 'allergy-filter');
  for (const on of await s.getByRole('checkbox', { checked: true }).all()) await on.uncheck({ force: true });
  await expect(s.getByText(/새우를 다루는 곳에서 만들어요/)).toBeVisible();
});

test('the way to pay is fixed while paying', async ({ page }) => {
  const s = await open(page, 'tax-bill');
  await s.getByRole('button', { name: '내러 가기' }).click();
  await s.getByRole('button', { name: '182,000원 내기' }).click();
  await expect(s.getByRole('radio', { name: /두 번에 나누어/ })).toBeDisabled();
  await expect(s.getByRole('heading', { name: '182,000원을 냈어요' })).toBeFocused();
});

test('an undone lineup is not called saved', async ({ page }) => {
  const s = await open(page, 'lineup-board');
  await s.getByRole('button', { name: /10번 김하늘/ }).click();
  await s.getByRole('button', { name: /박노을/ }).click();
  await s.getByRole('button', { name: '저장', exact: true }).click();
  await s.getByRole('button', { name: '되돌리기' }).click();
  await expect(s.getByText('저장 안 함')).toBeVisible();
  await expect(s.getByRole('button', { name: '저장', exact: true })).toBeEnabled();
});

test('a retry really sends again', async ({ page }) => {
  let s = await open(page, 'certificate-issue');
  await state(s, '실패');
  await s.getByRole('button', { name: '다시 떼기' }).click();
  await expect(s.getByRole('heading', { name: /뗐어요/ })).toBeFocused();
  s = await open(page, 'parking-pay');
  await state(s, '실패');
  await s.getByRole('button', { name: '다시 내기' }).click();
  await expect(s.getByRole('heading', { name: /까지 나가 주세요/ })).toBeFocused();
});

test('the place that runs dry is the one named', async ({ page }) => {
  const s = await open(page, 'charge-plan');
  await s.getByRole('checkbox', { name: /추운 날/ }).check();
  await s.getByRole('slider').fill('30');
  await expect(s.getByRole('alert')).toContainText('바다마을에 닿기 전에 배터리가 떨어져요');
});

test('sending a request keeps the focus on its button', async ({ page }) => {
  const s = await open(page, 'api-tester');
  await s.getByRole('button', { name: '보내기', exact: true }).focus();
  await page.keyboard.press('Enter');
  await expect(s.getByRole('button', { name: '보내는 중' }).or(s.getByRole('button', { name: '보내기', exact: true }))).toBeFocused();
});

test('modern shows a half-picked box, hides hidden ones and keeps danger framed', async ({ page }) => {
  const s = await open(page, 'data-table');
  await page.getByLabel('테마', { exact: true }).selectOption('modern');
  const boxes = s.locator("input[type='checkbox']");
  if (await boxes.count() > 1) {
    await boxes.nth(1).check();
    await expect(boxes.first()).toHaveJSProperty('indeterminate', true);
    expect(await boxes.first().evaluate((el) => getComputedStyle(el, '::after').width)).toBe('11px');
  }
  // 고른 테마는 부품을 옮겨도 이어진다.
  const food = await open(page, 'allergy-filter');
  await expect(food).toHaveAttribute('data-skin', 'modern');
  await expect(food.locator('input.wc-visually-hidden').first()).toHaveCSS('position', 'absolute');
  const alert = await open(page, 'disaster-alert');
  await expect(alert.locator('.ci-danger')).not.toHaveCSS('box-shadow', 'none');
});
