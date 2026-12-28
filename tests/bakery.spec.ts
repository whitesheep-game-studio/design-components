import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 빵집 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'bake-times cake-order bread-slice bread-keep dough-watch oven-deck bake-count bread-left'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();
const chip = (s: Stage, group: RegExp, v: string) => s.getByRole('group', { name: group }).getByRole('button', { name: v, exact: true }).click();

test('a late batch keeps its first time, and a notice is not a booking', async ({ page }) => {
  const s = await open(page, 'bake-times');
  await expect(s.getByRole('button', { name: '소금빵 나오면 알리기' })).toHaveCount(0);
  await go(s, '바게트 나오면 알리기');
  await expect(s.getByRole('button', { name: '바게트 나오면 알리기' })).toHaveAttribute('aria-pressed', 'true');
  await expect(s.getByText(/맡아 둔 것은 아니에요/)).toBeVisible();
  await state(page, '늦어짐');
  await expect(s.locator('.wc del')).toHaveText('3시쯤');
  await expect(s.getByText(/3시 40분쯤/).first()).toBeVisible();
  await state(page, '실패');
  await go(s, '바게트 나오면 알리기');
  await expect(s.getByRole('button', { name: '바게트 나오면 알리기' })).toHaveAttribute('aria-pressed', 'false');
  await expect(s.getByRole('alert')).toBeVisible();
});

test('cake text is kept as typed and has to be confirmed again after a change', async ({ page }) => {
  const s = await open(page, 'cake-order');
  await go(s, '맡기기');
  await expect(s.getByText('크기를 골라 주세요')).toBeVisible();
  await s.getByRole('radio', { name: /5명에서 8명/ }).check();
  await s.getByLabel('케이크에 쓸 글자', { exact: true }).fill('할머니 여든번째 생신 축하드려요');
  await expect(s.getByText(/3자 넘었어요/)).toBeVisible();
  await expect(s.locator('.by-cake')).toContainText('할머니 여든번째 생신 축하드려요');
  await s.getByLabel('케이크에 쓸 글자', { exact: true }).fill('새봄아  추카해');
  await expect(s.locator('.by-cake p')).toHaveText('새봄아 추카해');
  await expect(s.getByRole('radio', { name: /12월 30일/ })).toBeDisabled();
  await s.getByRole('radio', { name: /12월 31일/ }).check();
  await expect(s.getByText(/12월 29일 저녁 7시까지는 모두 돌려드려요/)).toBeVisible();
  await go(s, '38,000원 맡기기');
  await expect(s.getByText('글자를 한 자씩 보고 눌러 주세요')).toBeVisible();
  await s.getByRole('checkbox').check();
  await s.getByLabel('케이크에 쓸 글자', { exact: true }).fill('새봄아 축하해');
  await expect(s.getByRole('checkbox')).not.toBeChecked();
  await s.getByRole('checkbox').check();
  await go(s, '짧은 초 하나 더하기');
  await go(s, '38,000원 맡기기');
  await expect(heading(s)).toHaveText('케이크를 맡았어요');
  await expect(s.getByText('짧은 초 1개')).toBeVisible();
});

test('an allergy or not knowing stops the shared slicer', async ({ page }) => {
  const s = await open(page, 'bread-slice');
  await expect(s.getByText(/같은 기계로 썰어요/)).toBeVisible();
  await go(s, '부탁하기');
  await expect(s.getByText(/답은 저장하지 않아요/)).toBeVisible();
  await s.getByRole('radio', { name: /^2cm/ }).check();
  for (const x of ['있어요', '몰라요']) {
    await chip(s, /알레르기/, x);
    await expect(heading(s)).toHaveText('기계로 썰지 않을게요');
    await expect(s.getByRole('radio', { name: /^2cm/ })).toBeDisabled();
    await expect(s.locator('.wc input:checked')).toHaveCount(0);
  }
  await go(s, '직원에게 물어보기');
  await expect(heading(s)).toHaveText('직원이 오고 있어요');
  await state(page, '아직 뜨거움');
  await expect(s.getByRole('radio', { name: /안 썰고 받기/ })).toBeEnabled();
  await expect(s.getByRole('radio', { name: /^3cm/ })).toBeDisabled();
  await chip(s, /알레르기/, '없어요');
  await s.getByRole('radio', { name: /안 썰고 받기/ }).check();
  await go(s, '그대로 받기');
  await expect(heading(s)).toHaveText('그대로 담아 드릴게요');
});

test('cream goes to the fridge, and mould means the whole bag', async ({ page }) => {
  const s = await open(page, 'bread-keep');
  await chip(s, /^빵$/, '식빵이나 바게트');
  await chip(s, /먹을 때/, '그 뒤에');
  await expect(heading(s)).toHaveText('오늘 얼려요');
  await chip(s, /^빵$/, '크림이 든 빵');
  await expect(heading(s)).toHaveText('밖에 얼마나 있었나요?');
  await chip(s, /집에 올 때까지/, '바로 왔어요');
  await expect(heading(s)).toHaveText('바로 냉장고에 넣어요');
  await chip(s, /집에 올 때까지/, '2시간이 넘었어요');
  await expect(heading(s)).toHaveText('먹지 않는 게 좋아요');
  await go(s, '곰팡이가 보여요');
  await expect(heading(s)).toHaveText('봉지째 버려요');
  await expect(s.locator('.pz-steps li').first()).toHaveText('냄새를 맡지 않아요');
});

test('the dent decides, not the clock', async ({ page }) => {
  const s = await open(page, 'dough-watch');
  await go(s, '오븐에 넣어도 되나요?');
  await expect(s.getByText(/지난 시간만으로는 알 수 없어요/)).toBeVisible();
  await chip(s, /누른 자국/, '바로 올라와요');
  await expect(s.getByRole('button', { name: '오븐에 넣었어요' })).toHaveCount(0);
  await go(s, '20분 뒤에 알려 주세요');
  await go(s, '다시 눌러 보기');
  await chip(s, /누른 자국/, '그대로 꺼져 있어요');
  await go(s, '다시 둥글리기');
  await expect(heading(s)).toHaveText('다시 둥글려 한 번 더 부풀려요');
  await go(s, '다시 눌러 보기');
  await chip(s, /누른 자국/, '천천히 조금 올라와요');
  await go(s, '오븐에 넣었어요');
  await expect(heading(s)).toHaveText('오븐에 넣었어요');
  await state(page, '방이 참');
  await expect(s.getByRole('button', { name: '40분 뒤에 알려 주세요' })).toBeVisible();
});

test('a deck stays in place and is only emptied by a person', async ({ page }) => {
  const s = await open(page, 'oven-deck');
  await state(page, '때가 지남');
  await expect(heading(s)).toHaveText('1단 소금빵 색을 봐요');
  await expect(s.locator('.by-rows li').first()).toContainText('볼 때가 3분 지났어요');
  await go(s, '1단 소금빵 2분 더 굽기');
  await expect(heading(s)).toHaveText('2분 뒤에 1단을 봐요');
  await go(s, '2단 우유 식빵 꺼냈어요');
  await expect(s.locator('.by-rows li').nth(1)).toContainText('비었어요');
  await expect(s.getByRole('button', { name: '되돌리기' })).toBeFocused();
  await go(s, '되돌리기');
  await expect(s.locator('.by-rows li').nth(1)).toContainText('우유 식빵');
  await state(page, '온도가 다름');
  await expect(s.getByText(/정한 온도 180도, 지금 150도/)).toBeVisible();
  await state(page, '실패');
  await go(s, '1단 소금빵 꺼냈어요');
  await expect(s.getByRole('alert')).toBeVisible();
  await expect(s.locator('.by-rows li').first()).toContainText('소금빵');
});

test('the number to bake is typed by a person', async ({ page }) => {
  const s = await open(page, 'bake-count');
  await expect(s.getByText('34개에서 44개 사이.')).toBeVisible();
  await expect(s.getByLabel('소금빵 구울 수')).toHaveValue('');
  await go(s, '이만큼 굽기');
  await expect(s.getByLabel('소금빵 구울 수')).toBeFocused();
  await s.getByLabel('소금빵 구울 수').fill('4');
  await s.getByLabel('우유 식빵 구울 수').fill('11');
  await go(s, '이만큼 굽기');
  await expect(s.getByText('맡아 둔 6개보다 적어요')).toBeVisible();
  await s.getByLabel('소금빵 구울 수').fill('42');
  await go(s, '이만큼 굽기');
  await expect(heading(s)).toHaveText('내일 구울 수를 정했어요');
  await go(s, '바꾸기');
  await expect(s.getByLabel('소금빵 구울 수')).toHaveValue('42');
  await state(page, '모은 날이 적음');
  await expect(s.getByText(/사이\./)).toHaveCount(0);
});

test('every loaf gets a place, and cream is never shared', async ({ page }) => {
  const s = await open(page, 'bread-left');
  await expect(s.getByRole('button', { name: /생크림빵 (나눔|내일)/ })).toHaveCount(0);
  await go(s, '끝내기');
  await expect(s.getByRole('alert')).toContainText('5개를 아직 안 정했어요');
  for (let i = 0; i < 5; i++) await go(s, '소금빵 나눔 하나 더하기');
  await expect(s.getByRole('button', { name: '소금빵 버리기 하나 더하기' })).toBeDisabled();
  await go(s, '우유 식빵 나눔 하나 더하기');
  await expect(s.getByRole('button', { name: '우유 식빵 나눔 하나 더하기' })).toBeDisabled();
  await expect(s.getByText('받는 곳이 다 찼어요').first()).toBeVisible();
  await go(s, '우유 식빵 내일 싸게 팔기 하나 더하기');
  for (let i = 0; i < 3; i++) await go(s, '생크림빵 버리기 하나 더하기');
  await expect(heading(s)).toHaveText('모두 정했어요');
  await go(s, '끝내기');
  await expect(heading(s)).toHaveText('남은 빵을 모두 나눴어요');
  await expect(s.getByText('6개, 오늘 저녁 9시까지 보내요')).toBeVisible();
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
