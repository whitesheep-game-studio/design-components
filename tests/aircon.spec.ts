import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 에어컨 설치·수리 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'ledge-tie unit-gap flare-turn air-pull gas-match pump-stop drain-fall own-outlet'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();
const chip = (s: Stage, group: RegExp, v: string) => s.getByRole('group', { name: group }).getByRole('button', { name: v, exact: true }).click();
const tick = (s: Stage, name: string) => s.getByRole('checkbox', { name, exact: true }).check();
const button = (s: Stage, name: string | RegExp) => s.getByRole('button', { name });

const more = async (s: Stage, name: RegExp, n: number) => { for (let i = 0; i < n; i++) await s.getByRole('button', { name }).click(); };

test('nobody leans out over a loose rail or alone', async ({ page }) => {
  const s = await open(page, 'ledge-tie');
  await go(s, '흔들려요');
  await expect(heading(s)).toHaveText('난간 밖으로 나가지 않아요');
  await expect(s.getByRole('button')).toHaveText(['처음부터 보기']);
  await go(s, '처음부터 보기');
  await go(s, '단단해요');
  await expect(button(s, '일 시작하기')).toBeDisabled();
  for (const x of ['안전대를 몸에 맞게 조였어요', '줄을 벽 고리에 걸었어요', '아래에 사람이 못 오게 막았어요', '짝이 옆에 있어요']) await tick(s, x);
  await go(s, '일 시작하기');
  await go(s, '짝이 자리를 비웠어요');
  await expect(heading(s)).toHaveText('안으로 들어와요');
  await expect(s.getByRole('button')).toHaveText(['짝이 돌아왔어요']);
});

test('both gaps and the window come before the switch', async ({ page }) => {
  const s = await open(page, 'unit-gap');
  await more(s, /뒤의 틈 늘리기/, 1);
  await expect(heading(s)).toHaveText('앞을 더 비워요');
  await more(s, /앞의 틈 늘리기/, 2);
  await expect(heading(s)).toHaveText('환기창을 열어요');
  await expect(button(s, '에어컨 켜기')).toBeDisabled();
  await chip(s, /환기창/, '열림');
  await go(s, '에어컨 켜기');
  await go(s, '너무 뜨거워요');
  await expect(heading(s)).toHaveText('에어컨을 끄고 식혀요');
});

test('a nut is turned by hand first and never past its force', async ({ page }) => {
  const s = await open(page, 'flare-turn');
  await go(s, '뻑뻑해요');
  await go(s, '풀어서 다시 맞췄어요');
  await go(s, '끝까지 부드러워요');
  await more(s, /늘리기/, 5);
  await expect(button(s, '그만 조이기')).toBeDisabled();
  await more(s, /늘리기/, 1);
  await expect(heading(s)).toHaveText('딱 맞게 조였어요');
  await more(s, /늘리기/, 1);
  await expect(heading(s)).toHaveText('너무 조였어요');
  // 한 번 눌린 끝은 힘을 낮춰도 되돌아오지 않는다.
  await expect(s.getByRole('button')).toHaveText(['끝을 다시 만들었어요']);
  await expect(heading(s)).toBeFocused();
  await go(s, '끝을 다시 만들었어요');
  await expect(heading(s)).toHaveText('손으로 먼저 돌려요');
});

test('the air is pulled long enough, and a rising needle starts it over', async ({ page }) => {
  const s = await open(page, 'air-pull');
  await expect(button(s, '펌프가 없어요')).toBeVisible();
  await more(s, /늘리기/, 1);
  await expect(heading(s)).toHaveText('5분 더 돌려요');
  await expect(button(s, '잠그고 껐어요')).toBeDisabled();
  await more(s, /늘리기/, 1);
  await go(s, '잠그고 껐어요');
  await expect(button(s, '바늘이 그대로예요')).toBeDisabled();
  await more(s, /늘리기/, 5);
  await expect(heading(s)).toHaveText('바늘이 그대로인가요?');
  await expect(button(s, '바늘이 그대로예요')).toBeEnabled();
  await go(s, '바늘이 올라와요');
  await go(s, '다시 조였어요');
  await expect(heading(s)).toHaveText('10분 더 돌려요');
  await go(s, '펌프가 없어요');
  await expect(heading(s)).toHaveText('오늘은 잇지 않아요');
});

test('only the same gas goes in, and only for the long part', async ({ page }) => {
  const s = await open(page, 'gas-match');
  await go(s, '이름이 없거나 지워졌어요');
  await expect(s.getByRole('button')).toHaveText(['다른 통 보기']);
  await go(s, '다른 통 보기');
  await go(s, '통에도 R32예요');
  await expect(heading(s)).toHaveText('더 넣지 않아요');
  await more(s, /늘리기/, 2);
  await expect(heading(s)).toHaveText('50g 더 넣어요');
  await go(s, '저울에 통 올리기');
  await more(s, /늘리기/, 1);
  await expect(button(s, '잠갔어요')).toBeDisabled();
  await more(s, /늘리기/, 2);
  await expect(heading(s)).toHaveText('너무 많이 넣었어요');
  await expect(s.getByRole('button')).toHaveText(['모두 거뒀어요']);
  await expect(heading(s)).toBeFocused();
  await go(s, '모두 거뒀어요');
  await more(s, /늘리기/, 2);
  await go(s, '잠갔어요');
  await expect(heading(s)).toHaveText('넣은 양을 적어 둬요');
});

test('the pipe stays on until the machine has stopped', async ({ page }) => {
  const s = await open(page, 'pump-stop');
  await go(s, '가는 밸브를 잠갔어요');
  await expect(button(s, '굵은 밸브를 잠갔어요')).toBeDisabled();
  await more(s, /줄이기/, 1);
  await go(s, '바늘이 0이에요');
  await expect(heading(s)).toHaveText('굵은 밸브를 바로 잠가요');
  await go(s, '굵은 밸브를 잠갔어요');
  await expect(heading(s)).toHaveText('지금 바로 꺼요');
  await expect(button(s, '배관을 풀었어요')).toHaveCount(0);
  await go(s, '에어컨을 껐어요');
  await go(s, '배관을 풀었어요');
  await go(s, '처음부터 보기');
  await go(s, '소리가 이상해요');
  await expect(heading(s)).toHaveText('전기를 내리고 떨어져요');
});

test('a hose falls all the way, and water proves it', async ({ page }) => {
  const s = await open(page, 'drain-fall');
  await more(s, /늘리기/, 2);
  await expect(heading(s)).toHaveText('밖으로 더 기울여요');
  await more(s, /늘리기/, 1);
  await chip(s, /놓인 모양/, '가운데가 솟음');
  await expect(button(s, '물 부어 보기')).toBeDisabled();
  await chip(s, /놓인 모양/, '곧게');
  await go(s, '물 부어 보기');
  await go(s, '안쪽에 고여요');
  await expect(heading(s)).toHaveText('안쪽이 막혔는지 봐요');
  await go(s, '호스 다시 놓기');
  await go(s, '물 부어 보기');
  await go(s, '밖으로 다 나와요');
  await expect(heading(s)).toHaveText('호스를 묶고 감싸요');
});

test('the outlet is for one machine, and heat goes to the breaker', async ({ page }) => {
  const s = await open(page, 'own-outlet');
  await go(s, '멀티탭');
  await expect(s.getByRole('button')).toHaveText(['처음부터 보기']);
  await go(s, '처음부터 보기');
  await go(s, '다른 기계와 함께');
  await go(s, '에어컨만 남겼어요');
  await expect(button(s, '에어컨 켜기')).toBeDisabled();
  for (const x of ['줄이 눌리거나 꺾이지 않았어요', '벗겨진 데가 없어요', '먼지를 닦고 끝까지 꽂았어요']) await tick(s, x);
  await go(s, '에어컨 켜기');
  await expect(s.getByRole('button')).toHaveText(['플러그가 뜨거워요', '연기가 나요', '처음부터 보기']);
  await go(s, '플러그가 뜨거워요');
  await expect(heading(s)).toHaveText('차단기를 내려요');
  await go(s, '연기가 나요');
  await expect(heading(s)).toHaveText('모두 밖으로 나가요');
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
