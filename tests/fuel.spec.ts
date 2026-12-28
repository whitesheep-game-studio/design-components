import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 주유소 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'fuel-match pump-watch tank-level tanker-link price-pole stock-gap spill-steps wash-entry'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();
const chip = (s: Stage, group: RegExp, v: string) => s.getByRole('group', { name: group }).getByRole('button', { name: v, exact: true }).click();

test('a nozzle that differs from the flap can not start, and a wrong fill keeps the engine off', async ({ page }) => {
  const s = await open(page, 'fuel-match');
  await go(s, '넣기 시작');
  await expect(s.getByText('쓰인 말을 먼저 골라 주세요')).toBeVisible();
  await chip(s, /주유구/, '경유');
  await chip(s, /노즐/, '고급휘발유');
  await expect(heading(s)).toHaveText('기름이 달라요');
  await expect(s.getByRole('button', { name: '넣기 시작' })).toHaveCount(0);
  await chip(s, /주유구/, '휘발유');
  await expect(heading(s)).toHaveText('고급휘발유가 맞아요');
  await chip(s, /주유구/, '안 보여요');
  await expect(heading(s)).toHaveText('손님께 여쭤봐요');
  await expect(s.getByRole('button', { name: '넣기 시작' })).toHaveCount(0);
  await chip(s, /주유구/, '경유');
  await chip(s, /노즐/, '경유');
  await go(s, '넣기 시작');
  await expect(heading(s)).toHaveText('경유를 넣고 있어요');
  await go(s, '잘못 넣었어요');
  await expect(heading(s)).toHaveText('시동을 걸지 않아요');
  await expect(s.getByText('경유를 더 넣어 섞지 않아요')).toBeVisible();
});

test('stopping all pumps is one tap, and opening again needs a look', async ({ page }) => {
  const s = await open(page, 'pump-watch');
  await go(s, '3번 넣게 하기');
  await expect(s.getByText('보고 나서 눌러 주세요')).toHaveCount(2);
  for (const n of ['담배와 불이 없어요', '시동이 꺼졌어요']) await s.getByRole('checkbox', { name: n }).check();
  await go(s, '3번 넣게 하기');
  await expect(heading(s)).toHaveText('3대가 넣고 있어요');
  await go(s, '1번 멈추기');
  await expect(heading(s)).toHaveText('2대가 넣고 있어요');
  await go(s, '모두 멈추기');
  await expect(heading(s)).toHaveText('모두 멈췄어요');
  await expect(s.locator('.fu-yard li[data-is="off"]')).toHaveCount(6);
  await go(s, '다시 열기');
  await expect(s.getByText('직접 살핀 뒤에 눌러 주세요')).toBeVisible();
  await s.getByRole('checkbox').check();
  await go(s, '다시 열기');
  await expect(heading(s)).toHaveText('기다리는 차가 없어요');
  await state(page, '그릇에 담음');
  await expect(s.getByRole('checkbox', { name: '받아도 되는 그릇이에요' })).toBeVisible();
  await state(page, '오프라인');
  await go(s, '모두 멈추기');
  await expect(heading(s)).toHaveText('모두 멈췄어요');
});

test('an order never goes over the fill line, and a wet tank is not sold', async ({ page }) => {
  const s = await open(page, 'tank-level');
  await expect(heading(s)).toHaveText('2일쯤 남았어요');
  await go(s, '기름 시키기');
  await expect(s.getByText('시킬 양을 골라 주세요')).toBeVisible();
  await chip(s, /시킬 양/, '20,000L');
  await expect(heading(s)).toHaveText('다 들어가지 않아요');
  await expect(s.getByText('지금은 18,700L까지 받을 수 있어요', { exact: true })).toBeVisible();
  await expect(s.getByRole('button', { name: /시키기/ })).toHaveCount(0);
  await chip(s, /시킬 양/, '16,000L');
  await go(s, '16,000L 시키기');
  await expect(heading(s)).toHaveText('16,000L을 시켰어요');
  await state(page, '바닥에 물');
  await expect(heading(s)).toHaveText('이 탱크는 팔지 않아요');
  await expect(s.getByRole('group', { name: '시킬 양' })).toHaveCount(0);
});

test('the truck links only the same fuel, one cell at a time', async ({ page }) => {
  const s = await open(page, 'tanker-link');
  await expect(s.getByRole('group', { name: '차 칸' })).toHaveCount(0);
  for (const n of ['정전기 줄을 이었어요', '바퀴를 받쳤어요', '소화기를 옆에 뒀어요']) await s.getByRole('checkbox', { name: n }).click();
  await expect(heading(s)).toBeFocused();
  await chip(s, /차 칸/, '3번 경유');
  await chip(s, /탱크/, '1번 휘발유');
  await expect(heading(s)).toHaveText('기름이 달라요');
  await expect(s.getByRole('button', { name: /내리기/ })).toHaveCount(0);
  await chip(s, /탱크/, '2번 경유');
  await go(s, '3번 칸 내리기');
  await expect(s.getByText('기사님과 함께 읽고 눌러 주세요')).toBeVisible();
  for (const n of [/둘이 함께/, /쉬게 했어요/]) await s.getByRole('checkbox', { name: n }).check();
  await go(s, '3번 칸 내리기');
  await expect(heading(s)).toHaveText('3번 칸을 내리고 있어요');
  await go(s, '멈추기');
  await expect(heading(s)).toHaveText('멈췄어요');
  await go(s, '이어서 내리기');
  await go(s, '이 칸을 다 내렸어요');
  await expect(s.getByRole('group', { name: '차 칸' }).getByRole('button')).toHaveCount(2);
  await state(page, '자리가 모자람');
  await expect(s.getByText('1,800L가 모자라요. 더 팔고 나서 내려요', { exact: true })).toBeVisible();
});

test('the sign and the pump change together, and a big jump is asked once', async ({ page }) => {
  const s = await open(page, 'price-pole');
  await go(s, '휘발유 10원 내리기');
  await expect(s.getByText('지난 값 1,684원, 10원 내려요')).toBeVisible();
  await expect(s.getByText(/넣기 시작한 때의 값/)).toBeVisible();
  for (let i = 0; i < 5; i++) await go(s, '휘발유 10원 내리기');
  await go(s, '함께 바꾸기');
  await expect(heading(s)).toHaveText('휘발유, 60원 내려요');
  await expect(s.getByText('1,684원에서 1,624원이 맞나요?')).toBeVisible();
  await go(s, '다시 고치기');
  await go(s, '휘발유 10원 올리기');
  await go(s, '함께 바꾸기');
  await expect(heading(s)).toHaveText('값을 바꿨어요');
  await go(s, '다시 바꾸기');
  await expect(heading(s)).toHaveText('지금 값이에요');
  await expect(s.getByText('1,634', { exact: true })).toBeVisible();
  await state(page, '하나만 바뀜');
  await expect(s.getByText('휘발유 표지판 1,669원, 주유기 1,684원', { exact: true })).toBeVisible();
  await expect(s.getByText('맞출 때까지 손님께 낮은 값으로 받아요')).toBeVisible();
});

test('a gap comes with its limit, and nobody is told that the tank leaks', async ({ page }) => {
  const s = await open(page, 'stock-gap');
  await expect(heading(s)).toHaveText('정한 폭 안이에요');
  await expect(s.getByRole('checkbox')).toHaveCount(0);
  await go(s, '날마다 값 보기');
  await expect(s.getByRole('row')).toHaveCount(28);
  await state(page, '이어서 모자람');
  await expect(heading(s)).toHaveText('5일 이어서 모자라요');
  await state(page, '폭을 넘음');
  for (const b of await s.getByRole('checkbox').all()) await b.check();
  await expect(s.getByText('모두 살폈어요')).toBeVisible();
  await state(page, '두 달 이어서');
  await go(s, '알렸다고 적기');
  await expect(heading(s)).toHaveText('알렸어요');
  await expect(s.getByText(/새고|훔/)).toHaveCount(0);
});

test('stop comes before the size, and a big spill calls 119 first', async ({ page }) => {
  const s = await open(page, 'spill-steps');
  await expect(s.getByRole('group', { name: '쏟은 크기' })).toHaveCount(0);
  await go(s, '주유기 모두 멈추기');
  await chip(s, /쏟은 크기/, '차 한 대만큼');
  await expect(heading(s)).toHaveText('119에 먼저 전화해요');
  await expect(s.getByRole('link', { name: '119에 전화하기' })).toHaveAttribute('href', 'tel:119');
  await s.getByRole('link', { name: '119에 전화하기' }).click();
  await expect(heading(s)).toHaveText('사람을 바람 부는 쪽으로 물려요');
  await chip(s, /쏟은 크기/, '발자국만큼');
  for (const b of await s.getByRole('checkbox').all()) await b.check();
  await expect(heading(s)).toHaveText('모두 했어요');
  await go(s, '한 일 적어 두기');
  await expect(heading(s)).toHaveText('적어 뒀어요');
});

test('a car that is too tall or carries a load does not go in', async ({ page }) => {
  const s = await open(page, 'wash-entry');
  await go(s, '세차 시작');
  await expect(s.getByText('차 위를 보고 골라 주세요')).toBeVisible();
  await chip(s, /차 위에/, '있어요');
  await expect(heading(s)).toHaveText('짐을 내려야 들어가요');
  await expect(s.getByRole('button', { name: '세차 시작' })).toHaveCount(0);
  await chip(s, /차 위에/, '없어요');
  await chip(s, /흠집/, '왼쪽 문');
  await go(s, '세차 시작');
  await expect(s.getByText('보고 나서 눌러 주세요')).toHaveCount(4);
  for (const b of await s.getByRole('checkbox').all()) await b.check();
  await go(s, '세차 시작');
  await expect(heading(s)).toHaveText('물 뿌리기 단계예요');
  await go(s, '세차 멈추기');
  await go(s, '여기서 끝내기');
  await expect(s.getByText('왼쪽 문', { exact: true })).toBeVisible();
  await go(s, '새 자국이 있어요');
  await expect(heading(s)).toHaveText('적어 뒀어요');
  await expect(s.getByText(/책임/)).toHaveCount(0);
  await state(page, '차가 높음');
  await expect(heading(s)).toHaveText('이 차는 들어갈 수 없어요');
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
