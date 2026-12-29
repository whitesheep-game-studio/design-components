import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 떡집 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'rice-soak water-feel steamer-layers rice-measure tteok-cut tteok-keep favor-box choke-care'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();
const chip = (s: Stage, group: RegExp, v: string) => s.getByRole('group', { name: group }).getByRole('button', { name: v, exact: true }).click();
const button = (s: Stage, name: string | RegExp) => s.getByRole('button', { name });

test('soaking is counted back from steaming, and a late start moves the steaming', async ({ page }) => {
  const s = await open(page, 'rice-soak');
  await expect(heading(s)).toHaveText('오후 9시 30분에 담가요');
  await chip(s, /^찔 때/, '내일 오전 5시');
  await expect(heading(s)).toHaveText('오후 8시 30분에 담가요');
  await chip(s, /^쌀/, '현미');
  await expect(heading(s)).toHaveText('담글 때가 지났어요');
  await expect(button(s, '담갔어요')).toHaveCount(0);
  await go(s, '내일 오전 10시로 옮기기');
  await expect(heading(s)).toHaveText('오후 9시 30분에 담가요');
});

test('when the time is up the grain is pressed, and a hard one soaks longer', async ({ page }) => {
  const s = await open(page, 'rice-soak');
  await go(s, '담갔어요');
  await expect(heading(s)).toHaveText('쌀알을 눌러 봐요', { timeout: 10_000 });
  await chip(s, /쌀알/, '가운데가 딱딱해요');
  await expect(heading(s)).toHaveText('1시간 더 담가요');
  await expect(heading(s)).toHaveText('쌀알을 눌러 봐요', { timeout: 5_000 });
  await chip(s, /쌀알/, '쉽게 부서져요');
  await go(s, '물이 다 빠졌어요');
  await expect(heading(s)).toHaveText('빻아도 돼요');
});

test('sour water means the rice is not milled', async ({ page }) => {
  const s = await open(page, 'rice-soak');
  await state(page, '오래 담금');
  await chip(s, /물이/, '시큼한 냄새가 나요');
  await expect(heading(s)).toHaveText('이 쌀은 빻지 않아요');
  await go(s, '따로 뒀어요');
  await expect(heading(s)).toHaveText('따로 뒀어요');
});

test('water is added little by little and stops at the end', async ({ page }) => {
  const s = await open(page, 'water-feel');
  await go(s, '100g을 줬어요');
  for (let i = 0; i < 3; i++) {
    await go(s, /^바로 부서져요/);
    await go(s, '20g을 주고 체에 쳤어요');
  }
  await go(s, /^바로 부서져요/);
  await expect(heading(s)).toHaveText('물을 그만 줘요');
  await expect(button(s, /체에 쳤어요/)).toHaveCount(0);
});

test('wet flour gets more flour, never less water', async ({ page }) => {
  const s = await open(page, 'water-feel');
  await go(s, '100g을 줬어요');
  await go(s, /^질어요/);
  await go(s, '100g을 섞었어요');
  await expect(s.getByText('쌀가루 1,100g').first()).toBeVisible();
  await go(s, /^잘 뭉쳐요/);
  await go(s, '오늘 물 100g 적기');
  await expect(s.getByText('쌀가루 1,100g에 물 100g')).toBeVisible();
});

test('a thick layer is cut down, and time starts only with even steam', async ({ page }) => {
  const s = await open(page, 'steamer-layers');
  await go(s, '깔았어요');
  await chip(s, /두께/, '6cm');
  await expect(heading(s)).toHaveText('켜가 너무 두꺼워요');
  await expect(button(s, '깔았어요')).toHaveCount(0);
  await go(s, '3cm로 덜어 내기');
  for (let i = 0; i < 4; i++) await go(s, '깔았어요');
  await go(s, '칼금을 냈어요');
  await chip(s, /김/, '한쪽만 올라와요');
  await expect(heading(s)).toHaveText('새는 틈을 막아요');
  await go(s, '틈을 막았어요');
  await chip(s, /김/, '고르게 올라와요');
  await expect(heading(s)).toHaveText('가운데를 찔러 봐요', { timeout: 10_000 });
  await chip(s, /젓가락/, '가루가 묻어요');
  await expect(heading(s)).toHaveText('가운데를 찔러 봐요', { timeout: 5_000 });
  await chip(s, /젓가락/, '깨끗해요');
  await go(s, '떡을 꺼냈어요');
  await expect(heading(s)).toHaveText('다 쪘어요');
});

test('a mal is read back in kg, and a different mal is chosen again in kg', async ({ page }) => {
  const s = await open(page, 'rice-measure');
  await expect(heading(s)).toHaveText('쌀 16kg이에요');
  await expect(button(s, '주문으로 보내기')).toHaveCount(0);
  await go(s, '손님께 되묻기');
  await go(s, '한 말이 달라요');
  await expect(s.getByText('손님은 두 말이라고 했어요').first()).toBeVisible();
  await go(s, '양 하나 늘리기');
  await go(s, '손님께 되묻기');
  await go(s, '맞아요');
  await expect(heading(s)).toHaveText('쌀 17kg으로 해요');
  await go(s, '주문으로 보내기');
  await expect(heading(s)).toHaveText('주문을 보냈어요');
});

test('rice brought in is weighed, and a large order is steamed in turns', async ({ page }) => {
  const s = await open(page, 'rice-measure');
  await chip(s, /^쌀/, '손님이 가져온 쌀');
  await go(s, '손님께 되묻기');
  await go(s, '맞아요');
  await expect(button(s, '주문으로 보내기')).toHaveCount(0);
  await go(s, '달았어요. 15.4kg');
  await expect(heading(s)).toHaveText('쌀 15.4kg으로 해요');
  await state(page, '한 번에 못 찜');
  await expect(s.getByText('한 번에 24kg까지 쪄요. 2번에 나눠 쪄요.')).toBeVisible();
  await state(page, '정한 kg 없음');
  await expect(button(s, '손님께 되묻기')).toHaveCount(0);
});

test('a short or hot pan cannot be cut, and older guests get small pieces first', async ({ page }) => {
  const s = await open(page, 'tteok-cut');
  await expect(heading(s)).toHaveText('6조각 모자라요');
  await expect(button(s, '이대로 자르기')).toHaveCount(0);
  await go(s, '세로 하나 늘리기');
  await expect(heading(s)).toHaveText('30조각이 나와요');
  await chip(s, /^떡/, '뜨거워요');
  await expect(button(s, '이대로 자르기')).toHaveCount(0);
  await chip(s, /^떡/, '식었어요');
  await chip(s, /드실 분/, '어르신이나 아이');
  await expect(heading(s)).toHaveText('더 작게 잘라요');
  await go(s, '작게 자르기');
  await expect(s.getByText(/한 조각 3×3cm/).first()).toBeVisible();
  await go(s, '이대로 자르기');
  await go(s, '맞아요');
  await go(s, '다 잘랐어요');
  await expect(button(s, '다음 판 자르기')).toBeVisible();
});

test('cake for later is frozen, hard is not spoiled, sour is thrown away', async ({ page }) => {
  const s = await open(page, 'tteok-keep');
  await chip(s, /언제/, '내일이나 그 뒤');
  await expect(heading(s)).toHaveText('나눠 싸서 얼려요');
  await chip(s, /언제/, '오늘');
  await chip(s, /지금 떡은/, '굳었어요');
  await expect(heading(s)).toHaveText('쪄서 드세요');
  await chip(s, /지금 떡은/, '쉰 냄새가 나요');
  await expect(button(s, '손님께 글 보내기')).toHaveCount(0);
  await expect(button(s, '버렸어요')).toBeVisible();
  await chip(s, /지금 떡은/, '말랑해요');
  await chip(s, /^떡/, '꿀떡');
  await expect(heading(s)).toHaveText('정한 때가 지났어요');
  await expect(button(s, '손님께 글 보내기')).toHaveCount(0);
});

test('a box with an unknown cake gets no label, and changing the cake gathers allergens again', async ({ page }) => {
  const s = await open(page, 'favor-box');
  for (const v of ['백설기', '송편', '약식', '수리취떡']) await chip(s, /담을 떡/, v);
  await expect(heading(s)).toHaveText('재료를 모르는 떡이 있어요');
  await expect(button(s, '다 담았어요')).toHaveCount(0);
  await expect(s.locator('.rc-tag')).toHaveCount(0);
  await go(s, '4번 칸 수리취떡 빼기');
  await go(s, '3번 칸 약식 빼기');
  await chip(s, /담을 떡/, '백설기');
  await chip(s, /담을 떡/, '백설기');
  await expect(s.getByText('알레르기 재료: 우유, 대두')).toBeVisible();
  await go(s, '여분 하나 늘리기');
  await expect(heading(s)).toHaveText('23상자를 담아요');
  await go(s, '다 담았어요');
  await expect(s.getByText('23상자, 민서 백일')).toBeVisible();
  await state(page, '때 없음');
  await expect(button(s, '다 담았어요')).toHaveCount(0);
});

test('choking: 119 first, five back blows then five thrusts, and babies get no belly thrusts', async ({ page }) => {
  const s = await open(page, 'choke-care');
  await go(s, '못 해요');
  await expect(s.getByRole('link', { name: '119에 전화하기' })).toBeVisible();
  await expect(heading(s)).toHaveText('등을 5번 두드려요');
  const beat = s.locator('.rc-beat');
  for (let i = 0; i < 5; i++) await beat.click();
  await expect(heading(s)).toHaveText('배를 5번 밀어 올려요');
  for (let i = 0; i < 5; i++) await beat.click();
  await expect(heading(s)).toHaveText('등을 5번 두드려요');
  await chip(s, /누구/, '돌이 안 된 아기');
  for (let i = 0; i < 5; i++) await beat.click();
  await expect(heading(s)).toHaveText('가슴을 5번 눌러요');
  await go(s, '의식을 잃었어요');
  await expect(heading(s)).toHaveText('가슴 압박을 시작해요');
  await expect(s.getByRole('link', { name: '119에 전화하기' })).toBeVisible();
});

test('a strong cough is left alone, and the page still works offline', async ({ page }) => {
  const s = await open(page, 'choke-care');
  await go(s, '할 수 있어요');
  await expect(heading(s)).toHaveText('계속 기침하게 둬요');
  await go(s, '나왔어요');
  await expect(heading(s)).toHaveText('병원에 가요');
  await state(page, '오프라인');
  await go(s, '못 해요');
  await expect(heading(s)).toHaveText('등을 5번 두드려요');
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
