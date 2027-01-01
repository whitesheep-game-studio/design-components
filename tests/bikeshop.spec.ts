import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 자전거 수리점 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'tire-air flat-fix brake-stop bolt-force chain-stretch saddle-set ebike-check bike-handback'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();
const chip = (s: Stage, group: RegExp, v: string) => s.getByRole('group', { name: group }).getByRole('button', { name: v, exact: true }).click();
const button = (s: Stage, name: string | RegExp) => s.getByRole('button', { name });

const said = (s: Stage, text: string) => expect(s.getByText(text, { exact: true }).first()).toBeVisible();

const tick = (s: Stage, name: string | RegExp) => s.getByRole('checkbox', { name }).check();

const more = async (s: Stage, name: RegExp, n: number) => { for (let i = 0; i < n; i++) await s.getByRole('button', { name }).click(); };

test('the lower of tire and rim is the limit, and a bulge lets the air out', async ({ page }) => {
  const s = await open(page, 'tire-air');
  await go(s, '보여요');
  await expect(heading(s)).toHaveText('15psi 더 넣어요');
  await more(s, /지금 압력 늘리기/, 6);
  await expect(heading(s)).toHaveText('5psi 빼요');
  await said(s, '바퀴 테가 60psi까지라 더 낮은 쪽을 따라요');
  await expect(button(s, '옆선 보기')).toBeDisabled();
  await more(s, /지금 압력 줄이기/, 1);
  await go(s, '옆선 보기');
  await go(s, '불룩해요');
  await expect(heading(s)).toHaveText('바로 바람을 빼요');
  await go(s, '빼고 다시 끼웠어요');
  await expect(heading(s)).toHaveText('50psi 더 넣어요');
});

test('a worn number is not guessed by hand', async ({ page }) => {
  const s = await open(page, 'tire-air');
  await go(s, '지워졌어요');
  await expect(heading(s)).toHaveText('손으로 눌러 짐작하지 않아요');
});

test('the cause is cleared before the tire is closed', async ({ page }) => {
  const s = await open(page, 'flat-fix');
  await go(s, '못 찾겠어요');
  await go(s, '나란한 두 줄');
  await said(s, '바람이 모자라 바퀴 테에 집혔을 때가 많아요');
  await tick(s, /구멍을 때웠/);
  await expect(button(s, '타이어 닫기')).toBeDisabled();
  await tick(s, /넣을 수/);
  await tick(s, /천으로/);
  await tick(s, /집히지/);
  await go(s, '타이어 닫기');
  await expect(heading(s)).toHaveText('타이어를 닫았어요');
});

test('a hole by the valve gets a new tube', async ({ page }) => {
  const s = await open(page, 'flat-fix');
  await go(s, '밸브 옆');
  await expect(heading(s)).toHaveText('새 튜브로 갈아요');
  await expect(s.getByRole('checkbox', { name: /때웠/ })).toHaveCount(0);
});

test('front and rear are looked at apart and oil means new pads', async ({ page }) => {
  const s = await open(page, 'brake-stop');
  await go(s, '둘 다 있어요');
  await tick(s, /기름/);
  await said(s, '기름은 닦아도 남아요. 1.4mm 남았어도 바꿔요');
  await expect(button(s, '앞 다 봤어요')).toHaveCount(0);
  await go(s, '앞 패드 바꿨어요');
  await go(s, '앞 다 봤어요');
  await expect(heading(s)).toHaveText('뒤 패드를 바꿔요');
  await expect(button(s, '세워 봤어요')).toBeDisabled();
  await go(s, '뒤 패드 바꿨어요');
  await go(s, '뒤 다 봤어요');
  await go(s, '세워 봤어요');
  await expect(heading(s)).toHaveText('두 브레이크로 멈춰요');
});

test('a brake is not taken off when asked', async ({ page }) => {
  const s = await open(page, 'brake-stop');
  await go(s, '떼어 달래요');
  await expect(heading(s)).toHaveText('브레이크는 떼지 않아요');
});

test('the tool matches the part and the bolts go round twice', async ({ page }) => {
  const s = await open(page, 'bolt-force');
  await go(s, /적혀 있어요/);
  await expect(button(s, '조이기 시작하기')).toBeDisabled();
  await more(s, /눈금 줄이기/, 3);
  await go(s, '조이기 시작하기');
  for (let lap = 0; lap < 2; lap++) for (const n of [1, 2, 3, 4]) await go(s, `${n}번, 딱 소리 났어요`);
  await expect(heading(s)).toHaveText('볼트 4개를 5Nm로 조였어요');
  await state(page, '더 조였음');
  await said(s, '풀었다 다시 조여 쓰지 않아요');
});

test('the limit follows the cogs and a good chain is not sold', async ({ page }) => {
  const s = await open(page, 'chain-stretch');
  await go(s, '5~10장');
  await expect(button(s, '손님에게 보이기')).toBeDisabled();
  await chip(s, /걸린 곳/, '0.5%');
  await expect(heading(s)).toHaveText('아직 써요');
  await expect(button(s, '손님에게 보이기')).toHaveCount(0);
  await go(s, '다른 체인 재기');
  await go(s, '11장 넘게');
  await chip(s, /걸린 곳/, '0.5%');
  await expect(heading(s)).toHaveText('체인을 바꿀 때예요');
  await chip(s, /걸린 곳/, '1%');
  await expect(heading(s)).toHaveText('톱니도 함께 봐요');
  await go(s, '손님에게 보이기');
  await go(s, '그대로 탄대요');
  await said(s, '다음에 올 때 다시 재요');
});

test('the seat stops at the line and a beginner keeps both feet flat', async ({ page }) => {
  const s = await open(page, 'saddle-set');
  await go(s, '처음 타요');
  // The frame starts at y 116: the limit line is inside it until too little of the post is left.
  await expect(s.locator('.bks-mark')).toHaveAttribute('d', 'M124 152H156');
  await chip(s, /발이 닿는/, '발끝');
  await expect(heading(s)).toHaveText('안장을 내려요');
  await expect(button(s, '이 높이로 조이기')).toBeDisabled();
  await more(s, /높이 줄이기/, 2);
  await chip(s, /발이 닿는/, '두 발바닥');
  await go(s, '이 높이로 조이기');
  await go(s, '안 돌아요');
  await expect(heading(s)).toHaveText('높이를 맞췄어요');
  await state(page, '한계선 보임');
  await expect(s.locator('.bks-mark')).toHaveAttribute('d', 'M124 110H156');
  await chip(s, /발이 닿는/, '발끝');
  await expect(button(s, '이 높이로 조이기')).toBeDisabled();
  await expect(button(s, /높이 늘리기/)).toBeDisabled();
  await go(s, '더 올려야 해요');
  await expect(heading(s)).toHaveText('더 긴 기둥으로 바꿔요');
});

test('an unsure battery stays outside and smoke stops every question', async ({ page }) => {
  const s = await open(page, 'ebike-check');
  await chip(s, /뜨거워요/, '없어요');
  await chip(s, /부풀거나/, '몰라요');
  await expect(heading(s)).toHaveText('가게에 들이지 않아요');
  await expect(button(s, '맡기')).toHaveCount(0);
  await go(s, '바깥에 따로 두기');
  await expect(button(s, '다 했어요')).toBeDisabled();
  await go(s, '연기가 나요');
  await expect(s.getByRole('link', { name: '119에 전화' })).toHaveAttribute('href', 'tel:119');
  await expect(s.getByRole('checkbox')).toHaveCount(0);
});

test('all four places are seen and the bike is ridden before it goes back', async ({ page }) => {
  const s = await open(page, 'bike-handback');
  await go(s, '바람 됨');
  await go(s, '브레이크 안 됨');
  await go(s, '다시 고쳤어요');
  await go(s, '브레이크 됨');
  await go(s, '체인 됨');
  await go(s, '바퀴 고정 됨');
  await go(s, '소리가 나거나 이상해요');
  await said(s, '어디인지 몰라도 소리가 나면 다시 봐요');
  await go(s, '다시 고쳤어요');
  await expect(heading(s)).toContainText('바람');
  await state(page, '타 보기');
  await go(s, '조용하고 잘 멈춰요');
  await expect(button(s, '쪽지 보내고 돌려주기')).toBeDisabled();
  for (const x of [/^고친/, /안 고친/, /다시 올/]) await tick(s, x);
  await go(s, '쪽지 보내고 돌려주기');
  await expect(heading(s)).toHaveText('돌려줬어요');
});

test('a note that did not go keeps what was seen', async ({ page }) => {
  const s = await open(page, 'bike-handback');
  await state(page, '실패');
  await said(s, '쪽지가 안 갔어요. 본 것은 그대로 있어요');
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
