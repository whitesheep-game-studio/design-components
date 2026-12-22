import { test, expect } from '@playwright/test';

const ids = ['home', 'list', 'detail', 'search', 'form', 'onboarding', 'purchase', 'stats'];

// 모든 템플릿은 상태마다 화면이 있고, 폰 폭에서 가로로 넘치지 않으며, 나쁜 예에는 이유가 있다.
for (const id of ids) {
  test(`template ${id} renders every state and explains the bad example`, async ({ page }) => {
    await page.goto(`#/mobile/template-${id}`);
    const stage = page.locator('.stage');
    const screen = stage.locator('.tp-screen');
    const state = stage.getByLabel('상태', { exact: true });
    const fits = () => screen.evaluate((el) => [el, ...el.querySelectorAll('.tp-body')].every((n) => n.scrollWidth <= n.clientWidth));
    await expect(state).toBeVisible();
    const values = await state.locator('option').evaluateAll((els) => els.map((el) => (el as HTMLOptionElement).value));
    expect(values[0]).toBe('normal');
    if (id !== 'onboarding') expect(values).toEqual(expect.arrayContaining(['loading', 'error']));
    for (const value of values) {
      await state.selectOption(value);
      expect(await fits(), `${id}/${value} overflows`).toBe(true);
      if (value === 'loading' && id !== 'form') await expect(screen.getByText(/불러오는 중/)).toHaveCount(1);
      if (value === 'error') {
        await screen.getByRole('button', { name: '다시 시도' }).click();
        await expect(state).toHaveValue('normal');
      }
    }
    await stage.getByLabel('나쁜 예 보기').check();
    await expect(stage.getByRole('note', { name: '나쁜 예인 이유' }).getByRole('listitem')).toHaveCount(2);
    await expect(screen).toHaveAttribute('data-example', 'bad');
    expect(await fits(), `${id}/bad overflows`).toBe(true);
  });
}

test('list template filters, reports the count and clears an empty result', async ({ page }) => {
  await page.goto('#/mobile/template-list');
  const stage = page.locator('.stage');
  await stage.getByRole('button', { name: '동사', exact: true }).click();
  await expect(stage.getByText('단어 2개')).toBeVisible();
  await stage.getByLabel('단어 찾기').fill('없는말');
  await stage.getByRole('button', { name: '조건 지우기' }).click();
  await expect(stage.getByText('단어 5개')).toBeVisible();
});

test('form template focuses the first invalid field and ties the error to it', async ({ page }) => {
  await page.goto('#/web/template-form');
  const stage = page.locator('.stage');
  await stage.getByRole('button', { name: '만들기' }).click();
  const name = stage.getByLabel('단어장 이름');
  await expect(name).toBeFocused();
  await expect(name).toHaveAccessibleDescription('단어장 이름을 입력해 주세요.');
  await name.fill('여행');
  await expect(stage.getByText('단어장 이름을 입력해 주세요.')).toHaveCount(0);
  await stage.getByRole('checkbox', { name: /나만 볼 수/ }).check();
  await stage.getByRole('button', { name: '만들기' }).click();
  await expect(stage.getByText('단어장을 만들었어요.')).toBeVisible();
});

test('detail template moves focus to the heading from the side contents', async ({ page }) => {
  await page.goto('#/web/template-detail');
  const stage = page.locator('.stage');
  await stage.getByRole('navigation', { name: '목차' }).getByRole('button', { name: '예문' }).click();
  await expect(stage.getByRole('heading', { name: '예문' })).toBeFocused();
});

test('purchase template shows the total on the button and onboarding can be skipped', async ({ page }) => {
  await page.goto('#/mobile/template-purchase');
  const stage = page.locator('.stage');
  await stage.getByRole('radio', { name: /연간/ }).check();
  await expect(stage.getByRole('button', { name: '연간 39,000원 구독하기' })).toBeVisible();
  await expect(stage.getByRole('button', { name: '구매 복원' })).toBeVisible();
  await page.goto('#/mobile/template-onboarding');
  await stage.getByRole('button', { name: '건너뛰기' }).click();
  await expect(stage.getByText('준비됐어요')).toBeVisible();
});
