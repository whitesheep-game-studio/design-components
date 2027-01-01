import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 태권도장 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'spar-return spar-pair gear-on form-line board-hold split-soft van-last poom-date'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();
const chip = (s: Stage, group: RegExp, v: string) => s.getByRole('group', { name: group }).getByRole('button', { name: v, exact: true }).click();
const button = (s: Stage, name: string | RegExp) => s.getByRole('button', { name });

const said = (s: Stage, text: string) => expect(s.getByText(text, { exact: true }).first()).toBeVisible();

const tick = (s: Stage, name: string | RegExp) => s.getByRole('checkbox', { name }).check();

const more = async (s: Stage, name: RegExp, n: number) => { for (let i = 0; i < n; i++) await s.getByRole('button', { name }).click(); };

test('a hit to the head ends the day even when the child says it is fine', async ({ page }) => {
  const s = await open(page, 'spar-return');
  await go(s, '지금은 안 보여요');
  await expect(heading(s)).toHaveText('오늘은 더 하지 않아요');
  await expect(s.getByRole('button')).toHaveText(['보호자에게 말했어요', '위험한 표시가 생겼어요']);
  await go(s, '위험한 표시가 생겼어요');
  await expect(s.getByRole('link', { name: '119에 전화' })).toHaveAttribute('href', 'tel:119');
});

test('the sparring stair needs the days and the answer from the hospital', async ({ page }) => {
  const s = await open(page, 'spar-return');
  await state(page, '품새만');
  await more(s, /늘리기/, 6);
  await said(s, '증상 없이 1일 더 지나면 겨루기 단이에요');
  await more(s, /늘리기/, 1);
  await expect(heading(s)).toHaveText('병원의 대답을 기다려요');
  await expect(s.getByRole('img')).toHaveAttribute('aria-label', '다섯 단 계단 가운데 3번째, 품새');
  await tick(s, /병원에서/);
  await expect(heading(s)).toHaveText('겨루기 연습을 다시 시작해요');
  await go(s, '다시 아프대요');
  await go(s, '날을 다시 세기');
  await expect(heading(s)).toHaveText('집에서 쉬어요');
});

test('a pair over either limit cannot start', async ({ page }) => {
  const s = await open(page, 'spar-pair');
  await expect(button(s, '약속 말하기')).toBeDisabled();
  await chip(s, /짝이 될 아이/, '도윤');
  await said(s, '17cm 차이예요. 10cm까지만 해요');
  await expect(button(s, '약속 말하기')).toBeDisabled();
  await chip(s, /짝이 될 아이/, '지호');
  await said(s, '11kg 차이예요. 5kg까지만 해요');
  await expect(button(s, '약속 말하기')).toBeDisabled();
  await chip(s, /짝이 될 아이/, '서윤');
  await go(s, '약속 말하기');
  for (const x of [/머리는/, /반만/, /그만이라고/]) { await expect(button(s, '겨루기 시작')).toBeDisabled(); await tick(s, x); }
  await go(s, '겨루기 시작');
  await go(s, '한 아이가 그만하재요');
  await expect(heading(s)).toHaveText('바로 멈춰요');
  await go(s, '오늘은 미트로 하기');
  await expect(heading(s)).toHaveText('겨루지 않고 미트로 해요');
});

test('one missing piece means no sparring, and a mouthguard is not borrowed', async ({ page }) => {
  const s = await open(page, 'gear-on');
  await said(s, '옷 안에 차는 것은 만지지 않고 물어요');
  await go(s, '찼어요');
  await go(s, '헐렁해요');
  await go(s, '이제 안 돌아가요');
  for (let i = 0; i < 3; i++) await go(s, '찼어요');
  await said(s, '자기 것만 써요. 빌려 쓰지 않아요');
  await go(s, '없어요');
  await expect(heading(s)).toHaveText('오늘은 미트만 해요');
  await said(s, '없는 것: 입안 보호대. 하나라도 없으면 겨루지 않아요');
  await expect(s.getByRole('button')).toHaveText(['다음 아이 보기']);
});

test('a cracked piece is changed before the next one', async ({ page }) => {
  const s = await open(page, 'gear-on');
  await state(page, '금이 감');
  await expect(button(s, '찼어요')).toHaveCount(0);
  await go(s, '다른 것으로 바꿨어요');
  await expect(heading(s)).toHaveText('다 찼으면 서로 인사해요');
});

test('the form ends where it began, and a stuck line starts at that line', async ({ page }) => {
  const s = await open(page, 'form-line');
  await go(s, '첫 동작 보기');
  await expect(heading(s)).toHaveText('왼쪽으로 돌아 아래막기');
  await more(s, /^다음 동작$/, 8);
  await expect(heading(s)).toHaveText('뒤로 돌아 몸통안막기');
  const spot = () => s.locator('svg.gy-pic circle').first().evaluate((e) => [e.getAttribute('cx'), e.getAttribute('cy')].join());
  await go(s, '여기서 막혔어요');
  await expect(heading(s)).toHaveText('오른쪽으로 돌아 몸통안막기');
  await more(s, /^다음 동작$/, 11);
  await expect(heading(s)).toHaveText('나아가 몸통지르기, 기합');
  const last = await spot();
  await go(s, '바로 서기');
  await go(s, '그 자리예요');
  await go(s, '처음 자리로');
  expect(await spot()).toBe(last);
});

test('facing the child turns the floor round but keeps the words on the child', async ({ page }) => {
  const s = await open(page, 'form-line');
  await go(s, '첫 동작 보기');
  const x = () => s.locator('svg.gy-pic circle').first().evaluate((e) => Number(e.getAttribute('cx')));
  const a = await x();
  await go(s, '마주 서서 보기');
  expect(a).toBeLessThan(150);
  expect(await x()).toBe(300 - a);
  await said(s, '왼쪽을 봐요. 왼쪽과 오른쪽은 아이 쪽으로 말해요');
});

test('a thick or crossed board is not struck, and a board that holds gets thinner', async ({ page }) => {
  const s = await open(page, 'board-hold');
  await chip(s, /송판 두께/, '19mm');
  await expect(heading(s)).toHaveText('이 아이에게는 두꺼워요');
  await expect(button(s, '결 맞추기')).toBeDisabled();
  await chip(s, /송판 두께/, '12mm');
  await go(s, '결 맞추기');
  await expect(button(s, '이대로 잡기')).toBeDisabled();
  await go(s, '한 번 돌리기');
  await go(s, '이대로 잡기');
  for (const x of [/손가락/, /팔꿈치/, /얼굴/]) { await expect(button(s, '쳐도 된다고 말하기')).toBeDisabled(); await tick(s, x); }
  await go(s, '쳐도 된다고 말하기');
  await go(s, '안 깨졌어요');
  await said(s, '하기 싫다고 하면 그만해요');
  await go(s, '안 깨졌어요');
  await said(s, '더 세게 치라고 하지 않아요');
  await go(s, '얇은 것 고르기');
  await expect(heading(s)).toHaveText('6mm로 해요');
});

test('nobody presses, pain makes the angle smaller, and stop ends it', async ({ page }) => {
  const s = await open(page, 'split-soft');
  await go(s, '아직이에요');
  await go(s, '뛰고 왔어요');
  await more(s, /늘리기/, 3);
  await go(s, '눌러 달래요');
  await expect(heading(s)).toHaveText('눌러 주지 않아요');
  await go(s, '방석을 괴었어요');
  await go(s, '아프대요');
  await expect(s.getByRole('img')).toHaveAttribute('aria-label', /다리를 70도 벌리고/);
  await go(s, '그만하재요');
  await said(s, '벌로 다시 시키지 않아요');
  await state(page, '못 일어남');
  await expect(s.getByRole('link', { name: '119에 전화' })).toBeVisible();
});

test('a child with nobody waiting stays aboard, and the bell waits for the last row', async ({ page }) => {
  const s = await open(page, 'van-last');
  await go(s, '보호자를 만났어요');
  await go(s, '아무도 없어요');
  await expect(heading(s)).toHaveText('내려 주지 않고 전화해요');
  await go(s, '도장으로 데려가기');
  await go(s, '보호자를 만났어요');
  await go(s, '보호자를 만났어요');
  await expect(heading(s)).toHaveText('걸어가며 자리를 봐요');
  await more(s, /비었어요$/, 3);
  await expect(button(s, '벨 누르기')).toBeDisabled();
  await go(s, '아이가 있어요');
  await go(s, '보호자를 만났어요');
  await said(s, '5줄 가운데 0줄을 봤어요. 의자 아래도 봐요');
  for (let i = 0; i < 5; i++) { await expect(button(s, '벨 누르기')).toBeDisabled(); await go(s, /비었어요$/); }
  await go(s, '벨 누르기');
  await said(s, '도장에서 기다리는 아이: 서윤');
});

test('the test opens after the months and the costs, and no is always there', async ({ page }) => {
  const s = await open(page, 'poom-date');
  await expect(heading(s)).toHaveText('3달 더 있어야 해요');
  await expect(button(s, '드는 돈 알리기')).toBeDisabled();
  await more(s, /늘리기/, 3);
  await go(s, '드는 돈 알리기');
  await said(s, '모두 100,000원이에요');
  await expect(button(s, '이번에는 안 볼래요')).toBeEnabled();
  for (const x of [/협회에/, /도장에서/, /떨어지면/]) { await expect(button(s, '이번에 볼래요')).toBeDisabled(); await tick(s, x); }
  await go(s, '이번에 볼래요');
  await go(s, '떨어졌어요');
  await said(s, '더 해 볼 것을 하나만 말해요. 다른 아이와 견주지 않아요');
  await go(s, '다음 아이 보기');
  await chip(s, /지금 품/, '3품');
  await expect(heading(s)).toHaveText('36달 더 있어야 해요');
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
