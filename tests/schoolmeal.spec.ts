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
const IDS = 'cook-fit crate-check leaf-soak core-heat hood-first keep-sample swap-plate serve-clock'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();
const chip = (s: Stage, group: RegExp, v: string) => s.getByRole('group', { name: group }).getByRole('button', { name: v, exact: true }).click();
const button = (s: Stage, name: string | RegExp) => s.getByRole('button', { name });

const said = (s: Stage, text: string) => expect(s.getByText(text, { exact: true }).first()).toBeVisible();

const tick = (s: Stage, name: string | RegExp) => s.getByRole('checkbox', { name }).check();

const more = async (s: Stage, name: RegExp, n: number) => { for (let i = 0; i < n; i++) await s.getByRole('button', { name }).click(); };

test('a sick cook rests and the reason is not told', async ({ page }) => {
  const s = await open(page, 'cook-fit');
  await chip(s, /배가/, '몰라요');
  await expect(heading(s)).toHaveText('오늘은 조리하지 않아요');
  await expect(button(s, '조리복 입기')).toHaveCount(0);
  await go(s, '쉬고 대신 올 사람 찾기');
  await said(s, '대신 올 사람을 찾고 있어요. 까닭은 알리지 않았어요');
});

test('a cut hand is covered or gets other work', async ({ page }) => {
  const s = await open(page, 'cook-fit');
  for (const x of [/배가/, /열이/, /집에/]) await chip(s, x, '없어요');
  await expect(button(s, '조리복 입기')).toBeDisabled();
  await chip(s, /손에/, '있어요');
  await expect(button(s, '조리복 입기')).toBeDisabled();
  await chip(s, /상처 덮기/, '덮고 장갑을 꼈어요');
  await expect(button(s, '조리복 입기')).toBeEnabled();
  await chip(s, /상처 덮기/, '덮지 못해요');
  await go(s, '다른 일 맡기');
  await expect(heading(s)).toHaveText('음식을 만지지 않는 일을 해요');
});

test('a warm crate goes back and the dish is changed', async ({ page }) => {
  const s = await open(page, 'crate-check');
  await go(s, '받기');
  await expect(heading(s)).toHaveText('고기, 돌려보내요');
  await expect(button(s, '받기')).toHaveCount(0);
  await expect(s.locator('.bks-limit')).toHaveAttribute('d', 'M152.5 134V176');
  await go(s, '돌려보내기');
  await expect(button(s, '받기')).toBeDisabled();
  await chip(s, /젖은/, '없어요');
  await chip(s, /붙어/, '없어요');
  await go(s, '받기');
  await expect(heading(s)).toHaveText('불고기 대신 무엇을 내나요?');
  await go(s, '두부조림');
  await said(s, '돌려보낸 것: 고기. 바꿀 음식: 두부조림');
});

test('thawed once is sent back', async ({ page }) => {
  const s = await open(page, 'crate-check');
  await state(page, '언 것 보기');
  await chip(s, /젖은/, '몰라요');
  await said(s, '녹았다 다시 언 것으로 봐요');
});

test('leaves soak only in range and a floating one starts the clock again', async ({ page }) => {
  const s = await open(page, 'leaf-soak');
  await go(s, '익히지 않아요');
  await go(s, '다 씻었어요');
  await expect(button(s, '담그기 시작하기')).toBeDisabled();
  await more(s, /진하기.* 늘리기/, 2);
  await go(s, '담그기 시작하기');
  await go(s, '1분 지났어요');
  await expect(heading(s)).toHaveText('4분 더 담가요');
  await go(s, '잎이 떠올랐어요');
  await expect(button(s, '1분 지났어요')).toHaveCount(0);
  await go(s, '눌러 담갔어요');
  await expect(heading(s)).toHaveText('5분 더 담가요');
  await more(s, /1분 지났어요/, 5);
  await go(s, '아직 냄새가 나요');
  await expect(heading(s)).toHaveText('한 번 더 헹궈요');
  await go(s, '냄새가 안 나요');
  await expect(heading(s)).toHaveText('다 헹궜어요');
});

test('the lowest of three decides and all are heated again', async ({ page }) => {
  const s = await open(page, 'core-heat');
  await go(s, '고기와 그 밖의 것');
  for (const n of [1, 2, 3]) await go(s, `조각 ${n} 쟀어요`);
  await expect(heading(s)).toHaveText('모두 더 익혀요');
  await said(s, '조각 2, 71℃예요. 75℃가 되어야 해요');
  await go(s, '더 익히고 다시 재기');
  for (const n of [1, 2, 3]) await go(s, `조각 ${n} 쟀어요`);
  await said(s, '가장 낮은 곳이 79℃예요');
  await go(s, '1분 지키기');
  await go(s, '1분 지났어요');
  await expect(heading(s)).toHaveText('익힌 것을 적었어요');
  await state(page, '조개가 낮음');
  await said(s, '조각 3, 83℃예요. 85℃가 되어야 해요');
});

test('no pull, no frying', async ({ page }) => {
  const s = await open(page, 'hood-first');
  await go(s, '환기를 켰어요');
  await go(s, '안 붙거나 떨어져요');
  await said(s, '마스크로 대신하지 않아요. 찌거나 구워요');
  await go(s, '고쳤어요. 다시 켜기');
  await go(s, '환기를 켰어요');
  await go(s, '종이가 붙어요');
  await expect(button(s, '다 튀겼어요')).toBeDisabled();
  await chip(s, /튀길 것/, '냉동식품');
  await expect(heading(s)).toHaveText('불을 줄여요');
  await expect(button(s, '다 튀겼어요')).toBeDisabled();
  await more(s, /기름 온도 줄이기/, 1);
  await go(s, '다 튀겼어요');
  await go(s, '10분 지났어요');
  await expect(heading(s)).toHaveText('환기까지 껐어요');
});

test('an oil fire stops everything and gets no water', async ({ page }) => {
  const s = await open(page, 'hood-first');
  await state(page, '맞는 온도');
  await go(s, '기름에 불이 붙었어요');
  await said(s, '기름 불에 물을 붓지 않아요. 모두 나가요');
  await expect(s.getByRole('link', { name: '119에 전화' })).toHaveAttribute('href', 'tel:119');
  await expect(s.getByRole('group')).toHaveCount(0);
});

test('every dish has its jar before the freezer and an ill child keeps them', async ({ page }) => {
  const s = await open(page, 'keep-sample');
  await expect(heading(s)).toHaveText('닭볶음 30g 더 담아요');
  await more(s, /무게 늘리기/, 3);
  await expect(heading(s)).toHaveText('귤 그릇이 비었어요');
  await expect(button(s, '날과 시각 적고 냉동고로')).toBeDisabled();
  await chip(s, /담을 음식/, '귤');
  await more(s, /무게 늘리기/, 15);
  await go(s, '날과 시각 적고 냉동고로');
  await expect(button(s, '넣었어요')).toBeDisabled();
  await more(s, /냉동고 온도 줄이기/, 3);
  await go(s, '넣었어요');
  await go(s, '아픈 아이가 있어요');
  await expect(heading(s)).toHaveText('때가 지나도 버리지 않아요');
});

test('a new tray, clean tongs and a name before it is handed over', async ({ page }) => {
  const s = await open(page, 'swap-plate');
  await go(s, '새 식판에 담기');
  await go(s, '크림파스타 대신 비빔국수');
  await expect(button(s, '아이에게 가져가기')).toBeDisabled();
  await go(s, '요구르트 대신 귤');
  await expect(button(s, '아이에게 가져가기')).toBeDisabled();
  await tick(s, /집게/);
  await tick(s, /덮개/);
  await go(s, '아이에게 가져가기');
  await said(s, '무엇을 못 먹는지는 소리 내어 말하지 않아요');
  await go(s, '다른 이름이에요');
  await expect(heading(s)).toHaveText('주지 않고 다시 찾아요');
  await go(s, '다시 찾았어요');
  await go(s, '한소담, 맞아요');
  await go(s, '숨이 차거나 어지러워해요');
  await expect(s.getByRole('link', { name: '119에 전화' })).toBeVisible();
  await expect(button(s, '다음 식판 담기')).toHaveCount(0);
});

test('hot food may go past the time, cool food may not', async ({ page }) => {
  const s = await open(page, 'serve-clock');
  await more(s, /만든 지 늘리기/, 9);
  await said(s, '63℃예요. 120분이 지났지만 뜨겁게 지켰어요');
  await more(s, /음식 온도 줄이기/, 7);
  await expect(heading(s)).toHaveText('이 통은 내지 않아요');
  await expect(button(s, '배식 끝내기')).toHaveCount(0);
  await go(s, '새로 만든 통으로 바꾸기');
  await said(s, '헌 통에 새 음식을 붓지 않아요');
  await go(s, '통째로 바꿨어요');
  await go(s, '배식 끝내기');
  await said(s, '배식대에 나갔던 음식은 다시 쓰지 않아요');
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
