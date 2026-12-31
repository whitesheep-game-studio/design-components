import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 옷 수선집 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'flaw-look hem-mark let-out zip-cause needle-hunt press-test cord-check try-fit'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();
const chip = (s: Stage, group: RegExp, v: string) => s.getByRole('group', { name: group }).getByRole('button', { name: v, exact: true }).click();
const button = (s: Stage, name: string | RegExp) => s.getByRole('button', { name });

const said = (s: Stage, text: string) => expect(s.getByText(text, { exact: true }).first()).toBeVisible();

const tick = (s: Stage, name: string | RegExp) => s.getByRole('checkbox', { name }).check();

test('pockets come first, every spot is asked, and only what was seen is told', async ({ page }) => {
  const s = await open(page, 'flaw-look');
  await go(s, '무엇이 있어요');
  await expect(heading(s)).toHaveText('나온 것을 지금 돌려줘요');
  await go(s, '돌려줬어요');
  await expect(button(s, /보내기/)).toHaveCount(0);
  await go(s, '흠이 안 보여요');
  await go(s, '흠이 있어요');
  await expect(button(s, '적고 다음 보기')).toBeDisabled();
  await chip(s, /보이는 것/, '구멍');
  await go(s, '적고 다음 보기');
  for (let i = 0; i < 3; i++) await go(s, '흠이 안 보여요');
  await expect(heading(s)).toHaveText('적은 것 1가지를 읽어 줘요');
  await go(s, '함께 봤어요. 표 보내기');
  await expect(heading(s)).toHaveText('맡은 표를 보냈어요');
  await go(s, '나중에 흠을 찾았어요');
  await expect(heading(s)).toHaveText('손대기 전에 손님에게 알려요');
});

test('a receipt that was not sent keeps the list', async ({ page }) => {
  const s = await open(page, 'flaw-look');
  await state(page, '실패');
  await said(s, '표를 보내지 못했어요. 적은 것은 그대로 있어요');
  await expect(s.getByRole('list', { name: '적은 흠' }).getByRole('listitem')).toHaveCount(2);
});

test('both legs are measured again before the cloth is cut', async ({ page }) => {
  const s = await open(page, 'hem-mark');
  await expect(button(s, '두 쪽 재기')).toBeDisabled();
  await tick(s, /신을 신발/);
  await tick(s, /줄어드는 천/);
  await go(s, '두 쪽 재기');
  await expect(heading(s)).toHaveText('왼쪽 6cm, 오른쪽 5.5cm 줄여요');
  for (let i = 0; i < 2; i++) await s.getByRole('button', { name: /왼쪽.*늘리기/ }).click();
  await expect(heading(s)).toHaveText('두 쪽이 많이 달라요');
  await go(s, '다시 쟀고 이대로 맞아요');
  await tick(s, /왼쪽을 다시/);
  await expect(button(s, '잘랐어요')).toBeDisabled();
  await tick(s, /오른쪽을 다시/);
  await go(s, '잘랐어요');
  await said(s, '자른 천은 옷과 함께 돌려줘요');
});

test('a small change is folded, not cut', async ({ page }) => {
  const s = await open(page, 'hem-mark');
  await state(page, '조금만 줄임');
  await expect(button(s, '이 길이로 다시 재기')).toHaveCount(0);
  await go(s, '자르지 않고 접기');
  await expect(heading(s)).toHaveText('자르지 않고 접었어요');
});

test('the spare cloth is never counted, and marks are shown before a promise', async ({ page }) => {
  const s = await open(page, 'let-out');
  await said(s, '자국을 보기 전에는 된다고 말하지 않아요');
  await s.getByRole('button', { name: /안쪽 천.*줄이기/ }).click();
  await expect(heading(s)).toHaveText('1cm가 모자라요');
  await go(s, '2cm만 늘리기로 했어요');
  await go(s, '모르겠어요');
  await expect(heading(s)).toHaveText('손님에게 보여 주고 물어요');
  await go(s, '그래도 해 달래요');
  await expect(heading(s)).toHaveText('2cm 늘려요');
  await said(s, '자국이 남을 수 있다고 알고 하기로 했어요');
});

test('a zip is tried small first and counted, and asked before it is replaced', async ({ page }) => {
  const s = await open(page, 'zip-cause');
  await go(s, '지나간 뒤에 벌어져요');
  await go(s, '손잡이를 바꿨어요');
  for (let i = 0; i < 4; i++) await go(s, '한 번 여닫았어요');
  await said(s, '5번 가운데 4번');
  await go(s, '또 말썽이에요');
  await expect(heading(s)).toHaveText('지퍼를 통째로 바꿔야 해요');
  await go(s, '안 바꾼대요');
  await expect(heading(s)).toHaveText('바꾸지 않고 돌려줘요');
  await go(s, '다른 지퍼 보기');
  await go(s, '안 움직여요');
  await go(s, '빼고 닦았어요');
  for (let i = 0; i < 5; i++) await go(s, '한 번 여닫았어요');
  await expect(heading(s)).toHaveText('5번 모두 벌어지지 않았어요');
});

test('a garment with a missing piece of needle is not handed over', async ({ page }) => {
  const s = await open(page, 'needle-hunt');
  await go(s, '전원을 껐어요');
  await tick(s, /위쪽/);
  await tick(s, /가운데/);
  await expect(heading(s)).toHaveText('조각 1개가 없어요');
  await go(s, '여기에는 없어요. 다음 곳 보기');
  await go(s, '여기에는 없어요. 다음 곳 보기');
  await said(s, '손으로 쓸지 않아요');
  await go(s, '다 봤는데 없어요');
  await expect(heading(s)).toHaveText('이 옷은 내주지 않아요');
  await go(s, '다시 찾기');
  await tick(s, /뾰족한 끝/);
  await go(s, '맞춰 봤어요');
  await go(s, '빈 곳이 없어요. 적기');
  await expect(heading(s)).toHaveText('새 바늘을 끼워도 돼요');
});

test('a pricked hand stops the search, and nothing is dug out', async ({ page }) => {
  const s = await open(page, 'needle-hunt');
  await go(s, '손을 찔렸어요');
  await expect(heading(s)).toHaveText('찾기를 멈추고 씻어요');
  await go(s, '박힌 것 같아요');
  await expect(heading(s)).toHaveText('파내지 말고 병원에 가요');
});

test('an unknown label starts at the lowest heat, and a mark lowers it', async ({ page }) => {
  const s = await open(page, 'press-test');
  await go(s, '없거나 모르겠어요');
  await said(s, '모를 때는 가장 낮은 110도에서 시작해요');
  await go(s, '번들거려요');
  await expect(heading(s)).toHaveText('다리지 않아요');
  await go(s, '다음 옷 보기');
  await go(s, '점 2개, 150도까지');
  await go(s, '모르겠어요');
  await said(s, '110도로 낮췄어요. 다른 안쪽에 다시 눌러요');
  await go(s, '달라지지 않았어요');
  await expect(heading(s)).toHaveText('110도까지만 다려요');
  await go(s, '자리를 비워요');
  await go(s, '돌아왔어요. 다시 시험하기');
  await expect(heading(s)).toHaveText('안 보이는 곳에 한 번 눌러요');
});

test('a neck cord on a small child is taken out whatever its length', async ({ page }) => {
  const s = await open(page, 'cord-check');
  await go(s, '모르겠어요');
  await go(s, '끈이 있어요');
  await expect(heading(s)).toHaveText('허리에 끈이 있나요?');
  await go(s, '끈이 있어요');
  await tick(s, /가운데를 박아/);
  await go(s, '다음 곳 보기');
  await go(s, '끈이 없어요');
  await expect(s.getByRole('checkbox')).toHaveCount(3);
  await tick(s, '목 끈을 빼요');
  await expect(button(s, '모두 고쳤어요')).toBeDisabled();
  await tick(s, /20cm로 줄여요/);
  await tick(s, /매듭과 장식/);
  await go(s, '모두 고쳤어요');
  await go(s, '목에 끈을 달아 달래요');
  await expect(heading(s)).toHaveText('목에는 끈을 달지 않아요');
});

test('nobody wears it while a pin is left, and a tight spot goes back', async ({ page }) => {
  const s = await open(page, 'try-fit');
  await state(page, '핀이 남음');
  await expect(button(s, '입혀 보기')).toBeDisabled();
  await expect(button(s, '안 입어 보겠대요')).toBeDisabled();
  await s.getByRole('button', { name: /뺀 핀.*늘리기/ }).click();
  await go(s, '입혀 보기');
  await go(s, '편하대요');
  await go(s, '불편하대요');
  await chip(s, /옷의 자리/, '허리');
  await go(s, '다시 고치기로 했어요');
  await go(s, '고쳤어요. 핀부터 세기');
  await expect(heading(s)).toHaveText('핀 8개가 남았어요');
});

test('a customer may take it without trying it on, and that is written down', async ({ page }) => {
  const s = await open(page, 'try-fit');
  await state(page, '핀을 다 뺌');
  await go(s, '안 입어 보겠대요');
  await go(s, '내주고 적기');
  await expect(heading(s)).toHaveText('옷을 내줬어요');
  await said(s, '입어 보지 않았다고 적었어요');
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
