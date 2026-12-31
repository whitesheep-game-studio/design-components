import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 골프 연습장 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'bay-fit range-clear ball-count net-watch club-check tee-mat stray-ball swing-film'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();
const chip = (s: Stage, group: RegExp, v: string) => s.getByRole('group', { name: group }).getByRole('button', { name: v, exact: true }).click();
const button = (s: Stage, name: string | RegExp) => s.getByRole('button', { name });

const said = (s: Stage, text: string) => expect(s.getByText(text, { exact: true }).first()).toBeVisible();

test('a bay is picked with a reason, and nobody gets a bay that does not fit', async ({ page }) => {
  const s = await open(page, 'bay-fit');
  await expect(heading(s)).toHaveText('3번 타석이에요');
  await chip(s, /손님에게/, '왼손으로 쳐요');
  await expect(heading(s)).toHaveText('1번 타석이에요');
  await chip(s, /손님에게/, '처음이에요');
  await expect(heading(s)).toHaveText('7번 타석이에요');
  await said(s, '왼손 타석이 없어 두 옆이 빈 곳이에요. 두 옆이 비었어요');
  await expect(button(s, /^6번 타석/)).toHaveCount(0);
  await go(s, /^4번 타석, 빔/);
  await said(s, '손님이 고른 곳이에요. 달라지는 점을 말해 줘요.');
  await state(page, '맞는 곳 없음');
  await expect(heading(s)).toHaveText('맞는 타석이 없어요');
  await expect(button(s, /타석 주기/)).toHaveCount(0);
});

test('nobody walks out before every bay has stopped, one by one', async ({ page }) => {
  const s = await open(page, 'range-clear');
  await go(s, '멈춰 달라고 방송하기');
  for (let i = 1; i < 8; i++) await go(s, `${i}번 타석 멈춤`);
  await expect(heading(s)).toHaveText('1곳이 남았어요');
  await expect(button(s, '2명 나가기')).toBeDisabled();
  await go(s, '8번 타석 멈춤');
  await go(s, '나가는 사람 늘리기');
  await go(s, '3명 나가기');
  await go(s, '공이 날아왔어요');
  await go(s, '모두 나왔어요. 다시 멈추기');
  await expect(heading(s)).toHaveText('8곳이 남았어요');
});

test('the range opens only when as many came back as went out', async ({ page }) => {
  const s = await open(page, 'range-clear');
  await state(page, '줍는 중');
  await go(s, '다 주웠어요. 들어온 수 세기');
  await go(s, '들어온 사람 늘리기');
  await expect(heading(s)).toHaveText('1명이 안 들어왔어요');
  await expect(button(s, '다시 쳐도 된다고 말하기')).toBeDisabled();
  await go(s, '들어온 사람 늘리기');
  await go(s, '다시 쳐도 된다고 말하기');
  await expect(heading(s)).toHaveText('다시 쳐도 된다고 말했어요');
});

test('balls are fetched early, and cracked ones never go back', async ({ page }) => {
  const s = await open(page, 'ball-count');
  await expect(heading(s)).toHaveText('20분 뒤에 주우러 나가요');
  await s.getByRole('slider').fill('1000');
  await expect(heading(s)).toHaveText('지금 주우러 나가요');
  await go(s, '주워 왔어요');
  await go(s, '금 간 공 10개 빼기');
  await said(s, '뺀 공은 다시 넣지 않아요');
  await go(s, '마른 공 넣기');
  await expect(s.getByRole('img', { name: '기계에 2790개, 1000개가 되면 주우러 나감' })).toBeVisible();
  await state(page, '세는 기계가 끊김');
  await expect(heading(s)).toHaveText('몇 개 남았는지 몰라요');
});

test('a hole closes the bays in front of it, and a tied hole is not a repair', async ({ page }) => {
  const s = await open(page, 'net-watch');
  await go(s, '구멍이 없어요');
  await go(s, '구멍이 있어요');
  for (let i = 0; i < 4; i++) await go(s, '구멍이 없어요');
  await expect(heading(s)).toHaveText('3~4번 타석을 닫아요');
  await said(s, '끈으로 묶은 것은 고친 것이 아니에요');
  await go(s, '새 그물로 고쳤어요');
  await expect(heading(s)).toHaveText('본 곳에 구멍이 없어요');
});

test('the net comes down before the wind is too strong, and goes up after a look', async ({ page }) => {
  const s = await open(page, 'net-watch');
  await state(page, '구멍 없음');
  const wind = s.getByRole('slider');
  await wind.fill('8');
  await expect(heading(s)).toHaveText('지금 그물을 내려요');
  await wind.fill('15');
  await expect(heading(s)).toHaveText('그물에 다가가지 않아요');
  await expect(button(s, '멈추고 내렸어요')).toHaveCount(0);
  await wind.fill('9');
  await go(s, '멈추고 내렸어요');
  await expect(button(s, '올리고 칸마다 보기')).toHaveCount(0);
  await wind.fill('2');
  await expect(button(s, '올리고 칸마다 보기')).toBeDisabled();
  await s.getByRole('checkbox').first().check();
  await s.getByRole('checkbox').last().check();
  await go(s, '올리고 칸마다 보기');
  await said(s, '6칸 남았어요');
});

test('a doubtful club is not lent', async ({ page }) => {
  const s = await open(page, 'club-check');
  await go(s, '뜨거운 차나 볕에 있었어요');
  await expect(heading(s)).toHaveText('머리를 봐요');
  await expect(s.getByText(/뜨거운 곳에 있으면 풀이 물러져요/)).toBeVisible();
  await go(s, '이상 없어요');
  await expect(heading(s)).toHaveText('이음새를 살짝 돌려요');
  await expect(s.getByText(/뜨거운 곳에 있으면 풀이 물러져요/)).toBeVisible();
  await go(s, '모르겠어요');
  await expect(heading(s)).toHaveText('이 채는 안 빌려줘요');
  await expect(button(s, '빌려주기')).toHaveCount(0);
  await go(s, '꼬리표 달고 따로 두기');
  await expect(heading(s)).toHaveText('꼬리표를 달았어요');
  await go(s, '다음 채 보기');
  for (let i = 0; i < 4; i++) await go(s, '이상 없어요');
  await expect(heading(s)).toHaveText('본 곳에 이상이 없어요');
  await go(s, '빌려주기');
  await go(s, '돌려받았어요. 다시 보기');
  await go(s, '이상해요');
  await said(s, '손님이 낸 것이라고 정하지 않아요.');
});

test('a mat is turned once, then changed, and a loose edge closes the bay', async ({ page }) => {
  const s = await open(page, 'tee-mat');
  await expect(heading(s)).toHaveText('반대로 돌려요');
  await go(s, '돌렸어요');
  await said(s, '덜 닳은 줄이 치는 쪽으로 왔어요');
  await go(s, '치는 줄 앞, 덜 닳음. 바꾸기');
  await expect(heading(s)).toHaveText('새 매트로 바꿔요');
  await chip(s, /닳은 것/, '끝이 들떴어요');
  await expect(heading(s)).toHaveText('4번 타석을 닫아요');
  await go(s, '고쳤어요. 다시 보기');
  await go(s, '새 매트로 바꿨어요');
  await expect(heading(s)).toHaveText('바꿨어요');
});

test('a person comes first, and the bays stay closed without a hole', async ({ page }) => {
  const s = await open(page, 'stray-ball');
  await go(s, '사람');
  await said(s, '사람에 맞음, 멈춘 타석 모두');
  await go(s, '네, 또는 모르겠어요');
  await expect(s.getByRole('link', { name: '119에 전화' })).toBeVisible();
  await go(s, '구급대가 왔어요');
  await go(s, '못 찾았어요');
  await said(s, '구멍을 못 찾아도 책임자가 볼 때까지 안 열어요');
  await go(s, '책임자에게 알리기');
  await expect(heading(s)).toHaveText('책임자에게 알렸어요');
});

test('filming, keeping and posting are asked apart, and silence is a no', async ({ page }) => {
  const s = await open(page, 'swing-film');
  await go(s, '열네 살 아래예요');
  await expect(heading(s)).toHaveText('보호자에게 먼저 물어요');
  await go(s, '보호자가 좋대요');
  await expect(heading(s)).toHaveText('스윙을 찍어도 될까요?');
  await go(s, '좋아요');
  await go(s, '좋아요');
  await go(s, '말이 없어요');
  await said(s, '안 올려요');
  await go(s, '영상 지우기');
  await expect(heading(s)).toHaveText('영상을 지웠어요');
  await go(s, '처음으로');
  await go(s, '싫어요');
  await expect(heading(s)).toHaveText('찍지 않고 가르쳐요');
  await go(s, '몸을 잡기 전에 묻기');
  await go(s, '좋아요');
  await said(s, '다음에 잡을 때 또 물어요');
  await go(s, '다음에 또 묻기');
  await go(s, '말이 없어요');
  await expect(heading(s)).toHaveText('말과 시범으로 가르쳐요');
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
