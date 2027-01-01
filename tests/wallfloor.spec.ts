import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 도배·장판 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'roll-match drop-cut damp-wall switch-wrap paste-soak old-floor floor-dry glue-air'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();
const chip = (s: Stage, group: RegExp, v: string) => s.getByRole('group', { name: group }).getByRole('button', { name: v, exact: true }).click();
const tick = (s: Stage, name: string) => s.getByRole('checkbox', { name, exact: true }).check();
const button = (s: Stage, name: string | RegExp) => s.getByRole('button', { name });

const more = async (s: Stage, name: RegExp, n: number) => { for (let i = 0; i < n; i++) await s.getByRole('button', { name }).click(); };

test('every roll is looked at, and a different colour stops the work', async ({ page }) => {
  const s = await open(page, 'roll-match');
  await expect(button(s, '붙이기 시작하기')).toHaveCount(0);
  for (const x of ['같아요', '같아요', '달라요', '같아요', '달라요']) await go(s, `번호가 ${x}`);
  await expect(heading(s)).toHaveText('1롤이 모자라요');
  await expect(button(s, '붙이기 시작하기')).toHaveCount(0);
  await go(s, '같은 번호로 더 받았어요');
  await expect(heading(s)).toHaveText('4번 롤의 번호를 봐요');
  await go(s, '번호가 같아요');
  await go(s, '붙이기 시작하기');
  await more(s, /늘리기/, 3);
  await expect(heading(s)).toHaveText('멈추고 색을 봐요');
  await go(s, '색이 달라요');
  await expect(heading(s)).toHaveText('더 붙이지 않아요');
  await expect(s.getByRole('button')).toHaveText(['처음부터 보기']);
});

test('the length shows only after three heights, and one length is tried first', async ({ page }) => {
  const s = await open(page, 'drop-cut');
  await expect(s.getByRole('group', { name: '벽의 높이' })).toContainText('안 잼');
  await more(s, /늘리기/, 2);
  await expect(s.getByRole('group', { name: '벽의 높이' })).toContainText('236cm');
  await chip(s, /잰 데/, '가운데');
  await more(s, /늘리기/, 4);
  await expect(heading(s)).toHaveText('벽의 높이를 세 군데 재요');
  await expect(button(s, '한 장을 잘랐어요')).toBeDisabled();
  await chip(s, /잰 데/, '오른쪽');
  await more(s, /줄이기/, 1);
  await expect(heading(s)).toHaveText('265cm로 한 장만 잘라요');
  await go(s, '한 장을 잘랐어요');
  await go(s, '짧거나 안 맞아요');
  await expect(heading(s)).toHaveText('더 자르지 않아요');
  await go(s, '다시 재기');
  await expect(s).toContainText('안 잰 데가 3곳 남았어요');
});

test('a wet wall is never covered, and it is looked at again after drying', async ({ page }) => {
  const s = await open(page, 'damp-wall');
  await go(s, '젖었어요');
  await expect(s.getByRole('button')).toHaveText(['새는 데를 고쳤어요']);
  await go(s, '새는 데를 고쳤어요');
  await more(s, /늘리기/, 4);
  await expect(heading(s)).toHaveText('벽을 다시 봐요');
  await go(s, '곰팡이가 있어요');
  await go(s, '1m보다 좁아요');
  await expect(button(s, '닦고 새는 데도 고쳤어요')).toBeDisabled();
  for (const x of ['마스크와 장갑을 꼈어요', '창문을 열었어요', '세제를 섞지 않았어요']) await tick(s, x);
  await go(s, '닦고 새는 데도 고쳤어요');
  await go(s, '눈이나 목이 따가워요');
  await expect(heading(s)).toHaveText('밖으로 나와요');
  await go(s, '처음부터 보기');
  await go(s, '곰팡이가 있어요');
  await go(s, '1m보다 넓어요');
  await expect(heading(s)).toHaveText('혼자 닦지 않아요');
});

test('the cover comes off only when the light stays dark', async ({ page }) => {
  const s = await open(page, 'switch-wrap');
  await go(s, '불이 안 켜져요');
  await expect(heading(s)).toHaveText('등부터 고쳐요');
  await expect(s.getByRole('button')).toHaveText(['등을 고쳤어요']);
  await go(s, '등을 고쳤어요');
  await go(s, '불이 켜져요');
  await go(s, '차단기를 내렸어요');
  await go(s, '불이 켜져요');
  await expect(heading(s)).toHaveText('아직 전기가 흘러요');
  await expect(s.getByRole('button')).toHaveText(['다른 차단기를 내렸어요']);
  await go(s, '다른 차단기를 내렸어요');
  await go(s, '불이 안 켜져요');
  await go(s, '바르고 덮개를 덮었어요');
  await go(s, '풀이 안으로 들어갔어요');
  await expect(heading(s)).toHaveText('만지지 말고 전기 기사를 불러요');
  await expect(button(s, /차단기를 올렸어요/)).toHaveCount(0);
});

test('each sheet has its own time, and a dry one is pasted again', async ({ page }) => {
  const s = await open(page, 'paste-soak');
  await expect(button(s, '1번 장을 붙였어요')).toBeDisabled();
  await more(s, /늘리기/, 1);
  await go(s, '1번 장을 붙였어요');
  await expect(heading(s)).toHaveText('2번 장을 5분 더 둬요');
  await more(s, /늘리기/, 3);
  await expect(heading(s)).toHaveText('2번 장의 풀을 만져 봐요');
  await go(s, '말라서 풀을 다시 발랐어요');
  await expect(heading(s)).toHaveText('3번 장을 붙여요');
  await go(s, '3번 장을 붙였어요');
  await expect(heading(s)).toHaveText('2번 장을 10분 더 둬요');
  await more(s, /늘리기/, 2);
  await go(s, '2번 장을 붙였어요');
  await expect(heading(s)).toHaveText('이음매가 벌어졌는지 봐요');
});

test('an old or unknown floor is tested first, and a torn one sends people out', async ({ page }) => {
  const s = await open(page, 'old-floor');
  await go(s, '모르겠어요');
  await expect(heading(s)).toHaveText('뜯지 말고 검사를 맡겨요');
  await expect(button(s, '다 걷었어요')).toHaveCount(0);
  await go(s, '검사에서 석면이 있대요');
  await expect(heading(s)).toHaveText('갈거나 긁지 않아요');
  await go(s, '벌써 뜯었어요');
  await expect(s).toContainText('쓸거나 청소기를 돌리지 않아요');
  await go(s, '문을 닫고 나왔어요');
  await go(s, '검사를 맡겼어요');
  await expect(heading(s)).toHaveText('결과가 나올 때까지 들어가지 않아요');
  await expect(button(s, '벌써 뜯었어요')).toHaveCount(0);
  await go(s, '검사에서 석면이 있대요');
  await expect(heading(s)).toHaveText('문을 닫아 두고 철거 업체에 맡겨요');
  await expect(s.getByRole('button')).toHaveText(['처음부터 보기']);
  await go(s, '처음부터 보기');
  await go(s, '벌써 뜯었어요');
  await go(s, '문을 닫고 나왔어요');
  await go(s, '검사를 맡겼어요');
  await go(s, '검사에서 석면이 없대요');
  await go(s, '밑에서 헌 타일이 나왔어요');
  await expect(s).toContainText('밑에서 나온 타일은 더 오래됐어요');
});

test('a floor that was not measured is not called dry', async ({ page }) => {
  const s = await open(page, 'floor-dry');
  await expect(button(s, '난방을 껐어요')).toBeDisabled();
  await more(s, /늘리기/, 1);
  await expect(heading(s)).toHaveText('아직 깔지 않아요');
  await go(s, '말리고 다시 재기');
  await more(s, /줄이기/, 4);
  await expect(heading(s)).toHaveText('난방을 꺼요');
  await go(s, '난방을 껐어요');
  await expect(button(s, '다 깔았어요')).toBeDisabled();
  await more(s, /늘리기/, 3);
  await go(s, '다 깔았어요');
  await go(s, '난방이 켜져 있어요');
  await expect(heading(s)).toHaveText('난방을 바로 꺼요');
  await go(s, '난방을 껐어요');
  await more(s, /늘리기/, 6);
  await expect(heading(s)).toHaveText('난방을 조금씩 올려요');
});

test('the can stays shut until flames, plugs and windows are seen to', async ({ page }) => {
  const s = await open(page, 'glue-air');
  await go(s, '모르겠어요');
  await expect(button(s, '통을 열었어요')).toBeDisabled();
  for (const x of ['가스레인지와 보일러를 껐어요', '전기 플러그를 뽑았어요', '창문을 모두 열었어요']) await tick(s, x);
  await go(s, '통을 열었어요');
  await expect(button(s, '어지러워요')).toBeVisible();
  await go(s, '다 바르고 뚜껑을 닫았어요');
  await go(s, '누가 불을 켰어요');
  await expect(heading(s)).toHaveText('스위치를 만지지 말고 나가요');
  await go(s, '처음부터 보기');
  await go(s, '없어요');
  await expect(s.getByRole('checkbox')).toHaveCount(1);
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
