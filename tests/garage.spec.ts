import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 자동차 정비소 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'car-intake repair-estimate extra-repair car-checkup lift-check fault-code wheel-torque repair-handback'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();

test('the words stay as said, and no damage is written down too', async ({ page }) => {
  const s = await open(page, 'car-intake');
  await state(page, '쓰기 전');
  await go(s, '손님에게 보여 주기');
  await expect(s.getByLabel('손님이 한 말')).toBeFocused();
  await s.getByLabel('손님이 한 말').fill('덜덜 떨려요');
  await go(s, '손님에게 보여 주기');
  await expect(s.getByLabel('자리')).toBeFocused();
  await expect(s.getByText('흠을 더하거나 없다고 적어 주세요')).toBeVisible();
  await s.getByLabel('자리').selectOption('앞 범퍼');
  await s.getByLabel('모양').selectOption('찌그러짐');
  await go(s, '흠 더하기');
  await go(s, '손님에게 보여 주기');
  await expect(s.locator('.gg-quote')).toContainText('덜덜 떨려요');
  await expect(s.getByText('앞 범퍼, 찌그러짐')).toBeVisible();
  await go(s, '맞아요. 맡기기');
  await expect(heading(s)).toHaveText('차를 맡았어요');
  await state(page, '흠 없음');
  await go(s, '손님에게 보여 주기');
  await expect(s.getByText('함께 봤고 없음')).toBeVisible();
});

test('an estimate starts with nothing picked and adds only what is picked', async ({ page }) => {
  const s = await open(page, 'repair-estimate');
  await expect(s.getByRole('checkbox', { checked: true })).toHaveCount(0);
  await go(s, '고른 것만 맡기기');
  await expect(s.getByText(/하나라도 골라 주세요/)).toBeVisible();
  await s.getByRole('checkbox', { name: /앞 브레이크 패드/ }).check();
  await expect(s.locator('.gg-sum')).toContainText('118,000원');
  await expect(s.getByRole('radio', { name: /쓰던 부품/ })).toBeDisabled();
  await s.getByRole('radio', { name: /다시 만든 부품/ }).check();
  await expect(s.locator('.gg-sum')).toContainText('92,000원');
  await go(s, '고른 것만 맡기기');
  await expect(heading(s)).toHaveText('1가지를 맡겼어요');
  await expect(s.getByText('이번에 하지 않는 것: 엔진오일, 와이퍼')).toBeVisible();
  await state(page, '날이 지남');
  await expect(s.getByRole('checkbox')).toHaveCount(0);
  await expect(s.getByRole('button', { name: '견적 다시 받기' })).toBeVisible();
});

test('no answer means the extra work is not done', async ({ page }) => {
  const s = await open(page, 'extra-repair');
  await expect(s.getByText('243,000원')).toBeVisible();
  await go(s, '이대로 답하기');
  await expect(s.getByText('하나를 골라 주세요')).toBeVisible();
  await s.getByRole('radio', { name: /맡긴 것만/ }).check();
  await go(s, '이대로 답하기');
  await expect(heading(s)).toHaveText('맡긴 것만 고쳐요');
  await expect(s.getByText('178,000원, 바뀌지 않았어요')).toBeVisible();
  await state(page, '답이 없음');
  await expect(heading(s)).toHaveText('답이 없어서 하지 않았어요');
});

test('every spot is looked at, and an unseen one is never called fine', async ({ page }) => {
  const s = await open(page, 'car-checkup');
  await expect(s.getByRole('button', { name: /모두 괜찮/ })).toHaveCount(0);
  await go(s, '손님에게 보내기');
  await expect(s.getByText('본 대로 골라 주세요')).toBeVisible();
  const pick = (spot: string, v: string) => s.getByRole('group', { name: new RegExp(spot) }).getByRole('button', { name: v, exact: true }).click();
  await pick('브레이크 패드', '지금');
  await pick('배터리', '괜찮아요');
  await pick('차 아래', '못 봤어요');
  await go(s, '손님에게 보내기');
  await expect(s.getByLabel(/브레이크 패드, 잰 값/)).toBeFocused();
  await s.getByLabel(/브레이크 패드, 잰 값/).fill('2');
  await go(s, '손님에게 보내기');
  await expect(s.getByText('왜 못 봤는지 써 주세요')).toBeVisible();
  await s.getByLabel(/못 본 까닭/).fill('젖어 있었어요');
  await go(s, '손님에게 보내기');
  await expect(heading(s)).toHaveText('지금 손볼 것 1가지');
  await expect(s.locator('.ph-pairs > li').first()).toContainText('앞 브레이크 패드');
  await expect(s.locator('.ph-pairs > li', { hasText: '차 아래' })).toContainText('못 봤어요');
});

test('a lift is checked step by step, and a slip starts it over', async ({ page }) => {
  const s = await open(page, 'lift-check');
  await go(s, '무게를 봤어요');
  await go(s, '모두 봤어요');
  await expect(s.getByRole('checkbox').first()).toBeFocused();
  for (const c of await s.getByRole('checkbox').all()) await c.check();
  await go(s, '모두 봤어요');
  await go(s, '받침이 움직였어요');
  await expect(heading(s)).toHaveText('차를 내리고 처음부터 다시 봐요');
  await go(s, '무게를 봤어요');
  await expect(s.getByRole('checkbox', { checked: true })).toHaveCount(0);
  await state(page, '흔들기');
  await go(s, '움직이지 않았어요');
  await expect(s.getByText('잠금에 걸기 전에는 차 아래로 들어가지 않아요')).toBeVisible();
  await go(s, '잠금에 걸었어요');
  await expect(heading(s)).toHaveText('네 가지를 확인했어요');
  await expect(s.getByText(/안전/)).toHaveCount(0);
  for (const label of ['너무 무거움', '무게 모름']) {
    await state(page, label);
    await expect(s.getByRole('button', { name: '무게를 봤어요' })).toHaveCount(0);
  }
});

test('a code is a clue: look first, keep it, then clear it', async ({ page }) => {
  const s = await open(page, 'fault-code');
  await expect(s.getByRole('button', { name: /지우기/ })).toHaveCount(0);
  const pick = (n: number, v: string) => s.getByRole('group', { name: `${n}번을 본 결과` }).getByRole('button', { name: v }).click();
  await expect(s.getByRole('group')).toHaveCount(1);
  await pick(1, '괜찮아요');
  await pick(2, '이상해요');
  await expect(s.getByRole('group')).toHaveCount(2);
  await go(s, '코드와 까닭 남기기');
  await expect(s.getByLabel('찾은 까닭')).toBeFocused();
  await s.getByLabel('찾은 까닭').fill('코일이 끊겨요');
  await go(s, '코드와 까닭 남기기');
  await go(s, '고쳤어요. 코드 지우기');
  await go(s, '달린 뒤 다시 읽기');
  await expect(heading(s)).toHaveText('같은 코드가 돌아왔어요');
  await state(page, '까닭 모름');
  await expect(s.getByText(/부품을 바꾸기 전에 다른 정비사와/)).toBeVisible();
  await state(page, '모르는 코드');
  await expect(s.getByRole('group')).toHaveCount(0);
});

test('wheel nuts go across, and a wrong value does not move on', async ({ page }) => {
  const s = await open(page, 'wheel-torque');
  const put = async (n: number, v: string) => { await s.getByLabel(`${n}번 나사, 잰 값`).fill(v); await go(s, '적고 다음 나사로'); };
  await put(1, '92');
  await expect(s.getByText(/18 모자라요/)).toBeVisible();
  await put(1, '132');
  await expect(s.getByText(/22 넘었어요/)).toBeVisible();
  for (const n of [1, 3, 5, 2, 4]) await put(n, '110');
  await expect(heading(s)).toHaveText('왼쪽 앞 바퀴를 마쳤어요');
  await go(s, '오른쪽 앞 바퀴로 가기');
  await expect(heading(s)).toHaveText('오른쪽 앞 바퀴, 1번 나사');
  await state(page, '힘을 모름');
  await expect(s.getByRole('textbox')).toHaveCount(0);
  await state(page, '모두 마침');
  await expect(s.getByText(/100km쯤 달린 뒤 다시 조여요/)).toBeVisible();
});

test('the car goes back with what was not done, the price gap and every item', async ({ page }) => {
  const s = await open(page, 'repair-handback');
  await expect(s.getByRole('heading', { name: '하지 않은 일' })).toBeVisible();
  await go(s, '차를 받았어요');
  await expect(s.getByRole('checkbox', { name: '열쇠' })).toBeFocused();
  await s.getByRole('checkbox', { name: '열쇠' }).check();
  await s.getByRole('checkbox', { name: '우산' }).check();
  await s.getByRole('checkbox', { name: /없던 흠/ }).check();
  await go(s, '차를 받았어요');
  await expect(s.getByLabel('어디에 어떤 흠인가요?')).toBeFocused();
  await s.getByLabel('어디에 어떤 흠인가요?').fill('앞문 긁힘');
  await go(s, '차를 받았어요');
  await expect(heading(s)).toHaveText('차를 돌려드렸어요');
  await expect(s.getByText('앞문 긁힘')).toBeVisible();
  await state(page, '값이 다름');
  await expect(heading(s)).toHaveText('견적보다 12,000원 많아요');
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
