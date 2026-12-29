import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 반찬가게 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'greens-yield salt-taste batch-cool fry-oil tray-swap kimchi-ripe pick-deal weekly-dishes'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();
const chip = (s: Stage, group: RegExp, v: string) => s.getByRole('group', { name: group }).getByRole('button', { name: v, exact: true }).click();
const button = (s: Stage, name: string | RegExp) => s.getByRole('button', { name });

test('greens are estimated raw, and counted again after squeezing', async ({ page }) => {
  const s = await open(page, 'greens-yield');
  await expect(heading(s)).toHaveText('2팩쯤 모자라요');
  await go(s, '5kg으로 늘리기');
  await expect(heading(s)).toHaveText('23팩쯤 나와요');
  await go(s, '데치러 가기');
  await go(s, '짜서 달았어요');
  await expect(heading(s)).toHaveText('21팩이 나와요');
  for (let i = 0; i < 3; i++) await go(s, '저울 값 줄이기');
  await expect(heading(s)).toHaveText('1팩 모자라요');
  await go(s, '단 무게 적기');
  await expect(s.getByText(/시금치 5kg이 2.9kg이 됐어요/)).toBeVisible();
});

test('raw bracken cannot go on before the water is changed four times', async ({ page }) => {
  const s = await open(page, 'greens-yield');
  await chip(s, /^나물/, '생고사리');
  await go(s, '데치고 담갔어요');
  for (let i = 4; i > 0; i--) {
    await expect(heading(s)).toHaveText(`물을 ${i}번 더 갈아요`);
    await expect(button(s, '헹구러 가기')).toHaveCount(0);
    await go(s, '물을 갈았어요');
  }
  await go(s, '헹구러 가기');
  await expect(heading(s)).toHaveText('데쳐서 꼭 짜요');
});

test('soy sauce goes in by halves, and the soup is measured again', async ({ page }) => {
  const s = await open(page, 'salt-taste');
  await chip(s, /국물은/, '아직 뜨거워요');
  await expect(button(s, '이 값으로 보기')).toHaveCount(0);
  await chip(s, /국물은/, '식혔어요');
  await go(s, '이 값으로 보기');
  await expect(heading(s)).toHaveText('간장 60g을 먼저 넣어요');
  await go(s, '60g을 넣고 저었어요');
  await expect(heading(s)).toHaveText('저은 뒤 다시 재요');
  await go(s, '잰 값 늘리기');
  await go(s, '이 값으로 보기');
  await expect(button(s, '오늘 간 적기')).toHaveCount(0);
  await chip(s, /맛보니/, '알맞아요');
  await go(s, '오늘 간 적기');
  await expect(heading(s)).toHaveText('오늘 간을 적었어요');
});

test('salty soup gets plain broth, and a full pot is split first', async ({ page }) => {
  const s = await open(page, 'salt-taste');
  await state(page, '솥이 가득');
  await expect(button(s, /더했어요/)).toHaveCount(0);
  await go(s, '두 솥으로 나눴어요');
  await expect(heading(s)).toHaveText('국물 2.5kg을 더해요');
  await go(s, '2.5kg을 더했어요');
  await expect(s.getByText('소고기뭇국 2솥, 한 솥 7.5kg')).toBeVisible();
});

test('a pot is split shallow and goes to the fridge only after the first goal', async ({ page }) => {
  const s = await open(page, 'batch-cool');
  await go(s, '얕은 통에 나눴어요');
  await expect(heading(s)).toHaveText('2시간 안에 21℃로');
  await go(s, '온도계 값 적기');
  await expect(heading(s)).toHaveText('1시간 안에 21℃로');
  await expect(button(s, '냉장고에 넣었어요')).toHaveCount(0);
  await go(s, '온도계 값 적기');
  await go(s, '냉장고에 넣었어요');
  await go(s, '온도계 값 적기');
  await go(s, '온도계 값 적기');
  await go(s, '식힌 때 적기');
  await expect(heading(s)).toHaveText('다 식혔어요');
});

test('slow cooling asks for ice, and a missed goal is thrown away', async ({ page }) => {
  const s = await open(page, 'batch-cool');
  await state(page, '천천히');
  await go(s, '얼음물에 받쳤어요');
  await go(s, '온도계 값 적기');
  await expect(heading(s)).toHaveText('냉장고로 옮겨요');
  await state(page, '때를 넘김');
  await expect(heading(s)).toHaveText('이 국은 버려요');
  await expect(button(s, /적기|냉장고/)).toHaveCount(0);
  await go(s, '버렸어요');
  await expect(button(s, '다른 솥 식히기')).toBeVisible();
});

test('one bad sign changes the oil, and hot oil is not emptied', async ({ page }) => {
  const s = await open(page, 'fry-oil');
  await chip(s, /^색/, '맑은 노랑');
  await chip(s, /^연기/, '안 나요');
  await chip(s, /^거품/, '금방 꺼져요');
  await chip(s, /^냄새/, '괜찮아요');
  await expect(heading(s)).toHaveText('더 써도 돼요');
  for (let i = 0; i < 4; i++) await go(s, '시험지 값 늘리기');
  await expect(heading(s)).toHaveText('기름을 바꿔요');
  await expect(button(s, '찌꺼기를 걸렀어요')).toHaveCount(0);
  await go(s, '불을 끄고 바꾸기');
  await expect(button(s, '비우고 새로 넣었어요')).toHaveCount(0);
  for (let i = 0; i < 5; i++) await go(s, '기름 온도 줄이기');
  await go(s, '비우고 새로 넣었어요');
  await expect(heading(s)).toHaveText('새 기름으로 바꿨어요');
});

test('smoke comes first, and a fire shows one thing at a time with 119 on top', async ({ page }) => {
  const s = await open(page, 'fry-oil');
  await chip(s, /^색/, '짙은 갈색');
  await chip(s, /^연기/, '나요');
  await expect(heading(s)).toHaveText('먼저 불을 꺼요');
  await state(page, '오프라인');
  await go(s, '불이 붙었어요');
  await expect(s.getByRole('link', { name: '119에 전화하기' })).toBeVisible();
  await expect(s.getByText('물을 붓지 않아요. 기름이 튀어 번져요')).toBeVisible();
  await go(s, '안 꺼져요');
  await expect(heading(s)).toHaveText('K급 소화기를 뿌려요');
  await go(s, '안 꺼져요');
  await expect(heading(s)).toHaveText('나가서 문을 닫아요');
  await expect(button(s, '안 꺼져요')).toHaveCount(0);
  await go(s, '꺼졌어요');
  await expect(heading(s)).toHaveText('뚜껑을 열지 않아요');
});

test('a low tray is swapped whole, and an old one can only be thrown away', async ({ page }) => {
  const s = await open(page, 'tray-swap');
  await go(s, '멸치볶음 바꾸기');
  await expect(s.getByText('새 반찬을 헌 반찬 위에 붓지 않아요')).toBeVisible();
  await go(s, '작은 통에 옮겨 먼저 팔기');
  await go(s, '집게까지 바꿨어요');
  await expect(heading(s)).toHaveText('멸치볶음을 바꿨어요');
  await state(page, '때가 지남');
  await go(s, '멸치볶음 바꾸기');
  await expect(button(s, /먼저 팔기/)).toHaveCount(0);
  await go(s, '버렸어요');
  await expect(heading(s)).toHaveText('집게도 새것으로 바꿔요');
  await state(page, '진열장이 따뜻함');
  await go(s, '멸치볶음 빼기');
  await go(s, '버렸어요');
  await expect(heading(s)).toHaveText('새 통은 아직 내놓지 않아요');
});

test('gas comes out before tasting, and the taste decides where the jar goes', async ({ page }) => {
  const s = await open(page, 'kimchi-ripe');
  await go(s, '덜어 냈어요');
  await chip(s, /뚜껑/, '부풀었어요');
  await go(s, '가스를 뺐어요');
  await chip(s, /겉/, '깨끗해요');
  await chip(s, /맛/, '풋내가 나요');
  await go(s, '하루 지났어요');
  await expect(s.getByText('3일')).toBeVisible();
  await chip(s, /뚜껑/, '평평해요');
  await chip(s, /겉/, '깨끗해요');
  await chip(s, /맛/, '시어요');
  await go(s, '이름을 바꿔 넣었어요');
  await expect(s.getByText('이름표: 배추김치 찌개용, 12월 27일 담금')).toBeVisible();
  await state(page, '겉 보기');
  await chip(s, /겉/, '곰팡이가 보여요');
  await expect(heading(s)).toHaveText('이 통은 버려요');
});

test('the cheaper of the bundle and single prices is charged', async ({ page }) => {
  const s = await open(page, 'pick-deal');
  const add = (n: string) => s.getByRole('group', { name: '반찬' }).getByRole('button', { name: new RegExp(`^${n}`) }).click();
  for (const n of ['콩자반', '시금치나물', '무생채']) await add(n);
  await expect(heading(s)).toHaveText('9,300원이에요');
  await go(s, '3번 무생채 빼기');
  await expect(s.getByText('한 팩을 더 담으면 3팩 묶음이 돼요.')).toBeVisible();
  await add('장조림');
  await expect(heading(s)).toHaveText('10,000원이에요');
  await add('잡채');
  await expect(heading(s)).toHaveText('13,000원이에요');
  await go(s, '13,000원 계산으로 보내기');
  await expect(heading(s)).toHaveText('계산으로 보냈어요');
});

test('a pack sold out after picking is swapped, not dropped', async ({ page }) => {
  const s = await open(page, 'pick-deal');
  await state(page, '다 팔림');
  await expect(button(s, /계산으로 보내기/)).toHaveCount(0);
  await chip(s, /바꿀 반찬/, '콩자반');
  await expect(heading(s)).toHaveText('10,000원이에요');
});

test('a dish a home cannot eat is swapped, and with nothing left the home is called', async ({ page }) => {
  const s = await open(page, 'weekly-dishes');
  await expect(button(s, '다 쌌어요')).toHaveCount(0);
  await expect(button(s, '새 장아찌')).toHaveCount(0);
  await chip(s, /대신/, '콩나물무침');
  await go(s, '다 쌌어요');
  await expect(s.getByText('203호, 남은 집 2곳')).toBeVisible();
  await go(s, '다 쌌어요');
  await expect(heading(s)).toHaveText('시금치나물을 바꿔요');
  await chip(s, /대신/, '도라지무침');
  await expect(heading(s)).toHaveText('바꿀 반찬이 없어요');
  await go(s, '전화로 물어보고 다음 집');
  await go(s, '다음 집으로');
  await expect(s.getByText('2집을 쌌어요. 305호는 답을 기다려요')).toBeVisible();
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
