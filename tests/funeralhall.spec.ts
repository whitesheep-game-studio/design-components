import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 장례식장 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'body-tag death-paper cold-box leave-time coffin-items coffin-carry night-candle price-ask'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();
const chip = (s: Stage, group: RegExp, v: string) => s.getByRole('group', { name: group }).getByRole('button', { name: v, exact: true }).click();
const button = (s: Stage, name: string | RegExp) => s.getByRole('button', { name });

const said = (s: Stage, text: string) => expect(s.getByText(text, { exact: true }).first()).toBeVisible();

const more = async (s: Stage, name: RegExp, n: number) => { for (let i = 0; i < n; i++) await s.getByRole('button', { name }).click(); };

test('two people read all three, and one difference stops it', async ({ page }) => {
  const s = await open(page, 'body-tag');
  await said(s, '오늘 김예신 님도 모시고 있어요. 이름만 보지 않아요');
  await go(s, '셋 다 맞춰 볼게요');
  for (let i = 0; i < 4; i++) await go(s, '같아요');
  await said(s, '둘째 사람, 3가지 가운데 2번째');
  await go(s, '달라요');
  await expect(s.getByRole('button')).toHaveText(['첫 사람부터 다시 맞추기']);
  await go(s, '첫 사람부터 다시 맞추기');
  for (let i = 0; i < 6; i++) await go(s, '같아요');
  await expect(heading(s)).toHaveText('두 사람이 다 맞췄어요');
  await go(s, '다른 분 같으시대요');
  await expect(heading(s)).toHaveText('모시고 나가지 않아요');
});

test('no day is set before the police paper', async ({ page }) => {
  const s = await open(page, 'death-paper');
  await go(s, '모른다고 적힘');
  await expect(heading(s)).toHaveText('경찰 서류를 기다려요');
  await expect(button(s, '맞아요')).toHaveCount(0);
  await go(s, '서류를 받았어요');
  await go(s, '틀린 데가 있어요');
  await expect(s.getByRole('button')).toHaveText(['고쳐 받았어요']);
  await go(s, '고쳐 받았어요');
  await go(s, '맞아요');
  await expect(heading(s)).toHaveText('이제 날을 잡아요');
});

test('a warm box is measured again, then emptied', async ({ page }) => {
  const s = await open(page, 'cold-box');
  await more(s, /늘리기/, 1);
  await expect(button(s, '적고 다음 칸 보기')).toBeVisible();
  await more(s, /늘리기/, 1);
  await expect(button(s, '적고 다음 칸 보기')).toHaveCount(0);
  await go(s, '잘 닫혀 있어요');
  await expect(heading(s)).toHaveText('10분 뒤에 다시 재요');
  await go(s, '그대로예요');
  await said(s, '옮기기 전과 뒤에 두 사람이 이름을 맞춰요');
  await go(s, '옮겨 모셨어요');
  await said(s, '안치 칸 4번');
  await go(s, '안치 칸 다시 보기');
  await go(s, '전기가 나갔어요');
  await go(s, '안 켜졌어요');
  await expect(heading(s)).toHaveText('다른 안치실에 부탁해요');
});

test('the leaving time is counted back from the desk', async ({ page }) => {
  const s = await open(page, 'leave-time');
  await expect(heading(s)).toHaveText('9:40에 나서요');
  await chip(s, /가는 길/, '막힌대요');
  await expect(heading(s)).toHaveText('9:20에 나서요');
  await chip(s, /화장 시각/, '9:00');
  await expect(button(s, '이 시각으로 정하기')).toBeDisabled();
  await chip(s, /화장 시각/, '13:00');
  await go(s, '이 시각으로 정하기');
  await expect(heading(s)).toHaveText('10:50에 발인식을 해요');
  await go(s, '늦을 것 같아요');
  await expect(heading(s)).toHaveText('화장장에 먼저 전화해요');
});

test('the device is asked first, and glass goes back to the family', async ({ page }) => {
  const s = await open(page, 'coffin-items');
  await go(s, '잘 모르겠어요');
  await said(s, '알기 전에는 관을 닫지 않아요');
  await go(s, '있다고 해요');
  await expect(s.getByRole('button')).toHaveText(['꺼낸 것을 봤어요']);
  await go(s, '꺼낸 것을 봤어요');
  await go(s, '관에 넣었어요');
  await go(s, '가족에게 드렸어요');
  await expect(heading(s)).toHaveText('안경, 넣지 못해요');
  await expect(button(s, '관에 넣었어요')).toHaveCount(0);
  await more(s, /^가족에게 드렸어요$/, 3);
  await expect(s.getByRole('img', { name: '관에 넣은 것 1가지, 가족에게 돌려드린 것 4가지' })).toBeVisible();
});

test('six places and even heights before lifting, and tired means down', async ({ page }) => {
  const s = await open(page, 'coffin-carry');
  await expect(button(s, '함께 들었어요')).toBeDisabled();
  await s.getByRole('button', { name: /선 사람.*늘리기/ }).click({ clickCount: 2 });
  await expect(heading(s)).toHaveText('키가 비슷한 사람끼리 마주 서요');
  await go(s, '자리를 바꿔 섰어요');
  await go(s, '함께 들었어요');
  await go(s, '힘들어요');
  await expect(heading(s)).toHaveText('그 자리에 천천히 내려놔요');
  await go(s, '바퀴 달린 대를 써요');
  await expect(heading(s)).toHaveText('가족은 곁에서 함께 걸어요');
  await state(page, '너무 무거움');
  await expect(button(s, '함께 들었어요')).toHaveCount(0);
});

test('with nobody awake every flame is put out', async ({ page }) => {
  const s = await open(page, 'night-candle');
  await go(s, '꽃을 옮겼어요');
  await go(s, '없어요');
  for (const x of ['왼쪽 초부터 꺼요', '오른쪽 초부터 꺼요', '향부터 꺼요']) { await expect(heading(s)).toHaveText(x); await go(s, '껐어요'); }
  await said(s, '켜진 불 0개');
  await go(s, '연기가 나요');
  await said(s, '영정이나 물건을 챙기러 가지 않아요. 나가서 119에 전화해요');
});

test('a total over the first price is shown before it is settled', async ({ page }) => {
  const s = await open(page, 'price-ask');
  await go(s, '가져온 것 쓰기');
  await go(s, '80만원짜리');
  await go(s, '나중에 정하기');
  await go(s, '이어서 고르기');
  await go(s, '20만원짜리');
  await expect(heading(s)).toHaveText('처음 말한 값보다 10만원 많아요');
  await go(s, '다시 고르기');
  for (let i = 0; i < 3; i++) await go(s, '안 하기');
  await expect(heading(s)).toHaveText('모두 0만원이에요');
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
