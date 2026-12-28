import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 투자, 어르신 돌봄, 건물·시설 관리 24종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'stock-order order-book holdings-view dividend-calendar price-alert risk-profile recurring-invest fund-facts wellbeing-check fall-alert care-visit care-grade care-rota safe-zone big-dial care-allowance inspection-round elevator-notice key-handout leak-report floor-climate contractor-visit equipment-history supply-shutoff'.split(' ');
const heading = (s: ReturnType<Page['locator']>) => s.getByRole('heading', { level: 3 }).first();

const go = (s: ReturnType<Page['locator']>, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();


const dialog = (page: Page, name: string) => page.getByRole('alertdialog').getByRole('button', { name, exact: true }).click();

test('an order is read back first, and a wrong price is asked about', async ({ page }) => {
  const s = await open(page, 'stock-order');
  await s.getByLabel('한 주에 얼마 (100원씩)').fill('52050');
  await go(s, '사기 확인하기');
  await expect(s.getByLabel('한 주에 얼마 (100원씩)')).toBeFocused();
  await s.getByLabel('한 주에 얼마 (100원씩)').fill('5200');
  await expect(s.getByText('지금 값보다 90% 낮아요')).toBeVisible();
  await s.getByLabel('한 주에 얼마 (100원씩)').fill('52000');
  await go(s, '사기 확인하기');
  await expect(page.getByRole('alertdialog')).toContainText('520,780원');
  await dialog(page, '사기');
  await expect(heading(s)).toHaveText('주문을 냈어요. 아직 이뤄지지 않았어요');
  await go(s, '주문 거두기');
  await expect(heading(s)).toHaveText('남은 주문을 거뒀어요');
  await state(page, '돈이 모자람');
  await go(s, '사기 확인하기');
  await expect(s.getByText('241,560원이 모자라요. 15주까지 살 수 있어요')).toBeVisible();
});

test('a price in the order book only fills the box and never orders', async ({ page }) => {
  const s = await open(page, 'order-book');
  await go(s, '팔려는 값 52,200원, 값 칸에 넣기');
  await expect(s.getByText('아직 주문하지 않았어요', { exact: false })).toBeVisible();
  await expect(page.getByRole('alertdialog')).toHaveCount(0);
});

test('hiding the money hides it everywhere', async ({ page }) => {
  const s = await open(page, 'holdings-view');
  await expect(s.getByText('100,000원, 3.4% 늘었어요', { exact: false })).toBeVisible();
  await s.getByRole('switch', { name: '금액 가리기' }).click();
  await expect(heading(s)).toHaveText('금액을 가렸어요');
  expect(await s.innerText()).not.toMatch(/\d원/);
});

test('guessed money is not added to known money', async ({ page }) => {
  const s = await open(page, 'dividend-calendar');
  await expect(heading(s)).toHaveText('정해진 돈 18,000원');
  await state(page, '줄어듦');
  await expect(heading(s)).toHaveText('정해진 돈 9,000원');
});

test('an alert that is already met is refused before saving', async ({ page }) => {
  const s = await open(page, 'price-alert');
  const box = s.getByLabel('정한 값', { exact: true });
  await box.fill('51000');
  await go(s, '알림 저장하기');
  await expect(box).toBeFocused();
  await expect(s.getByText('지금이 이미 52,000원이에요', { exact: false })).toBeVisible();
  await box.fill('55000');
  await go(s, '알림 저장하기');
  await expect(heading(s)).toHaveText('알림 2개를 기다려요');
});

test('the most careful answer decides the result and says why', async ({ page }) => {
  const s = await open(page, 'risk-profile');
  await s.getByLabel('5년 넘게 안 써요').check();
  await go(s, '결과 보기');
  await expect(s.getByLabel('95만 원')).toBeFocused();
  await s.getByLabel('95만 원').check();
  await s.getByLabel('여러 해 했어요').check();
  await go(s, '결과 보기');
  await expect(heading(s)).toHaveText('지키는 쪽');
  await expect(s.getByText('“95만 원”이라고 답해서예요', { exact: false })).toBeVisible();
});

test('skipping and stopping are as easy as changing', async ({ page }) => {
  const s = await open(page, 'recurring-invest');
  await go(s, '이번만 건너뛰기');
  await expect(heading(s)).toHaveText('2월 5일에 100,000원이 나가요');
  await go(s, '되돌리기');
  await go(s, '멈추기');
  await expect(heading(s)).toHaveText('멈춰 있어요');
});

test('a fund shows its worst year as large as its best', async ({ page }) => {
  const s = await open(page, 'fund-facts');
  const [a, b] = await s.locator('.ns-two b').evaluateAll((l) => l.map((x) => getComputedStyle(x).fontSize));
  expect(a).toBe(b);
  await expect(s.getByText('넣은 돈을 잃을 수 있어요', { exact: false })).toBeVisible();
});

test('the wellbeing answer can be taken back and rest days stop the question', async ({ page }) => {
  const s = await open(page, 'wellbeing-check');
  expect((await s.getByRole('button', { name: '도와주세요' }).boundingBox())!.height).toBeGreaterThanOrEqual(72);
  await go(s, '도와주세요');
  await expect(heading(s)).toHaveText('하늘 님에게 와 달라고 전했어요');
  await go(s, '잘못 눌렀어요');
  await expect(heading(s)).toHaveText('오늘 몸은 어떠세요?');
  await s.getByRole('switch', { name: '며칠 쉬기' }).click();
  await expect(s.getByRole('button', { name: '괜찮아요' })).toHaveCount(0);
});

test('no answer after a fall tells the family and never claims a call to 119', async ({ page }) => {
  await page.clock.install();
  const s = await open(page, 'fall-alert');
  await expect(s.getByRole('link', { name: '119에 전화하기' })).toHaveAttribute('href', 'tel:119');
  for (let i = 0; i < 62; i++) await page.clock.runFor(1000);
  await expect(heading(s)).toHaveText('답이 없어서 하늘 님에게 알렸어요');
  await expect(s.getByText('119에는 걸지 않았어요', { exact: false })).toBeVisible();
  await go(s, '괜찮아요');
  await expect(heading(s)).toHaveText('괜찮다고 남겼어요');
});

test('a care note keeps what the person refused', async ({ page }) => {
  const s = await open(page, 'care-visit');
  await go(s, '가족에게 보내기');
  await expect(s.getByRole('button', { name: '식사 챙기기' }).first()).toBeFocused();
  await go(s, '산책');
  await s.getByRole('group', { name: '싫다고 하신 일' }).getByRole('button', { name: '씻기' }).click();
  await s.getByLabel('반쯤 드심').check();
  await go(s, '가족에게 보내기');
  await expect(heading(s)).toHaveText('평소와 같으셨어요');
  await expect(s.getByText('싫다고 하심')).toBeVisible();
});

test('the care application says which step it is on', async ({ page }) => {
  const s = await open(page, 'care-grade');
  await expect(s.locator('[aria-current="step"]')).toContainText('찾아와서 살피기');
  await state(page, '받지 못함');
  await expect(s.getByRole('button', { name: '다시 살펴 달라고 하기' })).toBeVisible();
});

test('an empty day comes first and an asked day stays mine', async ({ page }) => {
  const s = await open(page, 'care-rota');
  await expect(s.getByRole('listitem').first()).toContainText('수요일, 아직 아무도 없어요');
  await go(s, '수요일, 내가 갈게요');
  await expect(heading(s)).toHaveText('이번 주는 모두 정해졌어요');
  await go(s, '되돌리기');
  await go(s, '바꿔 달라고 하기');
  await expect(s.getByText('답할 때까지는 그대로 나예요', { exact: false })).toBeVisible();
});

test('a place is never shown without consent and can be switched off', async ({ page }) => {
  const s = await open(page, 'safe-zone');
  await go(s, '위치 보기 멈추기');
  await expect(heading(s)).toHaveText('지금은 보지 않아요');
  await state(page, '동의 없음');
  await expect(heading(s)).toHaveText('어머니께 먼저 여쭤 주세요');
  await expect(s.getByText('볼 수 있는 사람')).toHaveCount(0);
});

test('a big call button asks once and offers the next person', async ({ page }) => {
  const s = await open(page, 'big-dial');
  const b = (await s.getByRole('button', { name: '딸 하늘에게 전화하기' }).boundingBox())!;
  expect(b.height).toBeGreaterThanOrEqual(96);
  await go(s, '딸 하늘에게 전화하기');
  await dialog(page, '전화하기');
  await expect(heading(s)).toHaveText('딸 하늘에게 거는 중이에요');
  await state(page, '안 받음');
  await expect(s.getByRole('button', { name: '아들 노을에게 전화하기' })).toBeVisible();
});

test('money over the care limit is counted apart from my share', async ({ page }) => {
  const s = await open(page, 'care-allowance');
  await expect(heading(s)).toHaveText('292,000원 남아요');
  await state(page, '넘칠 것 같음');
  await expect(heading(s)).toHaveText('140,000원이 넘칠 것 같아요');
  await expect(s.getByText('350,000원')).toBeVisible();
});

test('a place that was not seen needs a reason and is not counted as fine', async ({ page }) => {
  const s = await open(page, 'inspection-round');
  await s.getByLabel('못 봤어요').check();
  await go(s, '다음 곳으로');
  await expect(s.getByLabel('왜 못 봤나요?')).toBeFocused();
  await s.getByLabel('왜 못 봤나요?').fill('열쇠가 없었어요');
  await go(s, '다음 곳으로');
  await expect(heading(s)).toHaveText('3층 비상계단');
  for (const n of ['다음 곳으로', '다 돌았어요']) { await s.getByLabel('괜찮아요').check(); await go(s, n); }
  await expect(s.getByText('괜찮음 3곳, 이상함 0곳, 못 봄 1곳')).toBeVisible();
});

test('a stopped elevator tells the way without steps, or that there is none', async ({ page }) => {
  const s = await open(page, 'elevator-notice');
  await expect(s.getByText('턱이 없어요', { exact: false })).toBeVisible();
  await state(page, '다른 길 없음');
  await expect(s.getByText('휠체어로 갈 다른 길이 없어요', { exact: false })).toBeVisible();
  await state(page, '사람이 갇힘');
  await expect(s.getByRole('link', { name: '119에 전화하기' })).toBeVisible();
});

test('a master key asks once more before it goes out', async ({ page }) => {
  const s = await open(page, 'key-handout');
  await go(s, '빨간 열쇠, 내주기');
  await go(s, '내줬어요');
  await expect(s.getByLabel('받는 사람')).toBeFocused();
  await s.getByLabel('받는 사람').fill('맑은설비');
  await s.getByLabel('언제까지').selectOption('1020');
  await go(s, '내줬어요');
  await dialog(page, '내주기');
  await expect(heading(s)).toHaveText('밖에 나간 열쇠 2개');
  await go(s, '되돌리기');
  await expect(heading(s)).toHaveText('밖에 나간 열쇠 1개');
});

test('a leak near power asks for a call first', async ({ page }) => {
  const s = await open(page, 'leak-report');
  await s.getByText('네', { exact: true }).click();
  await expect(heading(s)).toHaveText('먼저 전화해 주세요');
  await expect(s.getByRole('link', { name: '관리실에 전화하기' })).toBeVisible();
  await s.getByText('아니요', { exact: true }).click();
  await s.getByLabel('똑똑 떨어져요').check();
  await s.getByLabel('어디인가요?').fill('부엌 천장');
  await go(s, '알리기');
  await expect(heading(s)).toHaveText('알렸어요. 받은 번호는 1228-3이에요');
});

test('a new temperature says how long it takes and stops at the limit', async ({ page }) => {
  const s = await open(page, 'floor-climate');
  await go(s, '2층 사무실, 1도 낮추기');
  await expect(s.getByText('정한 온도 21도').nth(1)).toBeVisible();
  await expect(s.getByText('오후 6시에 원래대로 돌아가요', { exact: false })).toBeVisible();
  await state(page, '끝까지 바꿈');
  const b = s.getByRole('button', { name: '2층 사무실, 1도 낮추기' });
  await expect(b).toHaveAttribute('aria-disabled', 'true');
});

test('a contractor cannot come in before everything is checked', async ({ page }) => {
  const s = await open(page, 'contractor-visit');
  await go(s, '들어왔어요');
  await expect(s.getByRole('checkbox').first()).toBeFocused();
  for (const c of await s.getByRole('checkbox').all()) await c.check();
  await go(s, '들어왔어요');
  await expect(heading(s)).toHaveText('지금 들어와 있어요');
  await go(s, '나갔어요');
  await expect(s.getByRole('alert')).toContainText('잠근 물을 다시 열었어요');
});

test('a repair needs a reason and repeated faults are counted', async ({ page }) => {
  const s = await open(page, 'equipment-history');
  await expect(s.getByText('같은 고장이 2번째예요', { exact: false })).toBeVisible();
  await go(s, /고친 것 적기/);
  await s.getByLabel('무엇을 했나요?').fill('고무 바꾸기');
  await go(s, '적기');
  await expect(s.getByLabel('왜 고장 났나요?')).toBeFocused();
  await s.getByLabel('왜 고장 났나요?').fill('모름');
  await go(s, '적기');
  await expect(s.getByText('2026년 12월 28일 · 모름')).toBeVisible();
});

test('a shutoff answers for my home first', async ({ page }) => {
  const s = await open(page, 'supply-shutoff');
  await expect(heading(s)).toHaveText('내일 우리 집 물이 끊겨요');
  await s.getByLabel('우리 집', { exact: true }).selectOption('103');
  await expect(heading(s)).toHaveText('우리 집은 끊기지 않아요');
  await state(page, '때가 바뀜');
  await expect(s.getByText('처음에는 오전 10시부터 오후 2시까지였어요', { exact: false })).toBeVisible();
});

for (const part of [0, 1, 2]) {
  test(`every state fits a 360px phone and stays readable (${part + 1}/3)`, async ({ page }) => {
    test.setTimeout(120_000);
    await page.setViewportSize({ width: 360, height: 800 });
    for (const id of IDS.slice(part * 8, part * 8 + 8)) {
      const s = await open(page, id, 'mobile');
      const pick = s.getByLabel('상태', { exact: true });
      const labels = await pick.locator('option').allTextContents();
      for (const label of labels) {
        await pick.selectOption({ label });
        const bad = await s.evaluate((el) => {
          const out: string[] = [];
          const edge = el.getBoundingClientRect().right + 1;
          for (const n of el.querySelectorAll<HTMLElement>('*')) {
            const r = n.getBoundingClientRect();
            if (!r.width || n.closest('svg') || n.closest('.wc-visually-hidden') || getComputedStyle(n).clipPath !== 'none') continue;
            if (r.right > edge) out.push(`wide ${n.tagName}.${n.className}`);
            const own = [...n.childNodes].some((c) => c.nodeType === 3 && c.textContent!.trim());
            if (own && n.textContent !== '9:41' && parseFloat(getComputedStyle(n).fontSize) < 12) out.push(`small ${n.tagName} ${n.textContent}`);
          }
          return out.slice(0, 4);
        });
        expect(bad, `${id} · ${label}`).toEqual([]);
      }
    }
  });
}
