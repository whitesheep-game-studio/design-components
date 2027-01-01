import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 네일숍 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'nail-look tip-shape file-depth soak-wait gel-edge lamp-pull nick-stop foot-ask'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();
const chip = (s: Stage, group: RegExp, v: string) => s.getByRole('group', { name: group }).getByRole('button', { name: v, exact: true }).click();
const button = (s: Stage, name: string | RegExp) => s.getByRole('button', { name });

const said = (s: Stage, text: string) => expect(s.getByText(text, { exact: true }).first()).toBeVisible();

const tick = (s: Stage, name: string | RegExp) => s.getByRole('checkbox', { name }).check();

const more = async (s: Stage, name: RegExp, n: number) => { for (let i = 0; i < n; i++) await s.getByRole('button', { name }).click(); };

test('a green or dark nail is left bare and named at the end', async ({ page }) => {
  const s = await open(page, 'nail-look');
  await go(s, '보이는 것이 없어요');
  await go(s, '얇고 휘어요');
  await expect(heading(s)).toHaveText('짧게 하고 갈지 않아요');
  await go(s, '다음 손톱');
  await go(s, '초록빛이 보여요');
  await expect(heading(s)).toHaveText('이 손톱은 비워 둬요');
  await go(s, '다음 손톱');
  await go(s, '보이는 것이 없어요');
  await go(s, '검은 줄이 있어요');
  await said(s, '무슨 병인지 말하지 않아요. 병원에서 보라고만 해요');
  await go(s, '다 봤어요');
  await expect(heading(s)).toHaveText('손톱 3개에만 발라요');
  await said(s, '비워 둘 손톱: 중지, 소지');
});

test('too long or too sharp cannot start', async ({ page }) => {
  const s = await open(page, 'tip-shape');
  await more(s, /늘리기/, 4);
  await expect(button(s, '한 손톱 먼저 하기')).toBeEnabled();
  await more(s, /늘리기/, 1);
  await said(s, '6mm까지만 해요');
  await expect(button(s, '한 손톱 먼저 하기')).toBeDisabled();
  await more(s, /줄이기/, 4);
  await chip(s, /자주 하는 일/, '아기를 안아요');
  await said(s, '2mm까지만 해요');
  await more(s, /줄이기/, 1);
  await chip(s, /끝 모양/, '뾰족하게');
  await expect(heading(s)).toHaveText('끝이 너무 뾰족해요');
  await expect(button(s, '한 손톱 먼저 하기')).toBeDisabled();
  await chip(s, /끝 모양/, '둥글게');
  await go(s, '한 손톱 먼저 하기');
  await go(s, '바꾸고 싶대요');
  await expect(heading(s)).toHaveText('둥글게 2mm로 해 봐요');
});

test('filing stops by itself at the base gel', async ({ page }) => {
  const s = await open(page, 'file-depth');
  await go(s, '한 겹 갈았어요');
  await go(s, '뜨겁대요');
  await expect(s.getByRole('button')).toHaveText(['이제 안 뜨겁대요']);
  await go(s, '이제 안 뜨겁대요');
  await more(s, /^한 겹 갈았어요$/, 2);
  await expect(heading(s)).toHaveText('여기서 멈춰요');
  await expect(button(s, '한 겹 갈았어요')).toHaveCount(0);
  await go(s, '손톱이 드러났어요');
  await said(s, '오늘은 젤을 올리지 않고 짧게 다듬어요');
});

test('soaking is never cut short, and after two more rounds it grows out', async ({ page }) => {
  const s = await open(page, 'soak-wait');
  for (const x of [/크림/, /솜/, /감쌌어요/]) { await expect(button(s, '시간 재기')).toBeDisabled(); await tick(s, x); }
  await go(s, '시간 재기');
  await more(s, /늘리기/, 9);
  await expect(button(s, '저절로 밀려요')).toBeDisabled();
  await more(s, /늘리기/, 1);
  for (let i = 0; i < 2; i++) {
    await go(s, '안 밀려요');
    await go(s, '다시 감쌌어요');
    await expect(heading(s)).toHaveText('5분 더 기다려요');
    await more(s, /늘리기/, 5);
  }
  await go(s, '안 밀려요');
  await expect(heading(s)).toHaveText('뜯지 않고 길러요');
  await state(page, '불리는 중');
  await go(s, '따갑대요');
  await expect(heading(s)).toHaveText('풀고 물로 씻어요');
});

test('gel on the skin is wiped before the lamp', async ({ page }) => {
  const s = await open(page, 'gel-edge');
  for (const x of [/장갑/, /램프/]) { await expect(button(s, '발랐어요')).toBeDisabled(); await tick(s, x); }
  await go(s, '발랐어요');
  await expect(button(s, '램프에 굽기')).toBeDisabled();
  await more(s, /줄이기/, 1);
  await expect(button(s, '램프에 굽기')).toHaveCount(0);
  await go(s, '닿은 것을 닦았어요');
  await go(s, '램프에 굽기');
  await go(s, '가렵거나 빨개요');
  await said(s, '같은 젤을 다시 쓰지 않아요. 병원에 가 보라고 해요');
});

test('heat takes the hand out, and a second time the coat is done again', async ({ page }) => {
  const s = await open(page, 'lamp-pull');
  await more(s, /늘리기/, 3);
  await go(s, '뜨겁대요');
  await expect(heading(s)).toHaveText('손부터 빼요');
  await go(s, '이제 안 뜨겁대요');
  await expect(heading(s)).toHaveText('30초 더 구워요');
  await go(s, '뜨겁대요');
  await expect(heading(s)).toHaveText('닦고 얇게 다시 발라요');
  await go(s, '다시 발랐어요');
  for (const name of ['다음 겹 굽기', '다음 겹 굽기', '손을 뺐어요']) { await expect(button(s, name)).toBeDisabled(); await more(s, /늘리기/, 6); await go(s, name); }
  await expect(heading(s)).toHaveText('다 구웠어요');
});

test('a cut is not finished before the tools are put aside', async ({ page }) => {
  const s = await open(page, 'nick-stop');
  await expect(heading(s)).toHaveText('멈추고 장갑부터 껴요');
  await go(s, '장갑을 꼈어요');
  await go(s, '씻었어요');
  await go(s, '피가 안 멎어요');
  await expect(heading(s)).toHaveText('누른 채로 병원에 가요');
  await go(s, '닿은 도구 보기');
  await expect(heading(s)).toHaveText('닿은 도구를 따로 둬요');
  await go(s, '따로 뒀어요');
  await expect(heading(s)).toHaveText('장갑을 벗고 손을 씻어요');
});

test('a wound or numb feet stop the soak, and hot water waits', async ({ page }) => {
  const s = await open(page, 'foot-ask');
  await go(s, '네');
  await expect(heading(s)).toHaveText('오늘은 발을 하지 않아요');
  await go(s, '다음 손님 보기');
  await go(s, '아니요');
  await go(s, '네');
  await expect(heading(s)).toHaveText('발을 보는 병원에 먼저 가요');
  await go(s, '다음 손님 보기');
  for (const x of ['아니요', '아니요', '네', '아니요']) await go(s, x);
  await expect(button(s, '발 담그기')).toBeDisabled();
  await more(s, /줄이기/, 3);
  await expect(heading(s)).toHaveText('담그고 살살 해요');
  await go(s, '발 담그기');
  await expect(heading(s)).toHaveText('발가락 사이까지 말려요');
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
