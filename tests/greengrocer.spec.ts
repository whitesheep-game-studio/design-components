import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 과일·채소 가게 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const IDS = 'crate-bottom gas-apart cold-or-not potato-green wild-find boil-note melon-cut mold-pull'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string) => s.getByRole('button', { name, exact: true }).first().click();
const chip = (s: Stage, group: RegExp, v: string) => s.getByRole('group', { name: group }).getByRole('button', { name: v, exact: true }).click();
const tick = (s: Stage, name: string) => s.getByRole('checkbox', { name, exact: true }).check();
const button = (s: Stage, name: string | RegExp) => s.getByRole('button', { name });
const more = async (s: Stage, name: RegExp, n: number) => { for (let i = 0; i < n; i++) await s.getByRole('button', { name }).click(); };

test('every layer is looked at, and too many soft ones send the crate back at once', async ({ page }) => {
  const s = await open(page, 'crate-bottom');
  await expect(button(s, '진열했어요')).toBeDisabled();
  await more(s, /늘리기/, 1);
  await expect(s).toContainText('안 본 칸이 2곳 남았어요');
  await chip(s, /볼 칸/, '가운데');
  await more(s, /늘리기/, 5);
  await expect(heading(s)).toHaveText('이 상자는 돌려보내요');
  await expect(button(s, /진열했어요/)).toHaveCount(0);
  await go(s, '처음부터 세기');
  for (const x of ['위', '가운데', '밑']) { await chip(s, /볼 칸/, x); await more(s, /늘리기/, x === '밑' ? 3 : 1); }
  await expect(heading(s)).toHaveText('무른 것 2개를 골라내요');
  await go(s, '골라내고 진열했어요');
  await expect(heading(s)).toHaveText('하루에 한 번 밑까지 들어 봐요');
});

test('gas-giving fruit and tender greens never share a shelf', async ({ page }) => {
  const s = await open(page, 'gas-apart');
  await expect(heading(s)).toHaveText('사과, 왼쪽 칸에 둬요');
  await go(s, '왼쪽 칸에 뒀어요');
  await expect(heading(s)).toHaveText('상추, 오른쪽 칸에 둬요');
  await go(s, '자리가 없어요');
  await expect(s.getByRole('button')).toHaveText(['봉지에 담아 뒀어요']);
  await go(s, '봉지에 담아 뒀어요');
  await go(s, '왼쪽 칸에 뒀어요');
  await go(s, '오른쪽 칸에 뒀어요');
  await go(s, '누레진 것이 있어요');
  await expect(heading(s)).toHaveText('누레진 것을 빼요');
  await go(s, '빼고 옮겼어요');
  await expect(heading(s)).toHaveText('두 칸을 떨어뜨려 둬요');
});

test('a place is measured first, and another item empties the reading', async ({ page }) => {
  const s = await open(page, 'cold-or-not');
  await expect(button(s, '여기에 뒀어요')).toBeDisabled();
  await more(s, /늘리기/, 1);
  await expect(heading(s)).toHaveText('여기는 너무 차요');
  await expect(button(s, '여기에 뒀어요')).toBeDisabled();
  await more(s, /늘리기/, 4);
  await expect(heading(s)).toHaveText('여기에 둬요');
  await chip(s, /둘 것/, '상추');
  await expect(heading(s)).toHaveText('둘 자리의 온도를 재요');
  await more(s, /늘리기/, 1);
  await expect(heading(s)).toHaveText('여기는 너무 따뜻해요');
  await more(s, /줄이기/, 5);
  await go(s, '여기에 뒀어요');
  await go(s, '까맣게 변했어요');
  await go(s, '빼고 다시 재기');
  await expect(button(s, '여기에 뒀어요')).toBeDisabled();
});

test('a sprouted or green potato is thrown away, and an ill customer stops the crate', async ({ page }) => {
  const s = await open(page, 'potato-green');
  for (const x of ['깨끗해요', '싹이 났어요', '깨끗해요', '초록색이에요', '깨끗해요']) await go(s, x);
  await expect(heading(s)).toHaveText('빼 둔 2개를 버려요');
  await go(s, '봉지에 담아 버렸어요');
  await go(s, '덮었어요');
  await go(s, '손님이 먹고 아프대요');
  await expect(heading(s)).toHaveText('병원에 가시게 해요');
  await go(s, '알려 드렸어요');
  await expect(heading(s)).toHaveText('같은 상자를 팔지 않아요');
});

test('wild mushrooms are refused, and eating them means the hospital', async ({ page }) => {
  const s = await open(page, 'wild-find');
  await go(s, '산이나 들에서 땄대요');
  await expect(heading(s)).toHaveText('받지 않아요');
  await expect(button(s, '받았어요')).toHaveCount(0);
  await go(s, '처음부터 보기');
  await go(s, '농장에서 길렀대요');
  await expect(button(s, '받았어요')).toBeDisabled();
  await go(s, '종이가 없어요');
  await go(s, '종이가 왔어요');
  for (const x of ['기른 곳이 적혀 있어요', '딴 날이 적혀 있어요']) await tick(s, x);
  await go(s, '받았어요');
  await go(s, '벌써 먹었대요');
  await expect(heading(s)).toHaveText('아프지 않아도 병원에 가요');
  await go(s, '병원에 가셨어요');
  await expect(heading(s)).toHaveText('같은 칸을 모두 치워요');
  await go(s, '모두 치웠어요');
  await expect(heading(s)).toHaveText('사 간 분께 알려요');
});

test('greens that need boiling go out with a note, and old shoots do not', async ({ page }) => {
  const s = await open(page, 'boil-note');
  await go(s, '원추리');
  await go(s, '많이 자랐어요');
  await expect(heading(s)).toHaveText('팔지 않아요');
  await expect(button(s, '건넸어요')).toHaveCount(0);
  await go(s, '다른 나물 보기');
  await go(s, '고사리');
  await expect(button(s, '건넸어요')).toBeDisabled();
  for (const x of ['쪽지를 붙였어요', '말로도 알려 드렸어요']) await tick(s, x);
  await go(s, '건넸어요');
  await go(s, '드시고 아프대요');
  await go(s, '알려 드렸어요');
  await expect(heading(s)).toHaveText('같은 나물을 팔지 않아요');
});

test('time out of the fridge keeps adding up', async ({ page }) => {
  const s = await open(page, 'melon-cut');
  await expect(button(s, '잘랐어요')).toBeDisabled();
  for (const x of ['껍질을 문질러 씻었어요', '칼과 도마를 씻었어요', '손을 씻었어요']) await tick(s, x);
  await go(s, '잘랐어요');
  await more(s, /늘리기/, 6);
  await go(s, '냉장고에 넣었어요');
  await expect(s).toContainText('밖에 둔 60분은 지우지 않아요');
  await go(s, '다시 꺼냈어요');
  await expect(heading(s)).toHaveText('60분 안에 팔거나 넣어요');
  await more(s, /늘리기/, 6);
  await expect(heading(s)).toHaveText('팔지 않고 버려요');
  await expect(s.getByRole('button')).toHaveText(['버렸어요']);
  await go(s, '버렸어요');
  await expect(heading(s)).toHaveText('자르기 전에 씻어요');
});

test('a melon that is sold out leads to the next one', async ({ page }) => {
  const s = await open(page, 'melon-cut');
  for (const x of ['껍질을 문질러 씻었어요', '칼과 도마를 씻었어요', '손을 씻었어요']) await tick(s, x);
  await go(s, '잘랐어요');
  await more(s, /늘리기/, 3);
  await go(s, '냉장고에 넣었어요');
  await go(s, '다 팔았어요');
  await expect(heading(s)).toHaveText('자르기 전에 씻어요');
});

test('a crate without one clean potato is not covered but kept from sale', async ({ page }) => {
  const s = await open(page, 'potato-green');
  for (let i = 0; i < 5; i++) await go(s, i % 2 ? '초록색이에요' : '싹이 났어요');
  await go(s, '봉지에 담아 버렸어요');
  await expect(heading(s)).toHaveText('같은 상자를 팔지 않아요');
  await expect(button(s, '손님이 먹고 아프대요')).toBeVisible();
});

test('without a paper the next thing can still be looked at', async ({ page }) => {
  const s = await open(page, 'wild-find');
  await go(s, '농장에서 길렀대요');
  await go(s, '종이가 없어요');
  await go(s, '처음부터 보기');
  await expect(heading(s)).toHaveText('어디에서 온 것인가요?');
});

test('fruit that touched a mouldy one is looked at, and so are its neighbours', async ({ page }) => {
  const s = await open(page, 'mold-pull');
  await chip(s, /곰팡이 핀 과일/, '6번');
  await go(s, '잘못 골랐어요');
  await expect(heading(s)).toHaveText('어느 과일에 피었나요?');
  await chip(s, /곰팡이 핀 과일/, '1번');
  await go(s, '봉지에 담았어요');
  await expect(heading(s)).toHaveText('2번 과일을 들어 봐요');
  await go(s, '곰팡이가 있거나 물렀어요');
  await go(s, '잘못 골랐어요');
  await expect(heading(s)).toHaveText('2번 과일을 들어 봐요');
  await go(s, '곰팡이가 있거나 물렀어요');
  await go(s, '봉지에 담았어요');
  for (const n of [3, 4, 5]) { await expect(heading(s)).toHaveText(`${n}번 과일을 들어 봐요`); await go(s, '깨끗해요'); }
  await expect(heading(s)).toHaveText('둔 자리를 닦아요');
  await go(s, '닦고 말렸어요');
  await expect(heading(s)).toHaveText('내일 아침에 다시 들어 봐요');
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
