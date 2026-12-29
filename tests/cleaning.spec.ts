import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 청소 업체 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'mix-check dilute-pour cloth-sort surface-test floor-order entry-code broken-item window-reach'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();
const chip = (s: Stage, group: RegExp, v: string) => s.getByRole('group', { name: group }).getByRole('button', { name: v, exact: true }).click();

const button = (s: Stage, name: string | RegExp) => s.getByRole('button', { name });

test('only a listed pair may follow, and an unknown bottle is never called fine', async ({ page }) => {
  const s = await open(page, 'mix-check');
  await chip(s, /방금/, '락스');
  await chip(s, /이어서/, '변기 세제');
  await expect(heading(s)).toHaveText('함께 쓰지 않아요');
  await expect(button(s, /헹구고 써요/)).toHaveCount(0);
  await chip(s, /이어서/, '이름 없는 통');
  await expect(heading(s)).toHaveText('괜찮은지 몰라요');
  await expect(button(s, /헹구고 써요/)).toHaveCount(0);
  await chip(s, /방금/, '구연산');
  await chip(s, /이어서/, '과탄산소다');
  await expect(heading(s)).toHaveText('괜찮은지 몰라요');
  await chip(s, /이어서/, '주방 세제');
  await go(s, '헹구고 써요');
  await expect(heading(s)).toHaveText('적어 뒀어요');
});

test('a smell sends everyone out in one tap', async ({ page }) => {
  const s = await open(page, 'mix-check');
  await go(s, '냄새가 나요');
  await expect(heading(s)).toHaveText('모두 밖으로 나가요');
  await expect(s.getByText('물이나 다른 세제를 부어 없애려고 하지 않아요')).toBeVisible();
  await expect(s.getByRole('link', { name: /119/ })).toHaveAttribute('href', 'tel:119');
  await go(s, '모두 나왔어요');
  await expect(heading(s)).toHaveText('밖에서 기다려요');
});

test('water and soap come in mL, water first, and no ratio means no sum', async ({ page }) => {
  const s = await open(page, 'dilute-pour');
  await chip(s, /만들 양/, '5L');
  await expect(heading(s)).toHaveText('물 4,900mL, 세제 100mL');
  await expect(s.getByRole('listitem').first()).toHaveText('물 4,900mL를 먼저 부어요');
  await chip(s, /닦을 곳/, '창틀');
  await expect(heading(s)).toHaveText('비율을 몰라요');
  await expect(button(s, '다 탔어요')).toHaveCount(0);
  await chip(s, /닦을 곳/, '손잡이');
  await expect(heading(s)).toHaveText('물 4,950mL, 세제 50mL');
  await go(s, '다 탔어요');
  await expect(s.getByText('하고 나서 눌러 주세요')).toHaveCount(3);
  for (const b of await s.getByRole('checkbox').all()) await b.check();
  await go(s, '다 탔어요');
  await expect(heading(s)).toHaveText('이름표를 붙여 주세요');
  await expect(s.getByRole('definition').filter({ hasText: '오늘 18시' })).toBeVisible();
});

test('the toilet cloth does not start in the kitchen, and a used one is counted out', async ({ page }) => {
  const s = await open(page, 'cloth-sort');
  await button(s, /빨강 빗금/).click();
  await expect(heading(s)).toHaveText('이 걸레는 변기에 써요');
  await expect(button(s, '닦기 시작')).toHaveCount(0);
  await button(s, /초록 바둑/).click();
  await go(s, '닦기 시작');
  await go(s, '다 닦았어요');
  await go(s, '빨 통에 넣었어요');
  await expect(s.getByText('깨끗한 초록 걸레 4장이 남았어요')).toBeVisible();
  await go(s, '다음 닦을 곳');
  await expect(button(s, /초록 바둑/)).toContainText('4장');
  await state(page, '남은 것 없음');
  await button(s, /초록 바둑/).click();
  await expect(button(s, '닦기 시작')).toHaveCount(0);
});

test('a hidden spot comes first, and a person says what it looks like', async ({ page }) => {
  await page.clock.install();
  const s = await open(page, 'surface-test');
  await chip(s, /재질/, '대리석');
  await chip(s, /세제/, '식초 든 세제');
  await expect(heading(s)).toHaveText('이 세제는 쓰지 않아요');
  await expect(button(s, '발라 봤어요')).toHaveCount(0);
  await go(s, '중성 세제로 바꾸기');
  await go(s, '발라 봤어요');
  await expect(heading(s)).toHaveText('60초 기다려요');
  await expect(button(s, '넓혀 닦기')).toHaveCount(0);
  for (let i = 0; i < 60; i += 1) await page.clock.runFor(1000);
  await expect(heading(s)).toHaveText('마른 뒤에 봐 주세요');
  await expect(button(s, '넓혀 닦기')).toHaveCount(0);
  await chip(s, /마른 뒤/, '잘 모르겠어요');
  await expect(button(s, '넓혀 닦기')).toHaveCount(0);
  await chip(s, /마른 뒤/, '변했어요');
  await expect(button(s, '집주인께 알리기')).toBeVisible();
  await chip(s, /마른 뒤/, '그대로예요');
  await go(s, '넓혀 닦기');
  await expect(heading(s)).toHaveText('넓혀 닦아도 돼요');
});

test('rooms go from the far end, and only a person says they are dry', async ({ page }) => {
  const s = await open(page, 'floor-order');
  await chip(s, /닦을 방/, '거실');
  await expect(heading(s)).toHaveText('안방부터 닦아요');
  await chip(s, /닦을 방/, '안방');
  for (const r of ['안방', '작은방', '부엌', '거실', '현관']) await go(s, `${r} 닦았어요`);
  await expect(heading(s)).toHaveText('마르기를 기다려요');
  await go(s, '누가 지나가야 해요');
  await expect(s.getByText('젖은 곳: 안방, 작은방, 부엌, 거실, 현관', { exact: true })).toBeVisible();
  await go(s, '돌아가기');
  await expect(button(s, '표지를 치웠어요')).toHaveCount(0);
  for (const r of ['안방', '작은방', '부엌', '거실', '현관']) await go(s, `${r} 다 말랐어요`);
  await go(s, '표지를 치웠어요');
  await expect(heading(s)).toHaveText('표지도 치웠어요');
});

test('the door code hides itself and is erased at the end', async ({ page }) => {
  await page.clock.install();
  const s = await open(page, 'entry-code');
  await expect(s.locator('output')).not.toContainText('4');
  await go(s, '번호 보기');
  await expect(s.locator('output')).toHaveText('4821*');
  await page.clock.runFor(10_000);
  await expect(s.locator('output')).not.toContainText('4');
  await go(s, '안 열려요');
  await expect(heading(s)).toHaveText('집주인께 전화해요');
  await go(s, '다시 보기');
  await go(s, '들어갔어요');
  await expect(s.locator('output')).toHaveCount(0);
  await go(s, '나갈게요');
  await go(s, '나왔어요. 번호 지우기');
  await expect(s.getByText('하고 나서 눌러 주세요')).toHaveCount(3);
  for (const b of await s.getByRole('checkbox').all()) await b.check();
  await go(s, '나왔어요. 번호 지우기');
  await page.clock.runFor(1000);
  await expect(heading(s)).toHaveText('번호를 지웠어요');
  await state(page, '아직 이름');
  await expect(button(s, '번호 보기')).toHaveCount(0);
});

test('people come before the vase, and the note blames nobody', async ({ page }) => {
  const s = await open(page, 'broken-item');
  await chip(s, /다친 사람/, '있어요');
  await expect(s.getByRole('link', { name: /119/ })).toHaveAttribute('href', 'tel:119');
  await chip(s, /다친 사람/, '없어요');
  await chip(s, /본 대로/, '원래 그랬는지 몰라요');
  await expect(s.locator('blockquote')).toContainText('원래 그랬는지는 모르겠어요');
  await chip(s, /본 대로/, '깨졌어요');
  await expect(s.locator('blockquote')).not.toContainText(/잘못|죄송|원을/);
  await go(s, '집주인과 업체에 알리기');
  await expect(s.getByText('하고 나서 눌러 주세요')).toHaveCount(2);
  for (const b of await s.getByRole('checkbox').all()) await b.check();
  await go(s, '집주인과 업체에 알리기');
  await expect(heading(s)).toHaveText('알렸어요');
});

test('a window past the limit or outside has no way up', async ({ page }) => {
  const s = await open(page, 'window-reach');
  await expect(heading(s)).toHaveText('바닥에 서서 닦아요');
  await chip(s, /닦을 쪽/, '바깥쪽');
  await expect(heading(s)).toHaveText('바깥쪽은 닦지 않아요');
  await expect(button(s, '다 닦았어요')).toHaveCount(0);
  await chip(s, /닦을 쪽/, '안쪽');
  await chip(s, /^창/, '계단 창');
  await expect(heading(s)).toHaveText('이 창은 닦지 않아요');
  await expect(button(s, '올라가기')).toHaveCount(0);
  await chip(s, /^창/, '부엌 위 창');
  await go(s, '올라가기');
  await expect(s.getByText('하고 나서 눌러 주세요')).toHaveCount(4);
  for (const b of await s.getByRole('checkbox').all()) await b.check();
  await go(s, '올라가기');
  await go(s, '내려왔어요');
  await expect(heading(s)).toHaveText('다 닦았어요');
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
