import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 낚싯배 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'sail-check deck-names vest-fit line-tangle hook-stuck fish-sting man-over fuel-back'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();
const chip = (s: Stage, group: RegExp, v: string) => s.getByRole('group', { name: group }).getByRole('button', { name: v, exact: true }).click();
const tick = (s: Stage, name: string) => s.getByRole('checkbox', { name, exact: true }).check();
const button = (s: Stage, name: string | RegExp) => s.getByRole('button', { name });

const more = async (s: Stage, name: RegExp, n: number) => { for (let i = 0; i < n; i++) await s.getByRole('button', { name }).click(); };

test('nobody sails before three forecasts, or past a limit', async ({ page }) => {
  const s = await open(page, 'sail-check');
  await expect(s.getByRole('group', { name: '바람' })).toContainText('안 봄');
  await expect(button(s, '바다로 나갔어요')).toBeDisabled();
  await more(s, /늘리기/, 1);
  await chip(s, /볼 것/, '파도');
  await more(s, /늘리기/, 1);
  await expect(button(s, '바다로 나갔어요')).toBeDisabled();
  await chip(s, /볼 것/, '시야');
  await more(s, /늘리기/, 1);
  await go(s, '바다로 나갔어요');
  await go(s, '바람이 세졌어요');
  await expect(heading(s)).toHaveText('줄을 걷고 돌아가요');
  await go(s, '항구에 들어왔어요');
  await more(s, /늘리기/, 7);
  await expect(heading(s)).toHaveText('오늘은 나가지 않아요');
  await expect(s.getByRole('button')).toHaveText(['예보를 새로 보기']);
  await go(s, '예보를 새로 보기');
  await go(s, '특보가 있어요');
  await expect(s.getByRole('button')).toHaveText(['예보를 새로 보기']);
});

test('the boat leaves only when the people counted match the list', async ({ page }) => {
  const s = await open(page, 'deck-names');
  await go(s, '명부와 같아요');
  await go(s, '명부와 달라요');
  await go(s, '신분증이 없어 못 타요');
  await go(s, '14세 미만인데 혼자예요');
  await expect(heading(s)).toHaveText('보호자와 함께 타야 해요');
  await go(s, '보호자가 왔어요');
  await go(s, '명부와 같아요');
  await expect(heading(s)).toHaveText('배에 탄 사람을 세요');
  await expect(button(s, '다 셌어요')).toBeDisabled();
  await more(s, /늘리기/, 3);
  await go(s, '다 셌어요');
  await expect(heading(s)).toHaveText('떠나지 말고 다시 세요');
  await expect(s).toContainText('명부는 4명, 센 사람은 3명이에요');
  await go(s, '다시 세기');
  await expect(button(s, '다 셌어요')).toBeDisabled();
  await more(s, /늘리기/, 4);
  await go(s, '다 셌어요');
  await expect(heading(s)).toHaveText('이제 떠나요');
});

test('a vest that lifts to the chin is changed, and nobody sails without one', async ({ page }) => {
  const s = await open(page, 'vest-fit');
  await go(s, '안 입겠대요');
  await expect(heading(s)).toHaveText('입을 때까지 떠나지 않아요');
  await go(s, '입으시겠대요');
  await go(s, '어린이예요');
  await expect(button(s, '끈을 조였어요')).toBeDisabled();
  for (const x of ['버클을 모두 채웠어요', '다리 끈을 맸어요']) await tick(s, x);
  await go(s, '끈을 조였어요');
  await go(s, '턱까지 올라와요');
  await go(s, '작은 것으로 바꿨어요');
  await expect(button(s, '끈을 조였어요')).toBeDisabled();
  for (const x of ['버클을 모두 채웠어요', '다리 끈을 맸어요']) await tick(s, x);
  await go(s, '끈을 조였어요');
  await go(s, '안 올라와요');
  await go(s, '바다에서 벗었어요');
  await expect(heading(s)).toHaveText('배를 멈추고 입혀 드려요');
});

test('one line is cut when time is up, and a caught propeller stops the engine', async ({ page }) => {
  const s = await open(page, 'line-tangle');
  await go(s, '줄끼리 엉켰어요');
  await go(s, '두 분 다 멈췄어요');
  await more(s, /늘리기/, 3);
  await expect(heading(s)).toHaveText('한 줄만 잘라요');
  await go(s, '스크루에 걸렸어요');
  await expect(s.getByRole('button')).toHaveText(['엔진을 껐어요']);
  await go(s, '엔진을 껐어요');
  await expect(heading(s)).toHaveText('물에 들어가지 않아요');
  await go(s, '전화했어요');
  await expect(heading(s)).toHaveText('닻을 내리고 기다려요');
});

test('a hook is never pulled out on the boat', async ({ page }) => {
  const s = await open(page, 'hook-stuck');
  await go(s, '손이나 팔, 다리예요');
  await expect(button(s, '병원에 가기로 했어요')).toBeDisabled();
  for (const x of ['추와 줄을 잘랐어요', '바늘이 안 움직이게 감쌌어요', '파상풍 주사를 언제 맞았는지 여쭤봤어요']) await tick(s, x);
  await go(s, '병원에 가기로 했어요');
  await expect(heading(s)).toHaveText('병원에서 빼요');
  await go(s, '처음부터 보기');
  await go(s, '눈이나 얼굴, 목이에요');
  await expect(heading(s)).toHaveText('바늘을 건드리지 않아요');
  await go(s, '눕혔어요');
  await expect(heading(s)).toHaveText('바로 항구로 돌아가요');
});

test('the water is measured first, and pain that stays goes to a hospital', async ({ page }) => {
  const s = await open(page, 'fish-sting');
  await go(s, '안 박혔어요');
  await expect(button(s, '손을 담갔어요')).toBeDisabled();
  await more(s, /늘리기/, 1);
  await expect(heading(s)).toHaveText('너무 뜨거워요');
  await expect(button(s, '손을 담갔어요')).toBeDisabled();
  await more(s, /줄이기/, 5);
  await go(s, '손을 담갔어요');
  await more(s, /늘리기/, 3);
  await go(s, '아직 아파요');
  await expect(heading(s)).toHaveText('물의 온도를 재요');
  await more(s, /늘리기/, 1);
  await more(s, /줄이기/, 6);
  await go(s, '손을 담갔어요');
  await expect(heading(s)).toHaveText('30분 더 담가요');
  await more(s, /늘리기/, 3);
  await go(s, '아직 아파요');
  await expect(heading(s)).toHaveText('병원으로 가요');
  await go(s, '숨이 답답하대요');
  await expect(heading(s)).toHaveText('119에 바로 전화해요');
});

test('one step at a time brings a person back, and losing sight is always one tap away', async ({ page }) => {
  const s = await open(page, 'man-over');
  for (const [say, press] of [['엔진을 중립에 둬요', '중립에 뒀어요'], ['구명환을 던져요', '구명환을 던졌어요'], ['119에 전화해요', '전화했어요'], ['천천히 다가가요', '사람 옆에 왔어요']]) {
    await expect(heading(s)).toHaveText(say);
    await expect(button(s, '사람이 안 보여요')).toBeVisible();
    await go(s, press);
  }
  await go(s, '사람이 안 보여요');
  await expect(heading(s)).toHaveText('빠진 자리를 표시해요');
  await go(s, '다시 보여요');
  await go(s, '사람 옆에 왔어요');
  await go(s, '배에 올렸어요');
  await go(s, '숨을 안 쉬거나 모르겠어요');
  await expect(heading(s)).toHaveText('가슴을 눌러요');
});

test('the boat turns back at the line and keeps a third', async ({ page }) => {
  const s = await open(page, 'fuel-back');
  await expect(button(s, '떠났어요')).toBeDisabled();
  await more(s, /늘리기/, 1);
  await expect(heading(s)).toHaveText('가득 채우고 떠나요');
  await expect(button(s, '떠났어요')).toBeDisabled();
  await more(s, /늘리기/, 1);
  await go(s, '떠났어요');
  await more(s, /줄이기/, 2);
  await expect(heading(s)).toHaveText('이제 돌아가요');
  await expect(s.getByRole('button')).toHaveText(['뱃머리를 돌렸어요', '기름 냄새가 나요']);
  await go(s, '뱃머리를 돌렸어요');
  await more(s, /줄이기/, 2);
  await expect(heading(s)).toHaveText('남겨 둔 기름을 써요');
  await go(s, '기름 냄새가 나요');
  await expect(heading(s)).toHaveText('엔진을 끄고 불을 켜지 않아요');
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

test('going out of sight skips nothing, and pressing ends with the rescue team', async ({ page }) => {
  const s = await open(page, 'man-over');
  await go(s, '사람이 안 보여요');
  await go(s, '다시 보여요');
  await expect(heading(s)).toHaveText('엔진을 중립에 둬요');
  await go(s, '중립에 뒀어요');
  await go(s, '사람이 안 보여요');
  await go(s, '다시 보여요');
  await expect(heading(s)).toHaveText('구명환을 던져요');
  for (const x of ['구명환을 던졌어요', '전화했어요', '사람 옆에 왔어요', '사람이 안 보여요', '다시 보여요']) await go(s, x);
  await expect(heading(s)).toHaveText('천천히 다가가요');
  for (const x of ['사람 옆에 왔어요', '배에 올렸어요', '숨을 안 쉬거나 모르겠어요', '구조대에 맡겼어요']) await go(s, x);
  await expect(heading(s)).toHaveText('엔진을 중립에 둬요');
});

test('an eye is never pressed, a warning at sea turns the boat', async ({ page }) => {
  let s = await open(page, 'hook-stuck');
  await go(s, '피가 많이 나요');
  await expect(s).toContainText('눈이면 아예 누르지 말고 컵으로 덮어요');
  s = await open(page, 'sail-check');
  await s.getByLabel('상태', { exact: true }).selectOption({ label: '바다에 나감' });
  await go(s, '특보가 있어요');
  await expect(heading(s)).toHaveText('줄을 걷고 돌아가요');
  s = await open(page, 'fuel-back');
  await s.getByLabel('상태', { exact: true }).selectOption({ label: '나가는 중' });
  await s.getByRole('button', { name: /줄이기/ }).click();
  await go(s, '뱃머리를 돌렸어요');
  await expect(heading(s)).toHaveText('항구로 바로 가요');
});
