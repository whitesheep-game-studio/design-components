import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 어린이집 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'handover-check daycare-note medicine-request allergy-menu nap-check head-count class-photo-check hurt-report'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();

test('a child goes only with someone on the list, or after the parent said yes', async ({ page }) => {
  const s = await open(page, 'handover-check');
  await expect(s.locator('.ai-list > li').first()).toContainText('오늘은 할머니가 와요');
  await go(s, '가온, 데리러 왔어요');
  await expect(heading(s)).toHaveText('가온을 데리러 누가 왔나요?');
  await go(s, '가온을 보냈어요');
  await expect(s.getByText('온 사람을 골라 주세요')).toBeVisible();
  await s.getByRole('radio', { name: '목록에 없는 사람이에요' }).check();
  await expect(s.getByRole('button', { name: '가온을 보냈어요' })).toHaveCount(0);
  await s.getByLabel('온 사람의 이름').fill('한지호');
  await go(s, '보호자에게 물어보기');
  await expect(heading(s)).toHaveText('보호자의 답을 기다려요');
  await expect(s.getByRole('button', { name: '가온을 보냈어요' })).toHaveCount(0);
  await go(s, '괜찮다고 답함');
  await go(s, '가온을 보냈어요');
  await expect(heading(s)).toHaveText('집에 갈 아이 2명');
  await expect(s.getByRole('button', { name: '되돌리기' })).toBeFocused();
  await go(s, '되돌리기');
  await expect(heading(s)).toHaveText('집에 갈 아이 3명');
  await state(page, '보호자가 안 된다고 함');
  await expect(heading(s)).toHaveText('보내지 말아 주세요');
  await expect(s.getByRole('button', { name: /보냈어요/ })).toHaveCount(0);
});

test('a note warns about another child and is seen before it is sent', async ({ page }) => {
  const s = await open(page, 'daycare-note');
  await expect(s.getByText('어젯밤에 기침을 조금 했어요')).toBeVisible();
  await state(page, '다른 아이 이름');
  await expect(s.getByText(/다른 아이 이름이 있어요: 서준/)).toBeVisible();
  await s.getByLabel('오늘 있었던 일').fill('');
  await go(s, '집에서 볼 모습 보기');
  await expect(s.getByLabel('오늘 있었던 일')).toBeFocused();
  await s.getByLabel('오늘 있었던 일').fill('잎을 주웠어요.');
  await go(s, '집에서 볼 모습 보기');
  await expect(s.getByRole('article')).toContainText('잎을 주웠어요.');
  await go(s, '집에 보내기');
  await expect(heading(s)).toHaveText('집에 보냈어요');
  await state(page, '실패');
  await go(s, '집에서 볼 모습 보기');
  await expect(s.getByText('쓴 글은 그대로 있어요')).toBeVisible();
});

test('medicine is asked for as written, and sent, received and given are told apart', async ({ page }) => {
  const s = await open(page, 'medicine-request');
  await go(s, '부탁 보내기');
  await expect(s.getByRole('checkbox', { name: /약봉지와 같은지/ })).toBeFocused();
  await s.getByRole('checkbox', { name: /약봉지와 같은지/ }).check();
  await go(s, '부탁 보내기');
  await expect(heading(s)).toHaveText('부탁을 보냈어요');
  await expect(s.locator('.dc-walk > li[data-on]')).toHaveCount(1);
  await go(s, '부탁 거두고 고치기');
  await expect(s.getByRole('checkbox', { name: /약봉지와 같은지/ })).not.toBeChecked();
  await state(page, '먹였음');
  await expect(s.locator('.dc-walk')).toContainText('낮 12시 34분, 가람 선생님');
  await expect(s.getByRole('button', { name: '부탁 거두고 고치기' })).toHaveCount(0);
  await state(page, '못 먹였음');
  await expect(heading(s)).toHaveText('약을 먹지 못했어요');
});

test('a menu names the ingredient, and an unknown dish is not called free of it', async ({ page }) => {
  const s = await open(page, 'allergy-menu');
  await expect(s.locator('.ai-list > li').first()).toContainText('달걀 있음, 대신 줄 것 없음');
  await go(s, '우유 푸딩, 어린이집에 물어보기');
  await expect(s.locator('.ai-list > li').first()).toContainText('물어봤어요');
  await expect(heading(s)).toBeFocused();
  await go(s, '29일 화');
  await expect(heading(s)).toHaveText('재료를 모르는 음식이 있어요');
  await go(s, '30일 수');
  await expect(heading(s)).toHaveText('적힌 재료에는 달걀이 없어요');
  await expect(s.getByText(/먹어도 (돼|괜찮)/)).toHaveCount(0);
});

test('each sleeping child is looked at one by one, and a worry comes before writing', async ({ page }) => {
  const s = await open(page, 'nap-check');
  await expect(heading(s)).toHaveText('지금 살필 아이 2명');
  await go(s, '다온, 바로 누워 자요');
  await expect(heading(s)).toHaveText('지금 살필 아이 1명');
  await go(s, '봄이, 엎드려 있어서 바로 눕혔어요');
  await expect(heading(s)).toHaveText('다음은 오후 1시 45분에 살펴요');
  await expect(s.getByRole('button', { name: /모두/ })).toHaveCount(0);
  await go(s, '숨이나 얼굴빛이 걱정돼요');
  await expect(s.getByRole('link', { name: '119에 전화하기' })).toBeFocused();
  await state(page, '늦음');
  await expect(s.getByText('살필 때가 9분 지났어요')).toBeVisible();
});

test('children are counted by name and from the start at every stop', async ({ page }) => {
  const s = await open(page, 'head-count');
  await expect(s.getByText('아직 못 본 아이: 서준, 이든, 하늘')).toBeVisible();
  for (const k of ['서준', '이든']) await go(s, k);
  await expect(s.getByRole('button', { name: /셈 마치기/ })).toHaveCount(0);
  await go(s, '하늘이 안 보여요');
  await expect(s.getByRole('heading', { name: '하늘, 지금 할 일' })).toBeFocused();
  await go(s, '하늘');
  await go(s, '모두 봤어요. 셈 마치기');
  await expect(heading(s)).toHaveText('8명 가운데 0명 봤어요');
});

test('photos wait until every child was checked', async ({ page }) => {
  const s = await open(page, 'class-photo-check');
  await expect(s.getByRole('button', { name: /장 보내기/ })).toHaveCount(0);
  await go(s, '숲에서 손잡고 걷는 모습, 나무 가리기');
  await expect(s.getByText('나무를 가렸어요')).toBeVisible();
  await go(s, '빈 그릇이 놓인 식탁, 사진 빼기');
  await go(s, '사진 2장 보내기');
  await expect(heading(s)).toHaveText('사진 2장을 보냈어요');
  await state(page, '아이를 안 고름');
  await expect(s.getByText('골라 주세요', { exact: true })).toBeVisible();
  await go(s, '빈 그릇이 놓인 식탁, 사진 속 아이 고치기');
  await go(s, '아이 없음');
  await expect(s.getByText('아이가 없는 사진')).toBeVisible();
});

test('a hurt head is called about before it is written about', async ({ page }) => {
  const s = await open(page, 'hurt-report');
  await go(s, '머리');
  await expect(heading(s)).toHaveText('먼저 전화해 주세요');
  await go(s, '집에 알리기');
  await expect(s.getByRole('button', { name: '엄마에게 전화했어요' })).toBeFocused();
  await go(s, '엄마에게 전화했어요');
  await go(s, '집에 알리기');
  await expect(heading(s)).toHaveText('집에 알렸어요');
  await s.getByLabel('덧붙일 말').fill('붓기가 가라앉았어요');
  await go(s, '덧붙이기');
  await expect(s.getByText('붓기가 가라앉았어요')).toBeVisible();
  await state(page, '다른 아이 이름');
  await expect(s.getByText(/다른 아이 이름이 있어요: 서준/)).toBeVisible();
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
