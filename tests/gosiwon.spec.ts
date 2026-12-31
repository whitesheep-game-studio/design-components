import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 고시원 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'room-match entry-notice door-knock exit-path alarm-response late-rent fridge-share bedbug-round'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();
const chip = (s: Stage, group: RegExp, v: string) => s.getByRole('group', { name: group }).getByRole('button', { name: v, exact: true }).click();
const button = (s: Stage, name: string | RegExp) => s.getByRole('button', { name });

test('a room is offered only when all needs fit, and a hall window is not an outside window', async ({ page }) => {
  const s = await open(page, 'room-match');
  await chip(s, /꼭 필요한 것/, '방 안 씻는 곳');
  await expect(heading(s)).toHaveText('맞는 방이 2개예요');
  await expect(s.locator('.gs-sum')).toContainText('410,000원');
  await expect(s.getByText('복도로 난 창').first()).toBeVisible();
  await chip(s, /꼭 필요한 것/, '바깥 창');
  await expect(heading(s)).toHaveText('맞는 방이 1개예요');
  await expect(s.locator('.gs-sum')).toContainText('301호');
  await chip(s, /꼭 필요한 것/, '조용한 쪽');
  await expect(heading(s)).toHaveText('모두 맞는 방이 없어요');
  await expect(s.getByRole('button', { name: /^304/ })).toBeDisabled();
});

test('no answer is not a yes, and a time within 24 hours is not offered', async ({ page }) => {
  const s = await open(page, 'entry-notice');
  await chip(s, /들어갈 까닭/, '수도 고치기');
  const when = s.getByRole('group', { name: '갈 때' });
  await expect(when.getByRole('button')).toHaveCount(2);
  await expect(button(s, '물어보기')).toHaveCount(0);
  await when.getByRole('button', { name: '내일 오후 3시' }).click();
  await expect(s.locator('.sc-note')).toContainText('수도 고치기를 하러 가도 될까요?');
  await go(s, '물어보기');
  await go(s, '답이 없어요');
  await expect(heading(s)).toHaveText('아직 들어가지 않아요');
  await expect(button(s, '다녀왔어요')).toHaveCount(0);
  await go(s, '다시 물어보기');
  await go(s, '괜찮대요');
  await go(s, '다녀왔어요');
  await expect(heading(s)).toHaveText('다녀왔어요');
});

test('an urgent entry skips the wait but still knocks and leaves a note', async ({ page }) => {
  const s = await open(page, 'entry-notice');
  await chip(s, /들어갈 까닭/, '물이 넘침');
  await expect(heading(s)).toHaveText('두드리고 둘이 들어가요');
  await expect(s.getByRole('link')).toHaveCount(0);
  await go(s, '들어갔다 나왔어요');
  await expect(s.locator('.sc-note')).toContainText('물이 넘침 때문에');
});

test('silence at the door ends at 112 the same day', async ({ page }) => {
  const s = await open(page, 'door-knock');
  await chip(s, /걱정되는 까닭/, '요즘 안 보여요');
  for (const h of ['두드리고 이름을 불러요', '전화를 걸어 봐요', '적어 둔 연락처에 물어요']) {
    await expect(heading(s)).toHaveText(h);
    await go(s, '답이 없어요');
  }
  await expect(heading(s)).toHaveText('오늘 112에 알려요');
  await expect(s.getByRole('link', { name: '112에 전화' })).toBeVisible();
});

test('a sound of falling goes straight to 119', async ({ page }) => {
  const s = await open(page, 'door-knock');
  await chip(s, /걱정되는 까닭/, '신음이나 쓰러지는 소리');
  await expect(heading(s)).toHaveText('지금 119에 전화해요');
  await expect(s.getByRole('link', { name: '119에 전화' })).toBeVisible();
});

test('the way is open only when nothing blocks it and every door was tried', async ({ page }) => {
  const s = await open(page, 'exit-path');
  await expect(heading(s)).toHaveText('문 앞 택배 상자를 지금 옮겨요');
  await expect(button(s, /부탁했어요/)).toHaveCount(0);
  await go(s, '옮겼어요');
  await go(s, '303호에 부탁했어요');
  await expect(heading(s)).toHaveText('휠체어 둘 자리를 함께 찾아요');
  await go(s, '자리를 찾았어요');
  await go(s, '끝까지 열려요');
  await go(s, '잠겨 있어요');
  await expect(heading(s)).toHaveText('뒤 비상구 자물쇠를 지금 풀어요');
  await go(s, '풀었어요');
  await go(s, '끝까지 열려요');
  await expect(heading(s)).toHaveText('빨래 건조대가 아직 있어요');
  await expect(button(s, '다 봤다고 적기')).toHaveCount(0);
  await go(s, '치웠대요');
  await expect(heading(s)).toHaveText('길이 열려 있어요');
  await go(s, '다 봤다고 적기');
  await expect(heading(s)).toHaveText('적었어요');
});

test('the sound can be stopped only after someone looked, and the alarm is set again', async ({ page }) => {
  const s = await open(page, 'alarm-response');
  await expect(heading(s)).toHaveText('모두 나가라고 말해요');
  await expect(button(s, /소리를 멈췄/)).toHaveCount(0);
  await go(s, '말했어요');
  await expect(button(s, /소리를 멈췄/)).toHaveCount(0);
  await go(s, '불이 없어요');
  await go(s, '소리를 멈췄어요');
  await expect(heading(s)).toHaveText('아직 끝나지 않았어요');
  await go(s, '경보를 되돌렸어요');
  await chip(s, /울린 까닭/, '요리 연기');
  await go(s, '적기');
  await expect(heading(s)).toHaveText('적었어요');
});

test('missing rooms are told to the fire crew, not searched again', async ({ page }) => {
  const s = await open(page, 'alarm-response');
  await go(s, '연기나 불이 보여요');
  await expect(s.getByRole('link', { name: '119에 전화' })).toBeVisible();
  await go(s, '전화했어요. 나온 사람 세기');
  for (const r of ['301호', '302호', '303호', '304호', '306호']) await go(s, r);
  await expect(heading(s)).toHaveText('못 본 방이 1곳이에요');
  await go(s, '307호');
  await expect(heading(s)).toHaveText('모두 나왔어요');
});

test('the parts add up to what is left, and part payments count', async ({ page }) => {
  const s = await open(page, 'late-rent');
  const plan = s.getByRole('list', { name: '낼 날과 돈' }).getByRole('listitem');
  await expect(plan).toHaveCount(3);
  await expect(plan.nth(0)).toContainText('103,000원');
  await expect(plan.nth(2)).toContainText('104,000원');
  await go(s, '이렇게 물어보기');
  await go(s, '그렇게 하겠대요');
  await go(s, '냈어요');
  await expect(s.getByRole('img', { name: /213,000원 냄, 207,000원 남음/ })).toBeVisible();
  await go(s, '못 냈어요');
  await go(s, '다시 나누기');
  await expect(plan).toHaveCount(4);
  await expect(s.getByText(/문을 잠그거나/)).toBeVisible();
});

test('nothing is sent at night', async ({ page }) => {
  const s = await open(page, 'late-rent');
  await state(page, '밤');
  await expect(button(s, '이렇게 물어보기')).toHaveCount(0);
});

test('food without a label gets a note first, medicine is never thrown', async ({ page }) => {
  const s = await open(page, 'fridge-share');
  await expect(heading(s)).toHaveText('지금 버려요');
  await go(s, '버렸어요');
  await expect(heading(s)).toHaveText('버리지 않고 임자를 찾아요');
  await expect(button(s, '버렸어요')).toHaveCount(0);
  await go(s, '임자를 찾았어요');
  await go(s, /^반찬 통/);
  await expect(button(s, '버렸어요')).toHaveCount(0);
  await go(s, '쪽지를 붙였어요');
  await expect(heading(s)).toHaveText('3일 더 기다려요');
  await go(s, /^국 냄비/);
  await expect(heading(s)).toHaveText('오늘 버려도 돼요');
});

test('a second room with bed bugs brings its own neighbours in', async ({ page }) => {
  const s = await open(page, 'bedbug-round');
  await go(s, '그대로 두라고 말했어요');
  await expect(heading(s)).toHaveText('202호를 살펴요');
  await expect(button(s, '다 봤고 없어요')).toBeDisabled();
  await go(s, '있어요');
  await expect(s.getByText('붙은 방이 6곳 남았어요')).toBeVisible();
});

test('it is over only after two looks with nothing', async ({ page }) => {
  const s = await open(page, 'bedbug-round');
  await state(page, '첫 번 다시 보기');
  await expect(heading(s)).toHaveText('1월 7일에 다시 봐요');
  await go(s, '다시 봤고 없어요');
  await expect(heading(s)).toHaveText('1월 14일에 다시 봐요');
  await go(s, '다시 봤고 없어요');
  await expect(heading(s)).toHaveText('두 번 다 없었어요');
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
