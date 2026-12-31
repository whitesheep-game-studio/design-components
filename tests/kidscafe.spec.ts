import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 키즈카페 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'jump-turn guardian-match child-search bump-watch sick-clean ball-wash play-round small-part'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();
const chip = (s: Stage, group: RegExp, v: string) => s.getByRole('group', { name: group }).getByRole('button', { name: v, exact: true }).click();
const button = (s: Stage, name: string | RegExp) => s.getByRole('button', { name });

test('one child on a mat, and only with the right age and socks', async ({ page }) => {
  const s = await open(page, 'jump-turn');
  await expect(heading(s)).toHaveText('25번 차례예요');
  await expect(s.getByText('6살부터 뛰어요. 작은 아이 놀이터로')).toBeVisible();
  await expect(button(s, '2번 칸에 올렸어요')).toBeDisabled();
  await s.getByRole('checkbox').check();
  await go(s, '2번 칸에 올렸어요');
  await expect(heading(s)).toHaveText('모든 칸에 한 명씩 있어요');
  await go(s, /^3번 칸/);
  await go(s, '내려왔어요');
  await expect(heading(s)).toHaveText('37번 차례예요');
});

test('a fall stops every mat, and two children on one mat come before the queue', async ({ page }) => {
  const s = await open(page, 'jump-turn');
  await state(page, '두 아이');
  await expect(heading(s)).toHaveText('4번 칸에 한 아이만 남겨요');
  await go(s, '45번이 내려왔어요');
  await go(s, /^4번 칸/);
  await go(s, '넘어졌어요');
  await expect(heading(s)).toHaveText('옆 칸도 멈춰요');
  await expect(button(s, /^1번 칸/)).toBeDisabled();
  await go(s, '모두 멈췄어요');
  await expect(s.getByText('일으켜 세우지 않고 누운 채로 물어요', { exact: true })).toBeVisible();
});

test('the door opens only when the numbers are the same and every child is out', async ({ page }) => {
  const s = await open(page, 'guardian-match');
  await chip(s, /댄 손목띠/, 'A-72');
  await expect(heading(s)).toHaveText('번호가 달라요');
  await expect(s.getByText('문 닫힘')).toBeVisible();
  await go(s, '다시 대 보기');
  await chip(s, /댄 손목띠/, 'A-27');
  await expect(heading(s)).toHaveText('아이 1명이 아직 안에 있어요');
  await expect(s.getByText('문 닫힘')).toBeVisible();
  await go(s, '한 명이 더 나왔어요');
  await expect(s.getByText('문 열림')).toBeVisible();
  await go(s, '함께 나갔다고 적기');
  await expect(heading(s)).toHaveText('함께 나갔어요');
});

test('another adult waits for a call, and no answer is not a yes', async ({ page }) => {
  const s = await open(page, 'guardian-match');
  await go(s, '다른 어른이 왔어요');
  await go(s, '안 받아요');
  await expect(heading(s)).toHaveText('안에서 함께 기다려요');
  await expect(s.getByText('문 닫힘')).toBeVisible();
  await go(s, '아니라고 했어요');
  await expect(heading(s)).toHaveText('문을 열지 않아요');
  await expect(s.getByRole('link', { name: '112에 전화' })).toBeVisible();
});

test('doors are held before the search, and 112 comes at the set time', async ({ page }) => {
  const s = await open(page, 'child-search');
  await expect(heading(s)).toHaveText('앞문을 누가 맡나요?');
  await expect(button(s, /에는 없어요/)).toHaveCount(0);
  await chip(s, /앞문을 지킬 사람/, '김 선생');
  await expect(button(s, '김 선생')).toHaveCount(0);
  await chip(s, /뒷문을 지킬 사람/, '이 선생');
  for (const p of ['볼풀', '화장실', '미끄럼틀 안', '주방과 창고', '파티 방']) await go(s, `${p}에는 없어요`);
  await expect(heading(s)).toHaveText('지금 112에 전화해요');
  await go(s, '전화했어요');
  await go(s, '찾았어요');
  await expect(heading(s)).toHaveText('보호자를 만나게 해요');
  await go(s, '보호자를 만났어요. 문 풀기');
  await expect(heading(s)).toHaveText('문을 풀었어요');
});

test('someone may have taken the child: 112 without waiting', async ({ page }) => {
  const s = await open(page, 'child-search');
  await state(page, '찾는 중');
  await go(s, '누가 데려간 것 같아요');
  await expect(heading(s)).toHaveText('지금 112에 전화해요');
});

test('one sign, or not knowing, goes to 119', async ({ page }) => {
  const s = await open(page, 'bump-watch');
  await go(s, '아니에요');
  await go(s, '모르겠어요');
  await expect(heading(s)).toHaveText('지금 119에 전화해요');
  await expect(s.getByRole('link', { name: '119에 전화' })).toBeVisible();
});

test('no sign still means no more play, a parent, and asking again', async ({ page }) => {
  const s = await open(page, 'bump-watch');
  for (let i = 0; i < 6; i++) await go(s, '아니에요');
  await expect(heading(s)).toHaveText('보호자를 불러요');
  await expect(s.getByText('표시가 안 보여도 다시 놀게 하지 않아요')).toBeVisible();
  await go(s, '불렀어요. 기다리는 중');
  await go(s, '다시 묻기');
  for (let i = 0; i < 6; i++) await go(s, '아니에요');
  await expect(heading(s)).toHaveText('곁에서 다시 물어요');
  await go(s, '보호자가 왔어요');
  await go(s, '건넸다고 적기');
  await expect(heading(s)).toHaveText('적었어요');
});

test('gloves and mask first, and no rinsing before the wet time is over', async ({ page }) => {
  const s = await open(page, 'sick-clean');
  await go(s, '보호자와 함께 있어요');
  await s.getByRole('checkbox').check();
  await go(s, '막았어요');
  await chip(s, /낀 것/, '장갑');
  await expect(button(s, '다 꼈어요')).toBeDisabled();
  await chip(s, /낀 것/, '마스크');
  await go(s, '다 꼈어요');
  await go(s, '봉투에 담았어요');
  await go(s, '닦아 냈어요');
  await expect(button(s, '적셔서 닦았어요')).toBeDisabled();
  await s.getByRole('checkbox').check();
  await go(s, '적셔서 닦았어요');
  await expect(button(s, '물로 닦았어요')).toHaveCount(0);
  await go(s, '5분 뒤에도 젖어 있어요');
  await go(s, '말랐어요. 다시 적셨어요');
  await expect(heading(s)).toHaveText('10분 더 젖은 채로 둬요');
  for (let i = 0; i < 2; i++) await go(s, '5분 뒤에도 젖어 있어요');
  await go(s, '물로 닦았어요');
  await go(s, '비누로 씻었어요');
  await go(s, '말랐어요. 다시 열기');
  await expect(heading(s)).toHaveText('다시 열었어요');
  await expect(s.getByText('볼풀은 공을 씻을 때까지 닫아 둬요')).toBeVisible();
});

test('all balls come out and the floor is cleaned before any go back', async ({ page }) => {
  const s = await open(page, 'ball-wash');
  for (let i = 0; i < 4; i++) await go(s, '꺼냈어요');
  await chip(s, /바닥에서 나온 것/, '동전 모양 건전지');
  await expect(heading(s)).toHaveText('아이가 삼켰는지 알아봐요');
  await go(s, /삼킨 아이가 없어요/);
  await go(s, '닦고 말렸어요');
  for (let i = 0; i < 4; i++) await go(s, '씻었어요');
  await expect(heading(s)).toHaveText('마를 때까지 기다려요');
  for (let i = 1; i <= 4; i++) {
    await expect(button(s, /넣었어요/)).toHaveCount(0);
    await go(s, `${i}번 자루가 다 말랐어요`);
    if (i === 1) await go(s, '금이 간 공 하나 더하기');
    await go(s, i === 1 ? '299개 넣었어요' : '300개 넣었어요');
  }
  await expect(s.getByText('넣은 공 1,199개, 버린 공 1개')).toBeVisible();
  await go(s, '적고 볼풀 열기');
  await expect(heading(s)).toHaveText('볼풀을 열었어요');
});

test('only the broken one is closed, and the one who fixed it does not check it', async ({ page }) => {
  const s = await open(page, 'play-round');
  for (let i = 0; i < 2; i++) await go(s, '그래요');
  await go(s, '아니에요');
  await expect(heading(s)).toHaveText('미끄럼틀을 줄로 막아요');
  await expect(button(s, /^볼풀/)).toBeDisabled();
  await go(s, '줄로 막았어요');
  await expect(button(s, '적고 문 열기')).toHaveCount(0);
  for (let i = 0; i < 4; i++) await go(s, '그래요');
  await expect(heading(s)).toHaveText('미끄럼틀을 닫고 열어요');
  await go(s, /^미끄럼틀/);
  await chip(s, /고친 사람/, '김 선생');
  await expect(button(s, '김 선생')).toHaveCount(0);
  await chip(s, /다시 볼 사람/, '이 선생');
  for (let i = 0; i < 2; i++) await go(s, '그래요');
  await go(s, '적고 문 열기');
  await expect(s.getByText('기구를 모두 써요')).toBeVisible();
});

test('a part that fits the tube leaves the small room, a missing one is asked about', async ({ page }) => {
  const s = await open(page, 'small-part');
  await chip(s, /떨어진 것/, '조각');
  await expect(button(s, '다 들어가요')).toBeDisabled();
  await s.getByRole('checkbox').check();
  await go(s, '다 들어가요');
  await go(s, '남은 조각 하나 빼기');
  await go(s, '1개가 없어요');
  await expect(s.getByText('아이가 삼켰는지부터 알아봐요')).toBeVisible();
  await go(s, '없어진 1개를 찾았어요');
  await expect(heading(s)).toHaveText('3살 미만 방에서 치워요');
  await go(s, '치웠다고 적기');
  await expect(heading(s)).toHaveText('적었어요');
});

test('a battery is not measured, and maybe swallowed is 119 at once', async ({ page }) => {
  const s = await open(page, 'small-part');
  await chip(s, /떨어진 것/, '건전지');
  await expect(s.locator('.kz-tubepic')).toHaveCount(0);
  await go(s, '삼킨 것 같거나 모르겠어요');
  await expect(heading(s)).toHaveText('지금 119에 전화해요');
  await expect(s.getByText('아픈지 기다려 보지 않아요. 토하게 하지 않아요', { exact: true })).toBeVisible();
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
