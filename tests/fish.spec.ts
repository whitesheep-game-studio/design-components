import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 생선가게 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'fish-check fish-prep origin-sign live-tank ice-bed shell-purge catch-size raw-board'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();
const chip = (s: Stage, group: RegExp, v: string) => s.getByRole('group', { name: group }).getByRole('button', { name: v, exact: true }).click();
const button = (s: Stage, name: string | RegExp) => s.getByRole('button', { name });

test('all four places are looked at before fish goes on display, and nothing is called fit for raw', async ({ page }) => {
  const s = await open(page, 'fish-check');
  await chip(s, /눈/, '맑고 볼록해요');
  await chip(s, /아가미/, '붉고 축축해요');
  await chip(s, /살/, '누르면 다시 올라와요');
  await expect(button(s, '진열했어요')).toHaveCount(0);
  await chip(s, /냄새/, '바다 냄새가 약하게 나요');
  await expect(heading(s)).toHaveText('진열해도 돼요');
  await expect(s.getByText(/회로 팔지는 따로 정해요/).first()).toBeVisible();
  await go(s, '진열했어요');
  await expect(s.getByText('본 것을 적어 뒀어요')).toBeVisible();
});

test('one bad place or one unsure answer sets the fish aside', async ({ page }) => {
  const s = await open(page, 'fish-check');
  await chip(s, /눈/, '흐리거나 꺼졌어요');
  await expect(heading(s)).toHaveText('팔지 않고 따로 둬요');
  await expect(button(s, '진열했어요')).toHaveCount(0);
  await state(page, '모름');
  await expect(heading(s)).toHaveText('다른 사람과 함께 봐요');
  await expect(button(s, '진열했어요')).toHaveCount(0);
  await go(s, '살 다시 보기');
  await chip(s, /살/, '누르면 다시 올라와요');
  await expect(heading(s)).toHaveText('진열해도 돼요');
});

test('head and salt are asked, and the order is read back before the knife', async ({ page }) => {
  const s = await open(page, 'fish-prep');
  await chip(s, /할 요리/, '조림');
  await expect(heading(s)).toHaveText('토막 내기');
  await expect(s.getByRole('group', { name: /머리/ }).locator('[aria-pressed="true"]')).toHaveCount(0);
  await go(s, '손님께 되묻기');
  await expect(s.getByText('아직 묻지 않은 것: 머리, 소금')).toBeVisible();
  await chip(s, /머리/, '가져가요');
  await chip(s, /소금/, '뿌려요');
  await go(s, '손님께 되묻기');
  await expect(s.getByText('고등어 2마리, 토막 내기. 머리는 가져가요. 소금은 뿌려요').first()).toBeVisible();
  await expect(button(s, '다 했어요')).toHaveCount(0);
  await go(s, '맞아요');
  await go(s, '다 했어요');
  await expect(button(s, '다음 손님')).toBeVisible();
});

test('a small origin is made bigger before the sign goes up', async ({ page }) => {
  const s = await open(page, 'origin-sign');
  await chip(s, /푯말/, '광어');
  await expect(heading(s)).toHaveText('글자가 작아요');
  await expect(button(s, '푯말을 붙였어요')).toHaveCount(0);
  await go(s, '30pt로 키우기');
  await expect(s.locator('.fm-sign span')).toHaveCSS('font-size', '30px');
  await go(s, '푯말을 붙였어요');
  await expect(s.getByText('광어를 팔 수 있어요')).toBeVisible();
});

test('two origins of one kind are split, and an unknown origin is asked about', async ({ page }) => {
  const s = await open(page, 'origin-sign');
  await chip(s, /푯말/, '우럭');
  await expect(button(s, '푯말을 붙였어요')).toHaveCount(0);
  await go(s, '칸을 나눴어요');
  await expect(button(s, '푯말을 붙였어요')).toBeVisible();
  await chip(s, /푯말/, '갈치');
  await expect(button(s, '푯말을 붙였어요')).toHaveCount(0);
  await go(s, '새벽수산에 전화하기');
  await expect(heading(s)).toHaveText('답을 기다려요');
});

test('oxygen comes first, and only a new reading ends it', async ({ page }) => {
  const s = await open(page, 'live-tank');
  await expect(heading(s)).toHaveText('산소가 낮아요');
  await expect(s.getByText('그다음: 물 온도')).toBeVisible();
  await go(s, '했어요');
  await expect(heading(s)).toHaveText('산소를 다시 재요');
  await go(s, /다시 쟀어요/);
  await expect(heading(s)).toHaveText('물 온도가 높아요');
  await go(s, '했어요');
  await go(s, /다시 쟀어요/);
  await expect(heading(s)).toHaveText('범위 안이에요');
});

test('a dead fish is taken out first, and an old reading is never used', async ({ page }) => {
  const s = await open(page, 'live-tank');
  await chip(s, /수조/, '도미 수조');
  await go(s, '빼서 따로 뒀어요');
  await expect(heading(s)).toHaveText('범위 안이에요');
  await chip(s, /수조/, '조개 수조');
  await expect(heading(s)).toHaveText('값이 오지 않아요');
  await go(s, '직접 쟀어요');
  await expect(heading(s)).toHaveText('범위 안이에요');
});

test('warm fish on ice is asked since when, and cooked food moves away from raw', async ({ page }) => {
  const s = await open(page, 'ice-bed');
  await go(s, '얼음을 채웠어요');
  await expect(s.getByText('30분 뒤에 온도를 다시 재요').first()).toBeVisible();
  await go(s, /^조기/);
  await expect(heading(s)).toHaveText('생선이 따뜻해요');
  await expect(button(s, /채웠어요$|빼 뒀어요$/).filter({ hasText: /^(얼음을|빼)/ })).toHaveCount(0);
  await chip(s, /언제부터/, '잘 모르겠어요');
  await go(s, '빼 뒀어요');
  await expect(s.getByText('사장님께 알리고 정해요').first()).toBeVisible();
  await go(s, /^훈제 연어/);
  await expect(heading(s)).toHaveText('날것과 떼어 둬요');
  await go(s, '떼어 뒀어요');
  await expect(s.getByText('집게와 접시도 따로 써요').first()).toBeVisible();
});

test('salt follows the water, and shells are sorted before packing', async ({ page }) => {
  const s = await open(page, 'shell-purge');
  await expect(heading(s)).toHaveText('소금 90g을 넣어요');
  await chip(s, /물/, '5L');
  await expect(heading(s)).toHaveText('소금 150g을 넣어요');
  await chip(s, /조개/, '가리비');
  await go(s, '어둡게 덮었어요');
  await go(s, '덮개를 열었어요');
  await expect(heading(s)).toHaveText('다시 덮어 주세요');
  await go(s, '다시 덮었어요');
  await expect(heading(s)).toHaveText('골라내요', { timeout: 10_000 });
  await expect(button(s, '골라내고 담았어요')).toHaveCount(0);
  await go(s, '안 닫히는 것 하나 더하기');
  await go(s, '골라내고 담았어요');
  await expect(s.getByText('골라낸 것 1개는 버렸어요').first()).toBeVisible();
});

test('a fish of just the set size is not sold', async ({ page }) => {
  const s = await open(page, 'catch-size');
  await expect(heading(s)).toHaveText('팔지 않아요');
  await s.getByRole('slider').fill('35');
  await expect(heading(s)).toHaveText('팔지 않아요');
  await expect(button(s, '잰 길이 적기')).toHaveCount(0);
  await s.getByRole('slider').press('ArrowRight');
  await expect(heading(s)).toHaveText('정한 크기보다 커요');
  await go(s, '잰 길이 적기');
  await expect(s.getByText('광어 35.5cm')).toBeVisible();
});

test('hairtail is measured to the vent, and a closed season stops the sale', async ({ page }) => {
  const s = await open(page, 'catch-size');
  await chip(s, /생선/, '갈치');
  await expect(s.getByRole('img', { name: /항문까지 22cm/ })).toBeVisible();
  await chip(s, /생선/, '냉동 고등어');
  await expect(heading(s)).toHaveText('쉬는 때에 잡혔어요');
  await expect(button(s, '잰 길이 적기')).toHaveCount(0);
  await chip(s, /생선/, '삼치');
  await expect(heading(s)).toHaveText('적힌 크기가 없어요');
});

test('raw fish is cut only after board, knife and gloves are changed', async ({ page }) => {
  const s = await open(page, 'raw-board');
  await go(s, '했어요');
  await go(s, '했어요');
  await expect(button(s, '다 떴어요')).toHaveCount(0);
  await go(s, '모두 바꿨어요');
  await go(s, '다른 것을 만졌어요');
  await expect(heading(s)).toHaveText('도마와 칼부터 바꿔요');
  await expect(button(s, '다 떴어요')).toHaveCount(0);
  await go(s, '모두 바꿨어요');
  await go(s, '다 떴어요');
  await expect(s.getByText('오후 4시 10분까지')).toBeVisible();
  await expect(s.getByText(/면역이 약한 분/)).toBeVisible();
});

test('puffer shows no steps, only who to call', async ({ page }) => {
  const s = await open(page, 'raw-board');
  await chip(s, /생선/, '복어');
  await expect(s.getByRole('list', { name: '차례' })).toHaveCount(0);
  await go(s, '김바다 조리사 부르기');
  await expect(heading(s)).toHaveText('김바다 님을 기다려요');
});

for (const platform of ['web', 'mobile', 'windows', 'macos']) {
  test(`${platform}: every state fits a 360px phone`, async ({ page }) => {
    test.slow();
    await page.setViewportSize({ width: 360, height: 800 });
    for (const id of IDS) {
      const s = await open(page, id, platform);
      const pick = s.getByLabel('상태', { exact: true });
      for (const label of await pick.locator('option').allTextContents()) {
        await pick.selectOption({ label });
        const wide = await s.locator('.wc').first().evaluate((e) => [...e.querySelectorAll('*')].filter((x) => x.getBoundingClientRect().right > e.getBoundingClientRect().right + 1).length);
        expect(wide, `${id} ${label}`).toBe(0);
      }
    }
  });
}
