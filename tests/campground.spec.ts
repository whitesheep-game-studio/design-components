import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 캠핑장 운영 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'tent-gap tent-air plug-share gust-line river-move ash-drum late-gate douse-reach'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();
const chip = (s: Stage, group: RegExp, v: string) => s.getByRole('group', { name: group }).getByRole('button', { name: v, exact: true }).click();
const button = (s: Stage, name: string | RegExp) => s.getByRole('button', { name });

const said = (s: Stage, text: string) => expect(s.getByText(text, { exact: true }).first()).toBeVisible();

const tick = (s: Stage, name: string | RegExp) => s.getByRole('checkbox', { name }).check();

const more = async (s: Stage, name: RegExp, n: number) => { for (let i = 0; i < n; i++) await s.getByRole('button', { name }).click(); };

test('a tent is placed only when both gaps are wide enough', async ({ page }) => {
  const s = await open(page, 'tent-gap');
  await expect(heading(s)).toHaveText('오른쪽으로 1m 옮겨요');
  await expect(button(s, '자리 정하기')).toBeDisabled();
  await more(s, /띄운 거리.* 늘리기/, 1);
  await expect(s.locator('.cgd-span').first()).not.toHaveAttribute('data-k', 'off');
  await expect(button(s, '자리 정하기')).toBeEnabled();
  await tick(s, /타프도/);
  await expect(heading(s)).toHaveText('타프를 접거나 넓은 자리로 가요');
  await go(s, '넓은 자리로 바꾸기');
  await go(s, '자리 정하기');
  await expect(heading(s)).toHaveText('이 자리에 쳐요');
});

test('a gap on the right says to move left', async ({ page }) => {
  const s = await open(page, 'tent-gap');
  await more(s, /띄운 거리.* 늘리기/, 3);
  await expect(heading(s)).toHaveText('왼쪽으로 1m 옮겨요');
});

test('dying charcoal goes out of the tent', async ({ page }) => {
  const s = await open(page, 'tent-air');
  await go(s, '숯이나 장작');
  await said(s, '꺼져 가는 숯에서도 일산화탄소가 나와요');
  await go(s, '밖으로 옮겼어요');
  await expect(heading(s)).toHaveText('숯을 밖으로 옮겼어요');
});

test('a heater needs all four and is off at night', async ({ page }) => {
  const s = await open(page, 'tent-air');
  await go(s, '기름이나 가스 난로');
  for (const x of [/경보기를/, /위와 아래/, /끄기로/]) await tick(s, x);
  await expect(button(s, '적어 두기')).toBeDisabled();
  await tick(s, /침낭/);
  await go(s, '적어 두기');
  await said(s, '경보기가 있어도 켠 채로 자지 않아요');
});

test('an alarm takes everyone out and nobody goes back in', async ({ page }) => {
  const s = await open(page, 'tent-air');
  await go(s, '경보가 울리거나 머리가 아파요');
  await expect(s.getByRole('link', { name: /119/ })).toBeVisible();
  await go(s, '못 나온 사람이 있어요');
  await said(s, '문을 활짝 열고 밖에서 불러요. 혼자 들어가지 않아요');
  await go(s, '모두 나왔어요');
  await expect(heading(s)).toHaveText('열어 두고 들어가지 않아요');
  await expect(s.getByRole('link', { name: /119/ })).toBeVisible();
});

test('watts are added up and too many are not plugged in', async ({ page }) => {
  const s = await open(page, 'plug-share');
  await tick(s, /감긴 선/);
  await tick(s, /젖지/);
  await expect(button(s, '꽂기')).toBeEnabled();
  await chip(s, /꽂을 것/, '밥솥 500W');
  await said(s, '650W예요. 600W보다 50W 많아요. 하나를 빼요');
  await expect(button(s, '꽂기')).toBeDisabled();
  await chip(s, /꽂을 것/, '전기요 120W');
  await expect(heading(s)).toHaveText('530W, 꽂을 수 있어요');
  await expect(s.locator('.bks-limit')).toHaveAttribute('d', 'M138 30V80');
  await go(s, '꽂기');
  await expect(heading(s)).toHaveText('이대로 써요');
});

test('a breaker is raised once, after everything is pulled', async ({ page }) => {
  const s = await open(page, 'plug-share');
  await go(s, '차단기가 내려갔어요');
  await expect(button(s, '한 번만 올리기')).toBeDisabled();
  await tick(s, /모두 뽑았어요/);
  await tick(s, /젖은 데가/);
  await go(s, '한 번만 올리기');
  await go(s, '다시 내려갔어요');
  await expect(heading(s)).toHaveText('이 자리는 전기를 쓰지 않아요');
  await expect(button(s, /올리기/)).toHaveCount(0);
});

test('wind asks for the fire, then the tarp, then people first', async ({ page }) => {
  const s = await open(page, 'gust-line');
  await expect(heading(s)).toHaveText('불부터 꺼요');
  await more(s, /바람.* 늘리기/, 1);
  await tick(s, /불을 다/);
  await expect(heading(s)).toHaveText('타프를 접어요');
  await more(s, /바람.* 늘리기/, 4);
  await expect(heading(s)).toHaveText('사람부터 관리동으로 모아요');
  await expect(s.getByRole('checkbox', { name: /타프/ })).toHaveCount(0);
  await go(s, '모두 관리동에 모였어요');
  await go(s, '바람이 잦아들었어요');
  await go(s, '다시 세졌어요');
  await expect(heading(s)).toHaveText('바람이 잦아들 때까지 안에 있어요');
});

test('a fire still burning holds the move', async ({ page }) => {
  const s = await open(page, 'gust-line');
  await state(page, '사람 모으기');
  await expect(button(s, '모두 관리동에 모였어요')).toBeDisabled();
});

test('one sign in the water is enough to clear the bank', async ({ page }) => {
  const s = await open(page, 'river-move');
  await expect(heading(s)).toHaveText('물과 상류 비를 지켜봐요');
  await tick(s, /흐려졌어요/);
  await expect(heading(s)).toHaveText('지금 비워요');
  await go(s, '비우기 시작하기');
  await expect(heading(s)).toHaveText('물가 줄부터 나와요');
  await go(s, '물가 줄 모두 나왔어요');
  await go(s, '대답이 없어요');
  await expect(s.getByRole('link', { name: /119/ })).toBeVisible();
  await go(s, '가운데 줄 모두 나왔어요');
  await go(s, '안쪽 줄 모두 나왔어요');
  await go(s, '높은 곳에서 사람 세기');
  await expect(heading(s)).toHaveText('2명이 안 보여요');
  await expect(button(s, '다 모였어요')).toBeDisabled();
  await more(s, /모인 사람.* 늘리기/, 2);
  await go(s, '다 모였어요');
  await expect(heading(s)).toHaveText('모두 높은 곳에 있어요');
});

test('rain upstream at the limit clears the bank and a flooded path is not crossed', async ({ page }) => {
  const s = await open(page, 'river-move');
  await more(s, /비.* 늘리기/, 2);
  await expect(button(s, '비우기 시작하기')).toHaveCount(0);
  await more(s, /비.* 늘리기/, 1);
  await go(s, '비우기 시작하기');
  await go(s, '길이 물에 잠겼어요');
  await expect(heading(s)).toHaveText('건너지 않아요');
  await expect(s.getByRole('link', { name: /119/ })).toBeVisible();
});

test('ash waits its days and a warm drum starts again', async ({ page }) => {
  const s = await open(page, 'ash-drum');
  await expect(heading(s)).toHaveText('4일 더 둬요');
  await expect(button(s, '저어 보기')).toBeDisabled();
  await chip(s, /재통/, '3번');
  await go(s, '저어 보기');
  await go(s, '조금이라도 따뜻해요');
  await go(s, '물을 붓고 처음부터 세기');
  await expect(heading(s)).toHaveText('7일 더 둬요');
});

test('new ash goes in an empty drum or starts the count again', async ({ page }) => {
  const s = await open(page, 'ash-drum');
  await chip(s, /재통/, '3번');
  await go(s, '저어 보기');
  await go(s, '차가워요');
  await go(s, '비우기');
  await go(s, '재통 보기');
  await go(s, '새 재 넣기');
  await expect(heading(s)).toHaveText('빈 통에 넣어요');
  await chip(s, /재통/, '2번');
  await expect(heading(s)).toHaveText('이 통은 처음부터 다시 세요');
  await go(s, '넣고 뚜껑 덮기');
  await expect(heading(s)).toHaveText('7일 더 둬요');
  await go(s, '쓰레기통에서 연기가 나요');
  await expect(s.getByRole('link', { name: /119/ })).toBeVisible();
});

test('no car goes between sleeping tents', async ({ page }) => {
  const s = await open(page, 'late-gate');
  await chip(s, /들어갈 길/, '텐트 사이로 차 타고');
  await expect(heading(s)).toHaveText('텐트 사이로는 가지 않아요');
  await expect(button(s, '데려가기')).toBeDisabled();
  await chip(s, /들어갈 길/, '바깥 길로 차 타고');
  await expect(button(s, '데려가기')).toBeDisabled();
  for (const x of [/시속/, /전조등/, /음악/]) await tick(s, x);
  await go(s, '데려가기');
  await go(s, '길에 사람이 있어요');
  await expect(button(s, '자리에 왔어요')).toHaveCount(0);
  await go(s, '지나갔어요');
  await go(s, '자리에 왔어요');
  await go(s, '차 안');
  await expect(heading(s)).toHaveText('시동을 끄고 자요');
});

test('every pair of sites has an extinguisher before they are looked at', async ({ page }) => {
  const s = await open(page, 'douse-reach');
  await expect(heading(s)).toHaveText('3번, 4번 자리가 비어요');
  await chip(s, /소화기를 둔 곳/, '2번과 3번 사이');
  await expect(heading(s)).toHaveText('4번 자리가 비어요');
  await expect(button(s, '하나씩 보기')).toBeDisabled();
  await chip(s, /소화기를 둔 곳/, '2번과 3번 사이');
  await chip(s, /소화기를 둔 곳/, '3번과 4번 사이');
  await go(s, '하나씩 보기');
  await chip(s, /바늘/, '몰라요');
  await go(s, '새것으로 바꿨어요');
  for (const x of [/바늘/, /핀/]) await chip(s, x, '예');
  await chip(s, /앞이/, '아니요');
  await go(s, '앞을 치웠어요');
  await go(s, '다음 소화기 보기');
  await chip(s, /핀/, '아니요');
  await go(s, '두 자리 불 막기');
  for (const x of [/바늘/, /핀/, /앞이/]) await chip(s, x, '예');
  await go(s, '다 봤어요');
  await expect(heading(s)).toHaveText('3번, 4번 자리는 불을 쓰지 않아요');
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
