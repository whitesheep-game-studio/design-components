import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 헬스장 운영 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'exercise-screen session-count membership-pause membership-refund machine-out body-compare effort-check locker-clear'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();
const chip = (s: Stage, group: RegExp, v: string) => s.getByRole('group', { name: group }).getByRole('button', { name: v, exact: true }).click();

test('no result before every answer, and the coach never gets the answers', async ({ page }) => {
  const s = await open(page, 'exercise-screen');
  const all = s.getByRole('group');
  await expect(s.getByRole('button', { pressed: true })).toHaveCount(0);
  await go(s, '선생님께 알리기');
  await expect(s.getByText('네와 아니요 가운데 골라 주세요')).toHaveCount(5);
  await expect(all.first().getByRole('button').first()).toBeFocused();
  for (let i = 0; i < 4; i++) await all.nth(i).getByRole('button', { name: i === 1 ? '네' : '아니요', exact: true }).click();
  await expect(heading(s)).toHaveText('1가지 남았어요');
  await all.nth(4).getByRole('button', { name: '아니요', exact: true }).click();
  await expect(heading(s)).toHaveText('의사께 먼저 여쭤봐요');
  await expect(s.getByText('그동안 할 수 있어요')).toBeVisible();
  await go(s, '선생님께 알리기');
  await expect(heading(s)).toHaveText('선생님께 알렸어요');
  await expect(heading(s)).toBeFocused();
  await expect(s.getByText(/가슴/)).toHaveCount(0);
});

test('a session is taken off only after the member says so', async ({ page }) => {
  const s = await open(page, 'session-count');
  await expect(s.getByText('남은 것 13번')).toBeVisible();
  await go(s, '맞아요');
  await expect(heading(s)).toHaveText('이제 12번 남았어요');
  await go(s, '잘못 눌렀어요');
  await expect(s.getByText('남은 것 13번')).toBeVisible();
  await go(s, '아니에요');
  await expect(heading(s)).toHaveText('빼지 않았어요');
  await expect(s.getByText('남은 것 13번')).toBeVisible();
  await state(page, '늦게 취소함');
  await go(s, '사정을 말할래요');
  await expect(s.getByText('남은 것 13번')).toBeVisible();
  await state(page, '실패');
  await go(s, '맞아요');
  await expect(s.getByText(/횟수는 빠지지 않았어요/)).toBeVisible();
  await expect(s.getByText('남은 것 13번')).toBeVisible();
});

test('the end moves by the days of rest, and coming back early gives days back', async ({ page }) => {
  const s = await open(page, 'membership-pause');
  await go(s, '이대로 쉬기');
  await expect(s.getByText('45일 안에서 골라 주세요')).toBeVisible();
  await chip(s, /쉬는 길이/, '60일');
  await expect(heading(s)).toHaveText('15일이 넘어요');
  await chip(s, /쉬는 길이/, '30일');
  await expect(heading(s)).toHaveText('끝나는 날이 9월 30일이 돼요');
  await s.getByLabel('쉬기 시작하는 날', { exact: true }).fill('2026-12-28');
  await go(s, '이대로 쉬기');
  await expect(s.getByText('내일이나 그 뒤로 골라 주세요')).toBeVisible();
  await s.getByLabel('쉬기 시작하는 날', { exact: true }).fill('2027-01-04');
  await go(s, '이대로 쉬기');
  await expect(heading(s)).toHaveText('쉬기로 했어요');
  await expect(s.getByText(/1월 4일부터 2월 2일까지/)).toBeVisible();
  await state(page, '쉬는 중');
  await go(s, '오늘 돌아오기');
  await expect(s.getByText('37일')).toBeVisible();
  await expect(s.getByText(/2027년 9월 8일이에요/)).toBeVisible();
});

test('the money back is shown first, and a closing gym adds the fee', async ({ page }) => {
  const s = await open(page, 'membership-refund');
  await expect(heading(s)).toHaveText('344,384원을 돌려받아요');
  await expect(s.getByRole('textbox')).toHaveCount(0);
  await go(s, '그만두기');
  await expect(heading(s)).toHaveText('이대로 그만둘까요?');
  await go(s, '그만두기 신청');
  await expect(heading(s)).toHaveText('그만두기를 신청했어요');
  await state(page, '횟수로 산 것');
  await expect(heading(s)).toHaveText('550,000원을 돌려받아요');
  await state(page, '아직 시작 전');
  await expect(heading(s)).toHaveText('540,000원을 돌려받아요');
  await state(page, '센터가 문을 닫음');
  await expect(heading(s)).toHaveText('464,384원을 돌려받아요');
  await expect(s.getByText('위약금 더하기')).toBeVisible();
});

test('a machine is not stopped or opened before the checks are done', async ({ page }) => {
  const s = await open(page, 'machine-out');
  await go(s, '멈췄다고 알리기');
  await expect(s.getByText('하나 골라 주세요')).toBeVisible();
  await chip(s, /이상한 곳/, '소리가 나요');
  await go(s, '멈췄다고 알리기');
  await expect(s.getByText('하고 나서 눌러 주세요')).toHaveCount(2);
  await expect(s.getByRole('checkbox').first()).toBeFocused();
  for (const x of await s.getByRole('checkbox').all()) await x.check();
  await go(s, '멈췄다고 알리기');
  const sign = s.getByRole('article', { name: '붙일 표지' });
  await expect(sign).toContainText('소리가 나요');
  await expect(sign).toContainText('아직 몰라요');
  await chip(s, /대신 쓸/, '1층 덤벨 자리');
  await expect(sign).toContainText('1층 덤벨 자리');
  await go(s, '고쳤어요');
  await go(s, '다시 열기');
  await expect(heading(s)).toHaveText('열기 전에 써 봐요');
  await go(s, '아직 이상해요');
  await expect(heading(s)).toHaveText('멈춘 채로 둬요');
  await go(s, '고쳤어요');
  for (const x of await s.getByRole('checkbox').all()) await x.check();
  await go(s, '다시 열기');
  await expect(heading(s)).toHaveText('다시 쓸 수 있어요');
});

test('a change inside the sway is almost the same, and numbers can be hidden', async ({ page }) => {
  const s = await open(page, 'body-compare');
  await expect(heading(s)).toHaveText('지난번과 거의 같아요');
  await state(page, '달라짐');
  await expect(heading(s)).toHaveText('체지방 숫자가 달라졌어요');
  await state(page, '재는 때가 다름');
  await expect(s.getByRole('img')).toHaveCount(0);
  await state(page, '정상');
  await s.getByRole('switch', { name: /숫자 가리기/ }).check();
  await expect(s.getByText(/24\.|25\./)).toHaveCount(0);
  await go(s, '회원께 보내기');
  await expect(s.getByText('숫자는 가린 채로 갔어요')).toBeVisible();
  await expect(s.getByText(/늘었|줄었|좋아|나빠/)).toHaveCount(0);
});

test('hard and hurt are asked apart, and stopping is always there', async ({ page }) => {
  const s = await open(page, 'effort-check');
  await go(s, '다음 세트로');
  await expect(s.getByText('하나 골라 주세요')).toBeVisible();
  await chip(s, /더 할 수/, '5번 넘게 더');
  await expect(heading(s)).toHaveText('몇 번 더 할 수 있었나요?');
  await chip(s, /아픈 곳/, '없어요');
  await expect(heading(s)).toHaveText('45kg으로 올려 봐도 돼요');
  await go(s, '다음 세트로');
  await expect(s.getByText('다리 밀기 45kg, 10번씩, 2세트')).toBeVisible();
  await chip(s, /아픈 곳/, '관절이나 허리');
  await expect(heading(s)).toHaveText('여기서 멈춰요');
  await expect(s.getByRole('button', { name: '다음 세트로' })).toHaveCount(0);
  await go(s, '오늘은 끝내기');
  await expect(heading(s)).toHaveText('오늘은 여기까지 해요');
  await state(page, '처음 온 날');
  await expect(heading(s)).toHaveText('40kg 그대로 해요');
  await state(page, '가슴이 아픔');
  await expect(s.getByRole('link', { name: '119에 전화하기' })).toHaveAttribute('href', 'tel:119');
  await state(page, '다음 날');
  await chip(s, /어제 운동한/, '조금 뻐근해요');
  await expect(heading(s)).toHaveText('오늘은 쉬엄쉬엄해요');
  await chip(s, /어제 운동한/, '힘이 없고 지쳐요');
  await expect(heading(s)).toHaveText('기다리지 말고 병원에 가요');
});

test('a locker is told first and opened by two', async ({ page }) => {
  const s = await open(page, 'locker-clear');
  await expect(s.getByRole('button', { name: /둘이 열기/ })).toHaveCount(1);
  await go(s, '41번 알리기');
  await expect(s.getByText('1월 11일부터 열 수 있어요')).toBeVisible();
  await go(s, '8번 더 쓰기로 함');
  await expect(s.getByRole('button', { name: '되돌리기' })).toBeFocused();
  await go(s, '되돌리기');
  await expect(s.getByRole('listitem')).toHaveCount(3);
  await go(s, '27번 둘이 열기');
  await chip(s, /여는 두/, '김하늘');
  await go(s, '봉투에 담고 적기');
  await expect(s.getByText('두 사람을 골라 주세요')).toBeVisible();
  await chip(s, /여는 두/, '박서연');
  await chip(s, /나온 물건/, '약');
  await expect(s.getByText(/따로 두고 오늘 다시 알려요/)).toBeVisible();
  await go(s, '봉투에 담고 적기');
  await expect(heading(s)).toHaveText('27번 물건을 맡아 뒀어요');
  await expect(s.getByText(/2027년 3월 28일까지/)).toBeVisible();
  await go(s, '돌려드렸어요');
  await go(s, '목록 보기');
  await expect(s.getByRole('listitem')).toHaveCount(2);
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
