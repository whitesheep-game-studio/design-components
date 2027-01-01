import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 푸드트럭 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'gas-swap engine-place plug-sum tank-pair oil-ride truck-round line-cut spot-ok'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();
const chip = (s: Stage, group: RegExp, v: string) => s.getByRole('group', { name: group }).getByRole('button', { name: v, exact: true }).click();
const tick = (s: Stage, name: string) => s.getByRole('checkbox', { name, exact: true }).check();
const button = (s: Stage, name: string | RegExp) => s.getByRole('button', { name });

const said = (s: Stage, text: string) => expect(s.getByText(text, { exact: true }).first()).toBeVisible();

const more = async (s: Stage, name: RegExp, n: number) => { for (let i = 0; i < n; i++) await s.getByRole('button', { name }).click(); };

test('a second leak ends it, and a smell ends it at once', async ({ page }) => {
  const s = await open(page, 'gas-swap');
  await expect(button(s, '새 통을 이었어요')).toBeDisabled();
  for (const x of ['불을 모두 껐어요', '빈 통의 밸브를 잠갔어요', '새 통을 세워서 묶었어요']) await tick(s, x);
  await go(s, '새 통을 이었어요');
  await go(s, '거품이 커져요');
  await expect(heading(s)).toHaveText('밸브를 잠그고 다시 조여요');
  await go(s, '조이고 다시 발랐어요');
  await go(s, '거품이 커져요');
  await expect(heading(s)).toHaveText('쓰지 말고 가스 가게를 불러요');
  await go(s, '가스 냄새가 나요');
  await expect(heading(s)).toHaveText('모두 내리고 멀리 가요');
  await expect(s.getByRole('button')).toHaveText(['처음부터 보기']);
});

test('the engine needs distance, an open side and a rest', async ({ page }) => {
  const s = await open(page, 'engine-place');
  await more(s, /늘리기/, 3);
  await expect(heading(s)).toHaveText('연기가 사람 쪽으로 가요');
  await expect(button(s, '발전기 켜기')).toBeDisabled();
  await chip(s, /배기구 방향/, '빈 쪽');
  await go(s, '발전기 켜기');
  await go(s, '끄고 기름을 넣을래요');
  await more(s, /늘리기/, 2);
  await expect(heading(s)).toHaveText('5분 더 식혀요');
  await expect(button(s, '넣고 다시 켰어요')).toBeDisabled();
  await more(s, /늘리기/, 1);
  await go(s, '넣고 다시 켰어요');
  await go(s, '어지럽대요');
  await expect(heading(s)).toHaveText('바깥 공기로 데리고 나가요');
  await expect(s.getByRole('button')).toHaveText(['자리 다시 잡기']);
});

test('the sum stops the third machine, and the fridge stays in', async ({ page }) => {
  const s = await open(page, 'plug-sum');
  await chip(s, /꽂을 것/, '튀김기');
  await expect(heading(s)).toHaveText('200W 더 쓸 수 있어요');
  await chip(s, /꽂을 것/, '커피 기계');
  await expect(heading(s)).toHaveText('한꺼번에 켜지 못해요');
  await said(s, '튀김기, 끄고 나서 다른 것을 켜요');
  await expect(button(s, '이대로 켜기')).toBeDisabled();
  await chip(s, /꽂을 것/, '튀김기');
  await chip(s, /꽂을 것/, '냉장고');
  await expect(heading(s)).toHaveText('냉장고부터 꽂아요');
  await chip(s, /꽂을 것/, '냉장고');
  await go(s, '이대로 켜기');
  await go(s, '전기가 끊겼어요');
  await go(s, '모두 뽑았어요');
  await expect(heading(s)).toHaveText('2100W 더 쓸 수 있어요');
});

test('water for hands is kept, and waste never goes to the street', async ({ page }) => {
  const s = await open(page, 'tank-pair');
  await more(s, /쓰고 적기/, 2);
  await expect(heading(s)).toHaveText('음식을 멈추고 물을 채워요');
  await expect(button(s, '10L 쓰고 적기')).toBeDisabled();
  await go(s, '물 채우기');
  await go(s, '가득 채웠어요');
  await more(s, /쓰고 적기/, 1);
  await expect(heading(s)).toHaveText('물 쓰기를 멈춰요');
  await go(s, '버린 물 비우기');
  await go(s, '길가 빗물받이');
  await expect(heading(s)).toHaveText('빗물받이에 버리지 않아요');
  await go(s, '오수 받는 곳에 비웠어요');
  await said(s, '40L 더 쓸 수 있어요');
});

test('the truck waits for the oil, and a fire gets no water', async ({ page }) => {
  const s = await open(page, 'oil-ride');
  await expect(button(s, '뚜껑 덮기')).toBeDisabled();
  await go(s, '지금 가야 해요');
  await expect(s.getByRole('button')).toHaveText(['말하고 더 식힐게요']);
  await go(s, '말하고 더 식힐게요');
  await more(s, /줄이기/, 6);
  await go(s, '뚜껑 덮기');
  await go(s, '안 열려요');
  await expect(heading(s)).toHaveText('이제 움직여요');
  await go(s, '처음부터 보기');
  await go(s, '불이 붙었어요');
  await expect(heading(s)).toHaveText('물을 뿌리지 않아요');
  await go(s, '뚜껑으로 덮었어요');
  await go(s, '불이 커져요');
  await expect(heading(s)).toHaveText('모두 내려요');
});

test('every spot is done before the road, and a low road is refused', async ({ page }) => {
  const s = await open(page, 'truck-round');
  await go(s, '네, 봤어요');
  await go(s, '아직이에요');
  await expect(heading(s)).toHaveText('내리고 고리를 걸어요');
  await expect(s.getByRole('button')).toHaveText(['이제 했어요']);
  await go(s, '이제 했어요');
  for (let i = 0; i < 3; i++) await go(s, '네, 봤어요');
  await expect(heading(s)).toHaveText('이 길로는 못 가요');
  await more(s, /늘리기/, 2);
  await expect(button(s, '나서기')).toBeDisabled();
  await more(s, /늘리기/, 1);
  await go(s, '나서기');
  await expect(heading(s)).toHaveText('천천히 나서요');
});

test('the line is cut by what is left for each', async ({ page }) => {
  const s = await open(page, 'line-cut');
  await expect(heading(s)).toHaveText('8번째 분까지 드려요');
  await chip(s, /한 사람에/, '두 개까지');
  await expect(heading(s)).toHaveText('4번째 분까지 드려요');
  await chip(s, /한 사람에/, '하나씩');
  await more(s, /늘리기/, 4);
  await expect(heading(s)).toHaveText('줄 선 분 모두 드려요');
  await more(s, /줄이기/, 1);
  await go(s, '뒤에 계신 분께 말했어요');
  await go(s, '팻말을 세웠어요');
  await expect(heading(s)).toHaveText('새로 서는 분께 바로 말해요');
  await go(s, '다 팔았어요');
  await expect(heading(s)).toHaveText('줄 선 분께 먼저 말해요');
});

test('an open roadside is refused, and a friend’s land needs a paper', async ({ page }) => {
  const s = await open(page, 'spot-ok');
  await go(s, '그냥 빈 길가');
  await expect(s.getByRole('button')).toHaveText(['다른 자리 보기']);
  await go(s, '다른 자리 보기');
  await go(s, '아는 사람 땅');
  await expect(heading(s)).toHaveText('구청에 자리를 신청해요');
  await go(s, '지정을 받았어요');
  await expect(button(s, '자리에 대기')).toBeDisabled();
  for (const x of ['날짜와 시간이 오늘이에요', '자리 번호가 같아요', '영업 신고증을 실었어요']) await tick(s, x);
  await go(s, '자리에 대기');
  await expect(button(s, '여기에 세우기')).toBeDisabled();
  await more(s, /늘리기/, 2);
  await go(s, '여기에 세우기');
  await go(s, '옮겨 달래요');
  await expect(heading(s)).toHaveText('다투지 않고 서류를 보여요');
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
