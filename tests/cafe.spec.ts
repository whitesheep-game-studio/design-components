import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 카페 운영 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'espresso-dial drink-build drink-allergy opened-label machine-rinse cup-bring drink-handoff cold-brew'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();
const chip = (s: Stage, group: RegExp, v: string) => s.getByRole('group', { name: group }).getByRole('button', { name: v, exact: true }).click();

test('one change at a time, and a shot without a taste is not set', async ({ page }) => {
  const s = await open(page, 'espresso-dial');
  await go(s, '오늘 맞춤으로 정하기');
  await expect(s.getByText('맛을 보고 골라 주세요')).toBeVisible();
  await chip(s, /맛이/, '셔요');
  await expect(heading(s)).toHaveText('조금 더 곱게 갈아요');
  await expect(s.getByText('눈금 12에서 11로. 담는 양은 그대로 둬요').first()).toBeVisible();
  await go(s, '눈금을 바꾸고 다음 잔 뽑기');
  await expect(s.getByText('27초, 눈금 12, 셔요')).toBeVisible();
  await expect(s.getByLabel('걸린 때', { exact: true })).toHaveValue('');
  await chip(s, /맛이/, '딱 좋아요');
  await go(s, '오늘 맞춤으로 정하기');
  await expect(s.getByText('몇 초 걸렸는지 써 주세요')).toBeVisible();
  await s.getByLabel('걸린 때', { exact: true }).fill('33');
  await expect(s.getByText(/맛이 좋으면 정해도 돼요/).first()).toBeVisible();
  await go(s, '오늘 맞춤으로 정하기');
  await expect(heading(s)).toHaveText('오늘은 이대로 뽑아요');
  await state(page, '오래된 원두');
  await expect(s.getByText(/새 원두로 바꿔 보세요/)).toBeVisible();
});

test('what differs from the usual drink comes first and again in its step', async ({ page }) => {
  const s = await open(page, 'drink-build');
  const odd = s.getByRole('region', { name: '보통과 다른 것' });
  await expect(odd.getByRole('listitem')).toHaveCount(2);
  await expect(odd).toContainText('바닐라 시럽 8ml');
  await go(s, '바닐라 시럽 넣었어요');
  await expect(s.locator('[aria-current=step]')).toContainText('에스프레소');
  await expect(s.getByRole('button', { name: '에스프레소 넣었어요' })).toBeFocused();
  await go(s, '앞 단계로');
  for (const x of ['바닐라 시럽', '에스프레소', '얼음', '귀리 음료']) await go(s, `${x} 넣었어요`);
  await go(s, '내주는 자리로 보내기');
  await expect(heading(s)).toHaveText('내주는 자리로 보냈어요');
  await go(s, '다시 만들기');
  await expect(s.getByRole('button', { name: '처음부터 만들기' })).toBeDisabled();
  await chip(s, /까닭/, '쏟음');
  await go(s, '처음부터 만들기');
  await expect(s.locator('[aria-current=step]')).toContainText('바닐라 시럽');
  await state(page, '두 잔');
  await expect(s.getByText('2잔 모두 400ml')).toBeVisible();
  await state(page, '디카페인');
  await expect(s.getByText(/카페인이 조금 남아 있어요/)).toBeVisible();
  await state(page, '바뀐 것 없음');
  await expect(odd).toHaveCount(0);
});

test('an allergy needs every step, and no separate steam means saying no first', async ({ page }) => {
  const s = await open(page, 'drink-allergy');
  await chip(s, /손님 대답/, '알레르기예요');
  await go(s, '다 만들었어요');
  await expect(s.getByText('무엇을 못 먹는지 여쭤봐 주세요')).toBeVisible();
  await chip(s, /못 먹는 것/, '우유');
  await s.getByRole('checkbox', { name: /비누로/ }).check();
  await go(s, '다 만들었어요');
  await expect(s.getByText('아직 안 했어요')).toHaveCount(3);
  await expect(s.getByRole('checkbox', { name: /따로 둔 통/ })).toBeFocused();
  for (const x of [/따로 둔 통/, /따로 둔 잔/, /잔에 표시/]) await s.getByRole('checkbox', { name: x }).check();
  await expect(s.getByText(/조금 묻을 수 있어요/)).toBeVisible();
  await go(s, '다 만들었어요');
  await expect(heading(s)).toHaveText('따로 건네요');
  await state(page, '따로 둔 도구가 없음');
  await expect(heading(s)).toHaveText('스팀을 쓰는 음료는 못 만들어요');
  await expect(s.getByRole('button', { name: '다 만들었어요' })).toHaveCount(0);
  await go(s, '다른 음료로 바꾸기');
  await expect(heading(s)).toHaveText('다른 음료로 바꿔요');
});

test('the earlier date wins, and milk left out is thrown away', async ({ page }) => {
  const s = await open(page, 'opened-label');
  await go(s, '붙임표 뽑기');
  await expect(s.getByText('무엇을 열었는지 골라 주세요')).toBeVisible();
  await chip(s, /연 것/, '생크림');
  await expect(heading(s)).toHaveText('12월 30일 오후 10시까지 써요');
  await chip(s, /연 것/, '우유');
  await chip(s, /연 때/, '어제 저녁 6시');
  await expect(s.getByRole('group', { name: '붙임표' })).toContainText('12월 30일 오후 6시');
  await go(s, '붙임표 뽑기');
  await expect(heading(s)).toHaveText('붙임표를 뽑았어요');
  const use = s.getByRole('region', { name: '쓰고 있는 것' });
  await expect(use.getByRole('listitem')).toHaveCount(4);
  await go(s, '다른 것 열기');
  await expect(use.getByRole('listitem')).toHaveCount(4);
  await state(page, '정상');
  await go(s, '우유, 밖에 두 시간 넘게 뒀어요');
  await expect(heading(s)).toHaveText('우유부터 버려요');
  await go(s, '우유 버렸어요');
  await expect(use.getByRole('listitem')).toHaveCount(2);
  await go(s, '되돌리기');
  await expect(heading(s)).toHaveText('우유부터 버려요');
});

test('stopping half way warns about soap and starts again with rinsing', async ({ page }) => {
  const s = await open(page, 'machine-rinse');
  await go(s, '씻기 시작');
  await go(s, '한 번 했어요');
  await expect(s.getByText('세제 5번 가운데 1번 했어요')).toBeVisible();
  await go(s, '여기서 멈추기');
  await expect(heading(s)).toHaveText('커피를 뽑지 마세요');
  await go(s, '헹구기부터 하기');
  for (let i = 0; i < 5; i++) await go(s, '한 번 했어요');
  await go(s, '아직 갈색이에요');
  await expect(heading(s)).toHaveText('물이 갈색이면 한 번 더 씻어요');
  for (let i = 0; i < 10; i++) await go(s, '한 번 했어요');
  await go(s, '맑아요');
  await go(s, '버렸어요');
  await expect(heading(s)).toHaveText('다 씻었어요');
  await state(page, '못 씻는 머신');
  await expect(s.getByRole('button')).toHaveCount(0);
});

test('a cup that is too small asks before pouring less', async ({ page }) => {
  const s = await open(page, 'cup-bring');
  await go(s, '이 컵에 담기');
  await expect(s.getByText('컵 크기를 골라 주세요')).toBeVisible();
  await chip(s, /음료/, '아이스 라테 473ml');
  await chip(s, /컵/, '350ml');
  await expect(heading(s)).toHaveText('133ml가 넘쳐요');
  await go(s, '이 컵에 담기');
  await expect(s.getByText('손님께 여쭤보고 골라 주세요')).toBeVisible();
  await s.getByRole('radio', { name: /나머지는 가게 컵에/ }).check();
  await expect(heading(s)).toHaveText('두 컵에 나눠 담아요');
  await go(s, '이 컵에 담기');
  await expect(heading(s)).toHaveText('음료를 담을게요');
  await expect(s.getByText('4,800원')).toBeVisible();
  await state(page, '들어감');
  await s.getByLabel('다른 크기', { exact: true }).fill('380');
  await expect(heading(s)).toHaveText('다 들어가요');
  await s.getByRole('checkbox', { name: /뚜껑/ }).uncheck();
  await expect(heading(s)).toHaveText('25ml가 넘쳐요');
});

test('a drink is called by number, set aside, and made again without blame', async ({ page }) => {
  const s = await open(page, 'drink-handoff');
  await go(s, '36번 부르기');
  await expect(s.getByRole('group', { name: '손님 화면' })).toContainText('36번 구름');
  await go(s, '36번 다시 부르기');
  await go(s, '36번 옆에 옮겨 두기');
  await expect(heading(s)).toHaveText('36번 손님이 아직 안 오셨어요');
  await go(s, '36번 다른 분이 가져갔어요');
  await expect(heading(s)).toHaveText('36번을 다시 만들어요');
  await go(s, '36번 다시 만들었어요');
  await go(s, '36번 건넸어요');
  await expect(s.getByText('36번 구름')).toHaveCount(0);
  await go(s, '되돌리기');
  await expect(s.getByText('36번 구름')).toBeVisible();
  await expect(s.getByRole('button', { name: '37번 건넸어요' })).toHaveCount(0);
  await state(page, '실패');
  await go(s, '36번 부르기');
  await expect(s.getByRole('alert')).toBeVisible();
});

test('a batch is sold only after a person filtered it', async ({ page }) => {
  const s = await open(page, 'cold-brew');
  await state(page, '거를 때');
  await expect(heading(s)).toHaveText('나 통을 걸러요');
  await expect(s.getByRole('heading', { name: '나 통, 거를 때' })).toBeVisible();
  await go(s, '나 통 다 걸렀어요');
  await expect(s.getByRole('heading', { name: '나 통, 파는 중' })).toBeVisible();
  await go(s, '되돌리기');
  await expect(s.getByRole('heading', { name: '나 통, 거를 때' })).toBeVisible();
  await go(s, '다 통에 새로 담갔어요');
  await expect(s.getByText('다 통에 담갔어요. 내일 오전 8시 40분에 걸러요')).toBeVisible();
  await state(page, '때가 지남');
  await expect(heading(s)).toHaveText('가 통을 버려요');
  await go(s, '가 통 버렸어요');
  await expect(s.getByRole('heading', { name: '가 통, 빔' })).toBeVisible();
  await state(page, '온도가 높음');
  await expect(s.getByText(/팔아도 될지는 가게가 정해요/)).toBeVisible();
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
