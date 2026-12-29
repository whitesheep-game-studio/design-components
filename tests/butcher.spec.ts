import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 정육점 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'cut-map trace-tag tare-weigh slice-thick grind-log case-temp slicer-clean thaw-piece'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();
const chip = (s: Stage, group: RegExp, v: string) => s.getByRole('group', { name: group }).getByRole('button', { name: v, exact: true }).click();

const button = (s: Stage, name: string | RegExp) => s.getByRole('button', { name });

test('a dish shows its cuts, and a sold-out cut is never swapped by itself', async ({ page }) => {
  const s = await open(page, 'cut-map');
  await chip(s, /할 요리/, '국');
  await expect(s.getByText('앞다리, 양지, 사태', { exact: true })).toBeVisible();
  await chip(s, /부위/, '2 등심');
  await expect(heading(s)).toHaveText('등심은 다 팔렸어요');
  await expect(button(s, '이 부위로 드리기')).toHaveCount(0);
  await go(s, '채끝으로 바꾸기');
  await expect(heading(s)).toHaveText('소 채끝');
  await go(s, '이 부위로 드리기');
  await expect(heading(s)).toHaveText('소 채끝으로 드려요');
});

test('the picture and the list pick the same cut', async ({ page }) => {
  const s = await open(page, 'cut-map');
  await s.locator('.bu-map g').nth(6).locator('text').click();
  await expect(button(s, '7 양지')).toHaveAttribute('aria-pressed', 'true');
  await chip(s, /고기/, '돼지');
  await expect(heading(s)).toHaveText('어디를 드릴까요');
  await expect(s.locator('.bu-map g')).toHaveCount(6);
});

test('a sign with another number is fixed from the box before it goes up', async ({ page }) => {
  const s = await open(page, 'trace-tag');
  await chip(s, /새로 온/, '한우 양지');
  await expect(heading(s)).toHaveText('번호가 달라요');
  await expect(s.getByText('8번째, 9번째 자리가 달라요').first()).toBeVisible();
  await expect(button(s, '표지판을 붙였어요')).toHaveCount(0);
  await go(s, '표지판을 상자 번호로 고치기');
  await expect(heading(s)).toHaveText('번호가 같아요');
  await go(s, '표지판을 붙였어요');
  await expect(heading(s)).toHaveText('표지판을 붙였어요');
});

test('meat without a number is asked about, not sold', async ({ page }) => {
  const s = await open(page, 'trace-tag');
  await chip(s, /새로 온/, '국거리');
  await expect(button(s, '표지판을 붙였어요')).toHaveCount(0);
  await go(s, '새벽축산에 전화하기');
  await expect(heading(s)).toHaveText('답을 기다려요');
});

test('no price until the tray is taken off and the scale is still', async ({ page }) => {
  const s = await open(page, 'tare-weigh');
  await expect(s.getByRole('definition').filter({ hasText: '원' })).toHaveCount(0);
  await go(s, '그릇 무게 빼기');
  await expect(heading(s)).toHaveText('618g, 49,440원');
  await go(s, '조금 덜기');
  await expect(heading(s)).toHaveText('멈출 때까지 기다려요');
  await expect(s.getByRole('definition').filter({ hasText: '원' })).toHaveCount(0);
  await expect(heading(s)).toHaveText('602g, 48,160원');
  await expect(s.getByText('말씀하신 만큼이에요').first()).toBeVisible();
  await go(s, '이 값으로 드리기');
  await expect(s.getByText('이 값으로 드려요')).toBeVisible();
  await state(page, '검사 지남');
  await expect(button(s, /드리기/)).toHaveCount(0);
});

test('one slice is shown before the rest is cut', async ({ page }) => {
  const s = await open(page, 'slice-thick');
  await chip(s, /두께/, '도톰하게 15mm');
  await expect(button(s, '다 썰었어요')).toHaveCount(0);
  await go(s, '한 장 먼저 썰기');
  await go(s, '다시 고르기');
  await expect(s.getByText('먼저 썬 한 장은 함께 담아요.')).toBeVisible();
  await chip(s, /두께/, '얇게 5mm');
  await expect(s.getByText(/600g이면 10~11장쯤/).first()).toBeVisible();
  await go(s, '한 장 먼저 썰기');
  await go(s, '맞아요');
  await go(s, '다 썰었어요');
  await expect(heading(s)).toHaveText('다 썰었어요');
});

test('another kind of meat waits until the grinder is clean', async ({ page }) => {
  const s = await open(page, 'grind-log');
  await expect(heading(s)).toHaveText('기계부터 닦아요');
  await expect(button(s, '갈기 시작')).toHaveCount(0);
  await chip(s, /갈 고기/, '소 자투리');
  await expect(heading(s)).toHaveText('갈지 않아요');
  await expect(button(s, /닦았어요|갈기 시작/)).toHaveCount(0);
  await chip(s, /갈 고기/, '소 우둔');
  await go(s, '기계를 닦았어요');
  await go(s, '갈기 시작');
  await expect(s.getByText('막히면 끄고 코드를 뽑아요. 손을 넣지 않아요')).toBeVisible();
  await go(s, '다 갈았어요');
  await expect(s.getByRole('region', { name: '오늘 간 것' }).getByRole('listitem')).toHaveCount(2);
  await go(s, '이어서 갈기');
  await chip(s, /갈 고기/, '돼지 뒷다리');
  await expect(heading(s)).toHaveText('기계부터 닦아요');
});

test('warm meat is sold only when the start is known and short', async ({ page }) => {
  const s = await open(page, 'case-temp');
  await expect(heading(s)).toHaveText('너무 따뜻해요');
  await expect(button(s, /옮겼어요|빼 뒀어요/)).toHaveCount(0);
  await chip(s, /언제부터/, '잘 모르겠어요');
  await expect(heading(s)).toHaveText('팔지 않아요');
  await chip(s, /언제부터/, '30분 안');
  await go(s, '옮겼어요');
  await expect(s.getByText('이 칸이 차가워질 때까지 비워 둬요')).toBeVisible();
  await button(s, /양념 고기/).click();
  await expect(heading(s)).toHaveText('온도가 오지 않아요');
  await go(s, /온도계로 쟀어요/);
  await expect(heading(s)).toHaveText('차가워요');
});

test('cleaning shows only after all four stops, one at a time', async ({ page }) => {
  const s = await open(page, 'slicer-clean');
  for (const t of ['스위치를 꺼요', '코드를 뽑아요', '두께 손잡이를 0에 둬요', '베임 막는 장갑을 껴요']) {
    await expect(heading(s)).toHaveText(t);
    await expect(s.getByText('날은 가운데에서 바깥으로 닦아요')).toHaveCount(0);
    await go(s, '했어요');
  }
  await expect(s.getByText('날은 가운데에서 바깥으로 닦아요')).toBeVisible();
  await go(s, '다 닦았어요');
  await go(s, '다 봤어요');
  await expect(s.getByText('하고 나서 눌러 주세요')).toHaveCount(3);
  for (const b of await s.getByRole('checkbox').all()) await b.check();
  await go(s, '다 봤어요');
  await expect(heading(s)).toHaveText('이제 꽂아도 돼요');
});

test('a cut is one tap away at every step', async ({ page }) => {
  const s = await open(page, 'slicer-clean');
  await go(s, '베였어요');
  await expect(heading(s)).toHaveText('세게 눌러요');
  await expect(s.getByRole('link', { name: /119/ })).toHaveAttribute('href', 'tel:119');
  await go(s, '돌아가기');
  await expect(heading(s)).toHaveText('스위치를 꺼요');
});

test('thawed meat is neither sold as chilled nor frozen again', async ({ page }) => {
  const s = await open(page, 'thaw-piece');
  for (const t of ['녹여서 냉장으로 팔기', '녹은 것 다시 얼리기']) {
    await chip(s, /하려는 일/, t);
    await expect(heading(s)).toHaveText('하지 않아요');
    await expect(button(s, /붙였어요|시작|얼렸어요/)).toHaveCount(0);
  }
  await chip(s, /하려는 일/, '잘라서 다시 얼리기');
  await go(s, '자르기 시작');
  await expect(heading(s)).toHaveText('자르고 바로 얼려요');
  await go(s, '다시 얼렸어요');
  await expect(heading(s)).toHaveText('다시 얼렸어요');
  await go(s, '다른 고기 보기');
  await chip(s, /하려는 일/, '급식소가 부탁해서 녹이기');
  await expect(s.getByRole('definition').filter({ hasText: '햇살초등학교 급식실' })).toBeVisible();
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
