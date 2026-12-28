import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 치과 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'tooth-chart tooth-confirm gum-chart sterile-load crown-track fear-signal tooth-options pull-care'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();
const chip = (s: Stage, group: RegExp, v: string) => s.getByRole('group', { name: group }).getByRole('button', { name: v, exact: true }).click();

const tooth = (s: Stage, name: string) => s.getByRole('button', { name, exact: true }).click();

test('a tooth is named by side, words and number, and a missing one is asked again', async ({ page }) => {
  const s = await open(page, 'tooth-chart');
  await go(s, '이 이로 적기');
  await expect(s.getByText('쪽을 고르고 이를 하나는 골라 주세요')).toBeVisible();
  await expect(s.getByRole('button', { name: '오른쪽 위', exact: true })).toBeFocused();
  await chip(s, /어느 쪽/, '오른쪽 아래');
  const row = s.getByRole('group', { name: '오른쪽 아래 이' }).getByRole('button');
  await expect(row).toHaveCount(8);
  await expect(row.first()).toHaveAccessibleName('오른쪽 아래 사랑니, 48번');
  await row.first().focus();
  await page.keyboard.press('ArrowRight');
  await expect(row.nth(1)).toBeFocused();
  await tooth(s, '오른쪽 아래 첫째 큰어금니, 46번');
  await expect(heading(s)).toHaveText('오른쪽 아래 첫째 큰어금니');
  await chip(s, /어느 쪽/, '왼쪽 아래');
  await tooth(s, '왼쪽 아래 첫째 큰어금니, 36번, 없는 이');
  await expect(heading(s)).toHaveText('2개를 골랐어요');
  await expect(s.getByText(/36번은 지난 기록에 없는 이예요/)).toBeVisible();
  await tooth(s, '왼쪽 아래 첫째 큰어금니 36번 지우기');
  await expect(s.getByText(/지난 기록에 없는/)).toHaveCount(0);
  await go(s, '이 이로 적기');
  await expect(heading(s)).toHaveText('적었어요');
  await go(s, '다시 고르기');
  await chip(s, /어느 표/, '젖니');
  await chip(s, /어느 쪽/, '왼쪽 위');
  await expect(s.getByRole('group', { name: '왼쪽 위 이' }).getByRole('button')).toHaveCount(5);
  await tooth(s, '왼쪽 위 둘째 어금니, 65번');
  await expect(s.getByText('65번이에요', { exact: true })).toBeVisible();
});

test('two people count apart, and any difference stops the work', async ({ page }) => {
  const s = await open(page, 'tooth-confirm');
  const count = async (who: string, name: string) => { await chip(s, /세는 사람/, who); await chip(s, /어느 쪽/, '오른쪽 아래'); await tooth(s, name); await go(s, '이 이가 맞아요'); };
  await go(s, '다음');
  await expect(s.getByText('환자의 말을 골라 주세요')).toBeVisible();
  await chip(s, /환자께/, '오른쪽 아래');
  await go(s, '다음');
  await expect(s.getByText('띄우고 나서 눌러 주세요')).toBeVisible();
  await s.getByRole('checkbox').check();
  await go(s, '다음');
  await count('김하늘', '오른쪽 아래 첫째 큰어금니, 46번');
  await expect(heading(s)).toHaveText('처음부터 다시 세어 주세요');
  await expect(heading(s)).toBeFocused();
  await expect(s.getByText(/46번/)).toHaveCount(0);
  await expect(s.getByRole('button', { name: '김하늘' })).toHaveCount(0);
  await count('이도윤', '오른쪽 아래 둘째 큰어금니, 47번');
  await expect(heading(s)).toHaveText('멈춰요. 답이 서로 달라요');
  await expect(s.getByRole('button', { name: '뽑았어요' })).toHaveCount(0);
  await expect(s.getByText(/틀렸|잘못/)).toHaveCount(0);
  await go(s, '다시 보고 처음부터');
  await chip(s, /환자께/, '오른쪽 아래');
  await s.getByRole('checkbox').check();
  await go(s, '다음');
  await count('김하늘', '오른쪽 아래 첫째 큰어금니, 46번');
  await count('박서연', '오른쪽 아래 첫째 큰어금니, 46번');
  await expect(heading(s)).toHaveText('모두 같은 이예요');
  await go(s, '잠깐 멈췄어요');
  await expect(heading(s)).toHaveText('처음부터 다시 확인해요');
  await chip(s, /환자께/, '잘 모르겠어요');
  await s.getByRole('checkbox').check();
  await go(s, '다음');
  await expect(heading(s)).toHaveText('멈춰요. 답이 서로 달라요');
  await state(page, '두 번째 사람');
  await go(s, '확실하지 않아요');
  await expect(heading(s)).toHaveText('멈추고 다시 봐요');
  await state(page, '모두 같음');
  await go(s, '뽑았어요');
  await expect(heading(s)).toHaveText('뽑은 이를 적었어요');
});

test('one more is almost the same, two more is measured again, and a blank stays blank', async ({ page }) => {
  const s = await open(page, 'gum-chart');
  const n = (v: number) => s.getByRole('button', { name: `${v}`, exact: true }).click();
  for (const v of [5, 2, 3, 4, 3]) await n(v);
  await expect(heading(s)).toHaveText('1곳 남았어요');
  await go(s, '다음 이로');
  await expect(s.getByText(/1곳이 비었어요/)).toBeVisible();
  await n(3);
  await expect(heading(s)).toHaveText('지난번과 거의 같아요');
  await go(s, /바깥 뒤쪽, 5mm/);
  await n(6);
  await expect(heading(s)).toHaveText('1곳을 다시 재 봐요');
  await s.getByRole('checkbox', { name: /바깥 뒤쪽에서 피가/ }).check();
  await expect(s.getByRole('img')).toHaveAccessibleName(/바깥 뒤쪽 6mm, 지난번 4mm, 피가 남/);
  await go(s, '다음 이로');
  await expect(s.getByText(/47번/)).toBeVisible();
  await go(s, '다 쟀어요');
  await go(s, '비워 두고 넘어가기');
  await expect(heading(s)).toHaveText('적었어요');
  await expect(s.getByText('비었음, 비었음, 비었음, 비었음, 비었음, 비었음')).toBeVisible();
});

test('tools go out only when a person saw all three', async ({ page }) => {
  const s = await open(page, 'sterile-load');
  await go(s, '내주기');
  await expect(s.getByText('눈으로 보고 골라 주세요')).toHaveCount(3);
  await chip(s, /기계 숫자/, '설명서와 같아요');
  await chip(s, /표시/, '안 바뀐 것이 있어요');
  await expect(heading(s)).toHaveText('내주지 않아요');
  await chip(s, /표시/, '모두 색이 바뀌었어요');
  await chip(s, /^봉투$/, '마르고 멀쩡해요');
  await go(s, '내주기');
  await expect(s.getByText('이름을 골라 주세요')).toBeVisible();
  await chip(s, /내주는 사람/, '이도윤');
  await go(s, '내주기');
  await expect(s.getByRole('article', { name: '봉투에 붙일 표' })).toContainText('이도윤');
  await state(page, '젖거나 찢어짐');
  await go(s, '다시 돌리기로 적기');
  await expect(heading(s)).toHaveText('다시 돌리기로 했어요');
  await state(page, '균 검사 기다림');
  await expect(s.getByRole('button', { name: '내주기' })).toHaveCount(0);
  await go(s, '균이 나왔어요');
  await expect(heading(s)).toHaveText('소독기를 멈춰요');
  await expect(s.getByRole('listitem')).toHaveCount(4);
});

test('arrived is not ready, and a late one moves the visit', async ({ page }) => {
  const s = await open(page, 'crown-track');
  await expect(heading(s)).toHaveText('오시는 날보다 5일 먼저 와요');
  await go(s, '왔어요');
  await go(s, '준비됐다고 적기');
  await expect(s.getByText('보고 나서 골라 주세요')).toHaveCount(3);
  for (const g of [/이 번호/, /^색$/, /틀에/]) await chip(s, g, '맞아요');
  await go(s, '준비됐다고 적기');
  await expect(heading(s)).toHaveText('끼울 준비가 됐어요');
  await go(s, '다시 보기');
  await chip(s, /^색$/, '달라요');
  await go(s, '다시 만들어 달라고 하기');
  await expect(heading(s)).toHaveText('오시는 날까지 못 와요');
  await expect(s.getByRole('link', { name: /전화하기/ })).toHaveAttribute('href', /^tel:/);
  await go(s, '이날로 옮기기');
  await expect(s.getByText('전화로 정한 날을 골라 주세요')).toBeVisible();
  await chip(s, /환자와 정한 날/, '1월 13일');
  await go(s, '이날로 옮기기');
  await expect(heading(s)).toHaveText('1월 13일로 옮겼어요');
});

test('a sign stops the work at once and no reason is asked', async ({ page }) => {
  const s = await open(page, 'fear-signal');
  await go(s, '한번 해 보기');
  await expect(s.getByText('환자께 여쭤 하나 골라 주세요')).toBeVisible();
  await chip(s, /멈춤 신호/, '소리 내기');
  await go(s, '한번 해 보기');
  await go(s, '잘 보여요');
  await go(s, '멈추기');
  await expect(heading(s)).toHaveText('멈췄어요');
  await expect(s.getByRole('textbox')).toHaveCount(0);
  await expect(s.getByText(/참|왜|거의/)).toHaveCount(0);
  await go(s, '더 쉬기');
  await expect(heading(s)).toHaveText('편하게 쉬세요');
  await go(s, '다시 하기');
  await go(s, '멈추기');
  await go(s, '오늘은 그만하기');
  await chip(s, /다음에도/, '네');
  await go(s, '적어 두기');
  await expect(s.getByText('다음에도 소리 내기 신호로 해요')).toBeVisible();
});

test('nothing is picked first, waiting is a way, and thinking is as big', async ({ page }) => {
  const s = await open(page, 'tooth-options');
  await expect(s.getByRole('radio', { checked: true })).toHaveCount(0);
  await expect(s.getByRole('radio')).toHaveCount(4);
  await expect(s.getByText(/추천|인기|할인/)).toHaveCount(0);
  await go(s, '이 방법으로 하기');
  await expect(s.getByRole('alert')).toBeVisible();
  const [a, b] = await Promise.all(['이 방법으로 하기', '생각해 볼게요'].map((x) => s.getByRole('button', { name: x }).boundingBox()));
  expect(Math.abs(a!.width - b!.width)).toBeLessThan(2);
  await go(s, '생각해 볼게요');
  await expect(heading(s)).toHaveText('천천히 정하셔도 돼요');
  await go(s, '방법 다시 보기');
  await s.getByRole('radio', { name: /지금은 안 하기/ }).check();
  await go(s, '이 방법으로 하기');
  await expect(heading(s)).toHaveText('이렇게 하기로 했어요');
  await state(page, '못 하는 방법');
  await expect(s.getByRole('radio', { name: /이 색 재료/ })).toBeDisabled();
  await expect(s.getByText('상한 곳이 넓어서 이 이에는 어려워요')).toBeVisible();
});

test('the time is written, and a bad sign tells who to call first', async ({ page }) => {
  const s = await open(page, 'pull-care');
  await expect(heading(s)).toHaveText('오후 3시 20분에 거즈를 빼요');
  await expect(s.getByText('빨대: 12월 31일까지')).toBeVisible();
  await chip(s, /지금 어떠/, '침에 피가 조금 섞여요');
  await expect(s.getByRole('link')).toHaveCount(0);
  await chip(s, /지금 어떠/, '피가 몇 시간째 나요');
  await expect(s.getByRole('link', { name: '치과에 전화하기' })).toBeVisible();
  await chip(s, /지금 어떠/, '숨쉬기 힘들거나 두드러기가 나요');
  await expect(s.getByRole('link', { name: '119에 전화하기' })).toHaveAttribute('href', 'tel:119');
  await expect(s.getByRole('button', { name: '환자께 보내기' })).toHaveCount(0);
  await state(page, '다음 날 전화');
  await go(s, '전화한 것 적기');
  await expect(s.getByText('환자의 말을 골라 주세요')).toBeVisible();
  await chip(s, /지금 어떠/, '괜찮아요');
  await go(s, '전화한 것 적기');
  await expect(heading(s)).toHaveText('적었어요');
});

test('eight teeth take two rows on a phone, each at least 48 wide', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  const s = await open(page, 'tooth-chart', 'mobile');
  await chip(s, /어느 쪽/, '오른쪽 아래');
  const row = s.getByRole('group', { name: '오른쪽 아래 이' }).getByRole('button');
  await expect(row).toHaveCount(8);
  const boxes = await row.evaluateAll((all) => all.map((x) => x.getBoundingClientRect()).map((r) => ({ w: r.width, h: r.height, y: Math.round(r.y) })));
  expect(Math.min(...boxes.map((b) => Math.min(b.w, b.h)))).toBeGreaterThanOrEqual(48);
  expect(new Set(boxes.map((b) => b.y)).size).toBe(2);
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
