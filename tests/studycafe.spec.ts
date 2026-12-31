import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 스터디카페 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'zone-guide hush-note away-seat pass-hours air-turn unstaffed-hours door-stuck print-help'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();
const chip = (s: Stage, group: RegExp, v: string) => s.getByRole('group', { name: group }).getByRole('button', { name: v, exact: true }).click();
const button = (s: Stage, name: string | RegExp) => s.getByRole('button', { name });

test('a guest is only sent where every task is fine, even when it is full', async ({ page }) => {
  const s = await open(page, 'zone-guide');
  await chip(s, /할 일/, '자판 치기');
  await expect(heading(s)).toHaveText('자판 구역');
  await chip(s, /할 일/, '통화');
  await expect(heading(s)).toHaveText('이야기방');
  await go(s, '이야기방으로 안내했어요');
  await expect(heading(s)).toHaveText('이야기방으로 안내했어요');
  await chip(s, /할 일/, '통화');
  await go(s, '이야기방으로 안내했어요');
  await expect(heading(s)).toHaveText('이야기방으로 안내했어요');
  await chip(s, /할 일/, '통화');
  await expect(heading(s)).toHaveText('이야기방이 꽉 찼어요');
  await expect(button(s, /안내했어요/)).toHaveCount(0);
  await chip(s, /할 일/, '먹기');
  await expect(heading(s)).toHaveText('모두 되는 구역이 없어요');
  await chip(s, /할 일/, '소리 안 나는 공부');
  await expect(heading(s)).toHaveText('조용한 방');
});

test('a note is placed only for a sound that was heard, and never twice', async ({ page }) => {
  const s = await open(page, 'hush-note');
  await chip(s, /들은 소리/, '이야기 소리');
  await expect(s.locator('.sc-note')).toHaveCount(0);
  await go(s, '안 들려요');
  await expect(heading(s)).toHaveText('쪽지를 놓지 않아요');
  await go(s, '다른 소리 적기');
  await chip(s, /들은 소리/, '이야기 소리');
  await go(s, '들려요');
  await go(s, '놓았어요');
  await go(s, '또 들려요');
  await expect(heading(s)).toHaveText('이야기방으로 옮기면 어떨까요?');
  await expect(button(s, '놓았어요')).toHaveCount(0);
});

test('a sound of being unwell gets a question, not a note', async ({ page }) => {
  const s = await open(page, 'hush-note');
  await chip(s, /들은 소리/, '기침이나 울음');
  await expect(heading(s)).toHaveText('괜찮은지 물어봐요');
  await expect(s.locator('.sc-note')).toHaveCount(0);
});

test('things are moved only after a note, the wait and a second person', async ({ page }) => {
  const s = await open(page, 'away-seat');
  await expect(button(s, '짐 옮기기')).toHaveCount(0);
  await go(s, '쪽지를 놓았어요');
  for (let i = 0; i < 5; i++) await go(s, '쪽지 놓고 지난 시간 늘리기');
  await expect(heading(s)).toHaveText('5분 더 기다려요');
  await expect(button(s, '짐 옮기기')).toHaveCount(0);
  await go(s, '쪽지 놓고 지난 시간 늘리기');
  await go(s, '짐 옮기기');
  await chip(s, /겉에서 본 것/, '열쇠나 지갑');
  await expect(s.getByText('급히 찾을 수 있어요. 손님에게 먼저 연락해요.')).toBeVisible();
  await chip(s, /맡아 둘 곳/, '계산대 뒤');
  await expect(button(s, '맡았다고 적기')).toHaveCount(0);
  await s.getByRole('checkbox', { name: /둘이서 함께/ }).check();
  await go(s, '맡았다고 적기');
  await expect(heading(s)).toHaveText('계산대 뒤에 맡았어요');
});

test('a seat with paid time left is never cleared', async ({ page }) => {
  const s = await open(page, 'away-seat');
  await state(page, '산 시간 남음');
  await expect(heading(s)).toHaveText('아직 그 손님 자리예요');
  await expect(button(s, '쪽지를 놓았어요')).toHaveCount(0);
});

test('hours are given back once, shown first, and can be undone', async ({ page }) => {
  const s = await open(page, 'pass-hours');
  await expect(button(s, '돌려주기')).toHaveCount(0);
  await chip(s, /못 쓴 까닭/, '전기가 나갔어요');
  for (let i = 0; i < 18; i++) await go(s, '돌려줄 시간 늘리기');
  await expect(button(s, '돌려줄 시간 늘리기')).toBeDisabled();
  await expect(s.locator('.sc-turn p').last()).toContainText('31시간 20분');
  await go(s, '돌려주기');
  await expect(s.getByText('남은 시간 31시간 20분', { exact: true })).toBeVisible();
  await go(s, '시간 다시 보기');
  await chip(s, /못 쓴 까닭/, '전기가 나갔어요');
  await expect(heading(s)).toHaveText('이미 돌려준 시간이에요');
});

test('undo brings the old hours back, and a refund goes to the owner', async ({ page }) => {
  const s = await open(page, 'pass-hours');
  await chip(s, /못 쓴 까닭/, '문이 안 열렸어요');
  await go(s, '돌려줄 시간 늘리기');
  await go(s, '돌려주기');
  await go(s, '되돌리기');
  await expect(s.getByText('남은 시간 28시간 20분', { exact: true })).toBeVisible();
  await go(s, '시간 다시 보기');
  await go(s, '환불을 물어요');
  await expect(heading(s)).toHaveText('사장님께 넘길게요');
});

test('the air is not called good before it is measured again', async ({ page }) => {
  const s = await open(page, 'air-turn');
  await expect(heading(s)).toHaveText('창을 10분 열어요');
  await go(s, '열었어요');
  await expect(heading(s)).toHaveText('10분 뒤에 다시 재요');
  await go(s, '다시 쟀어요');
  await expect(heading(s)).toHaveText('이제 닫아도 돼요');
  await go(s, '닫았어요');
  await expect(heading(s)).toHaveText('문을 열고 환기 장치를 세게 틀어요');
  await go(s, /^쉬는 곳/);
  await go(s, '바깥 공기가 나빠요');
  await expect(heading(s)).toHaveText('창은 닫고 환기 장치를 세게 틀어요');
});

test('smoke comes first and goes to 119 before anyone looks at a camera', async ({ page }) => {
  const s = await open(page, 'unstaffed-hours');
  await expect(heading(s)).toHaveText('지금 말을 걸어요');
  await state(page, '연기');
  await expect(heading(s)).toHaveText('119에 먼저 알려요');
  await expect(s.getByRole('link', { name: '119에 전화' })).toBeVisible();
  await expect(s.getByRole('group', { name: '갈 사람' })).toHaveCount(0);
  await go(s, '알리고 나가라고 방송했어요');
  await expect(s.getByRole('group', { name: '갈 사람' })).toBeVisible();
});

test('an alert passes to the next person and ends only with what was seen', async ({ page }) => {
  const s = await open(page, 'unstaffed-hours');
  await go(s, '말을 걸었어요');
  await go(s, /^첫째 당번/);
  await expect(heading(s)).toHaveText('첫째 당번이 가고 있어요');
  await go(s, '받지 않아요');
  await expect(heading(s)).toHaveText('둘째 당번이 가고 있어요');
  await go(s, '도착했대요');
  await chip(s, /본 것/, '괜찮았어요');
  await expect(s.getByText('물이 새요, 쉬는 곳 싱크대', { exact: true })).toBeVisible();
});

test('a person who is stuck inside is asked about danger first', async ({ page }) => {
  const s = await open(page, 'door-stuck');
  await go(s, '안에서 못 나가요');
  await go(s, '있어요');
  await expect(heading(s)).toHaveText('119에 전화하고 다른 문으로 나가요');
  await expect(s.getByRole('link', { name: '119에 전화' })).toBeVisible();
});

test('a remote press is not an open door, and three failures lead to 119', async ({ page }) => {
  const s = await open(page, 'door-stuck');
  await go(s, '안에서 못 나가요');
  await go(s, '없어요');
  await go(s, '안 열려요');
  await expect(button(s, '열렸대요')).toHaveCount(0);
  await go(s, '문 풀기');
  await expect(heading(s)).toHaveText('열렸는지 손님에게 물어요');
  await go(s, '안 열려요');
  await go(s, '안 열려요');
  await expect(heading(s)).toHaveText('더 기다리지 않아요');
  await go(s, '모두 나왔어요');
  await expect(button(s, '고치는 곳에 알리기')).toHaveCount(0);
  await s.getByRole('checkbox', { name: /안에서 손으로 열려요/ }).check();
  await go(s, '고치는 곳에 알리기');
  await expect(heading(s)).toHaveText('고치는 곳에 알렸어요');
});

test('torn paper is pieced together before a test, and the hot part waits', async ({ page }) => {
  const s = await open(page, 'print-help');
  await go(s, '없어요');
  await go(s, '없어요');
  await expect(heading(s)).toHaveText('식을 때까지 기다려요');
  await go(s, '식었어요');
  await go(s, '걸려 있어요');
  await go(s, '찢어졌어요');
  await expect(button(s, '시험하기')).toBeDisabled();
  await s.getByRole('checkbox', { name: /조각을 맞춰 보니/ }).check();
  await go(s, '시험하기');
  await go(s, '또 걸려요');
  await expect(heading(s)).toHaveText('정비하는 곳에 맡겨요');
});

test('waiting documents show a number, and wiping them says others lose theirs', async ({ page }) => {
  const s = await open(page, 'print-help');
  await go(s, '기다리는 문서 3개');
  await expect(button(s, '모두 지우기')).toBeDisabled();
  await s.getByRole('checkbox', { name: /다른 손님 것도/ }).check();
  await go(s, '모두 지우기');
  await expect(heading(s)).toHaveText('기다리던 문서를 지웠어요');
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
