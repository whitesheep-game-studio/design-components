import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 해충 방역 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'home-empty flame-off splash-wash bait-count trap-tally gap-close dry-enter nest-back'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();
const chip = (s: Stage, group: RegExp, v: string) => s.getByRole('group', { name: group }).getByRole('button', { name: v, exact: true }).click();
const tick = (s: Stage, name: string) => s.getByRole('checkbox', { name, exact: true }).check();
const button = (s: Stage, name: string | RegExp) => s.getByRole('button', { name });

const more = async (s: Stage, name: RegExp, n: number) => { for (let i = 0; i < n; i++) await s.getByRole('button', { name }).click(); };

test('nothing is sprayed while someone is inside', async ({ page }) => {
  const s = await open(page, 'home-empty');
  await go(s, '못 나가는 분이 있어요');
  await expect(heading(s)).toHaveText('오늘은 뿌리지 않아요');
  await expect(s.getByRole('button')).toHaveText(['처음부터 보기']);
  await go(s, '처음부터 보기');
  await go(s, '모두 나갔어요');
  await expect(button(s, '뿌리기 시작하기')).toBeDisabled();
  for (const x of ['어항을 덮고 공기 펌프를 껐어요', '먹을 것과 그릇을 넣었어요', '장난감과 이불을 치웠어요']) await tick(s, x);
  await go(s, '뿌리기 시작하기');
  await go(s, '누가 들어왔어요');
  await expect(heading(s)).toHaveText('뿌리기를 멈춰요');
  await expect(s.getByRole('button')).toHaveText(['모두 나왔어요']);
});

test('no can is opened before every flame is out, and never too many', async ({ page }) => {
  const s = await open(page, 'flame-off');
  await expect(button(s, '가스 냄새가 나요')).toBeVisible();
  await expect(button(s, '약통 고르기')).toBeDisabled();
  for (const x of ['가스레인지를 끄고 밸브를 잠갔어요', '보일러를 껐어요', '냉장고와 전기난로의 플러그를 뽑았어요']) await tick(s, x);
  await go(s, '약통 고르기');
  await expect(button(s, '뿌리고 나가기')).toBeDisabled();
  await more(s, /늘리기/, 2);
  await expect(heading(s)).toHaveText('약이 너무 많아요');
  await expect(button(s, '뿌리고 나가기')).toBeDisabled();
  await s.getByRole('button', { name: /줄이기/ }).click();
  await go(s, '뿌리고 나가기');
  await go(s, '불꽃이 보여요');
  await expect(heading(s)).toHaveText('끄려 하지 말고 떨어져요');
});

test('washing counts down, and trouble breathing goes to the phone at once', async ({ page }) => {
  const s = await open(page, 'splash-wash');
  await go(s, '숨이 답답해요');
  await expect(heading(s)).toHaveText('지금 전화해요');
  await go(s, '처음부터 보기');
  await go(s, '눈');
  await more(s, /늘리기/, 1);
  await expect(s).toContainText('10분 더 씻고 안약은 넣지 않아요');
  await expect(button(s, '숨이 답답해요')).toBeVisible();
  await more(s, /늘리기/, 2);
  await expect(heading(s)).toHaveText('정한 시간만큼 씻었어요');
  await expect(button(s, '숨이 답답해요')).toBeVisible();
  await expect(heading(s)).toBeFocused();
  await go(s, '아프지 않아요');
  await go(s, '아직 아파요');
  await expect(heading(s)).toHaveText('지금 전화해요');
});

test('the count ends only when every bait box is back', async ({ page }) => {
  const s = await open(page, 'bait-count');
  await expect(button(s, '6개 놓기')).toBeDisabled();
  for (const x of ['열쇠로 잠기는 통이에요', '아이와 동물이 못 닿아요', '자리를 그림에 적었어요']) await tick(s, x);
  await go(s, '6개 놓기');
  for (const n of ['1', '2', '3', '5', '6']) await chip(s, /거둔 통의 번호/, n);
  await expect(button(s, '끝내기')).toBeDisabled();
  await go(s, '통이 없어졌어요');
  await expect(s.getByRole('button')).toHaveText(['찾았어요', '누가 먹은 것 같아요']);
  await expect(s.getByRole('img', { name: /없어진 통 4번/ })).toBeVisible();
  await go(s, '찾았어요');
  await chip(s, /거둔 통의 번호/, '4');
  await expect(button(s, '통이 없어졌어요')).toHaveCount(0);
  await go(s, '끝내기');
  await expect(heading(s)).toHaveText('남은 약이 없어요');
});

test('the fullest room comes first, and an empty count means no chemical', async ({ page }) => {
  const s = await open(page, 'trap-tally');
  await expect(heading(s)).toHaveText('모든 방을 세어 봐요');
  await expect(button(s, '먹이약 놓기')).toHaveCount(0);
  await go(s, '한 마리도 없어요');
  await chip(s, /방 고르기/, '방');
  await more(s, /늘리기/, 1);
  await expect(heading(s)).toHaveText('주방부터 해요');
  await expect(button(s, '먹이약 놓기')).toBeDisabled();
  await chip(s, /방 고르기/, '화장실');
  await more(s, /늘리기/, 6);
  await expect(heading(s)).toHaveText('화장실부터 해요');
  await tick(s, '숨은 데와 먹을 것을 찾았어요');
  await go(s, '먹이약 놓기');
  await go(s, '다시 세기');
  await expect(heading(s)).toHaveText('모든 방을 세어 봐요');
  for (const x of ['주방', '화장실', '거실', '방']) {
    await chip(s, /방 고르기/, x);
    await go(s, '한 마리도 없어요');
  }
  await expect(heading(s)).toHaveText('약을 쓰지 않아요');
  await expect(button(s, '먹이약 놓기')).toHaveCount(0);
});

test('a gap stays open while something is in the wall, and a wire stops the metal', async ({ page }) => {
  const s = await open(page, 'gap-close');
  await go(s, '소리가 나요');
  await expect(s.getByRole('button')).toHaveText(['소리가 멎었어요']);
  await go(s, '소리가 멎었어요');
  await go(s, '조용해요');
  await expect(heading(s)).toHaveText('틈에 전선이 지나가나요?');
  await go(s, '전선이 없어요');
  await expect(heading(s)).toHaveText('철 수세미를 넣고 막아요');
  await more(s, /줄이기/, 2);
  await expect(heading(s)).toHaveText('실리콘으로 막아요');
  await more(s, /늘리기/, 5);
  await expect(heading(s)).toHaveText('철망이나 철판으로 막아요');
  await go(s, '전선이 지나가요');
  await expect(s.getByRole('button')).toHaveText(['다음 틈 보기']);
});

test('people come back after the wait, the air and a dry floor', async ({ page }) => {
  const s = await open(page, 'dry-enter');
  await expect(button(s, '창을 모두 열었어요')).toBeDisabled();
  await more(s, /늘리기/, 3);
  await go(s, '창을 모두 열었어요');
  await go(s, '어지럽대요');
  await expect(s.getByRole('img', { name: /바닥: 보기 전/ })).toBeVisible();
  await go(s, '처음부터 보기');
  await more(s, /늘리기/, 3);
  await go(s, '창을 모두 열었어요');
  await more(s, /늘리기/, 3);
  await expect(heading(s)).toHaveText('바닥이 말랐나요?');
  await expect(heading(s)).toBeFocused();
  await go(s, '아직 젖었어요');
  await expect(heading(s)).toHaveText('아직 아무도 들이지 않아요');
  await go(s, '이제 말랐어요');
  await go(s, '어지럽대요');
  await expect(heading(s)).toHaveText('모두 밖으로 나와요');
});

test('a big or unknown nest is left alone, and a swarm means going away', async ({ page }) => {
  const s = await open(page, 'nest-back');
  await go(s, '크거나 잘 모르겠어요');
  await expect(s.getByRole('button')).toHaveText(['처음부터 보기']);
  await go(s, '처음부터 보기');
  await go(s, '주먹보다 작아요');
  await expect(button(s, '벌집 떼기')).toBeDisabled();
  for (const x of ['보호복의 틈을 모두 닫았어요', '물러날 길을 비웠어요', '가까이 있던 사람을 보냈어요']) await tick(s, x);
  await go(s, '벌집 떼기');
  await go(s, '벌이 몰려나와요');
  await expect(s).toContainText('20m 더 가요. 팔을 휘두르지 않아요');
  await expect(button(s, '숨이 답답하거나 어지러워요')).toBeVisible();
  await go(s, '멀리 왔어요');
  await expect(heading(s)).toHaveText('쏘인 데가 있나요?');
  await go(s, '쏘인 데만 아파요');
  await go(s, '숨이 답답하거나 어지러워요');
  await expect(heading(s)).toHaveText('바로 전화해요');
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
