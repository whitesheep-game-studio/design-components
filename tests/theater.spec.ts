import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 영화관·공연장 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'show-board hall-turnover seat-fault late-entry show-stop cue-sheet access-seating hall-clear'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();

test('halls that need hands come first, and one being cleaned can not open', async ({ page }) => {
  const s = await open(page, 'show-board');
  await expect(heading(s)).toHaveText('손이 필요한 관 2곳');
  await expect(s.locator('.th-halls > li', { hasText: '2관' }).getByRole('button')).toHaveCount(0);
  await go(s, '3관, 늦어진다고 알리기');
  await expect(s.getByText('손님에게 알렸어요', { exact: true })).toBeVisible();
  await go(s, '1관, 입장 시작하기');
  await expect(heading(s)).toHaveText('지금 손댈 관은 없어요');
  await expect(heading(s)).toBeFocused();
  await state(page, '멈춘 관 있음');
  await expect(s.locator('.th-halls > li').first()).toContainText('4관');
});

test('one thing not done asks to hold the doors', async ({ page }) => {
  const s = await open(page, 'hall-turnover');
  await expect(s.getByRole('button', { name: /모두 했/ })).toHaveCount(0);
  await go(s, '입장해도 된다고 알리기');
  await expect(s.getByText('했는지 골라 주세요')).toBeVisible();
  const pick = (t: string, v: string) => s.locator('.ph-pairs > li', { hasText: t }).getByRole('button', { name: v, exact: true }).click();
  await pick('자리와 바닥', '했어요');
  await pick('비상구 앞', '했어요');
  await pick('화면과 소리', '못 했어요');
  await go(s, '입장을 미뤄 달라고 알리기');
  await expect(s.getByLabel(/못 한 까닭/)).toBeFocused();
  await s.getByLabel(/못 한 까닭/).fill('소리가 안 나요');
  await s.getByLabel('무엇인가요?').fill('우산');
  await go(s, '물건 더하기');
  await expect(s.getByText('자리를 써 주세요')).toBeVisible();
  await s.getByLabel('어느 자리인가요?').fill('C열 3번');
  await go(s, '물건 더하기');
  await expect(s.getByText('우산, C열 3번')).toBeVisible();
  await go(s, '입장을 미뤄 달라고 알리기');
  await expect(heading(s)).toHaveText('입장을 미뤄 달라고 알렸어요');
});

test('every guest who has the broken seat gets another place', async ({ page }) => {
  const s = await open(page, 'seat-fault');
  await expect(s.getByRole('radio', { checked: true })).toHaveCount(0);
  await go(s, '막고 손님에게 알리기');
  await expect(s.getByText('고장 모양을 골라 주세요')).toBeVisible();
  await go(s, '젖었어요');
  await s.getByRole('radio', { name: /G열 11번/ }).check();
  await go(s, '막고 손님에게 알리기');
  await expect(s.getByText('자리를 하나 골라 주세요')).toBeVisible();
  await expect(s.getByText('일행과 두 자리 떨어져요. 값이 같아요')).toBeVisible();
  await s.getByRole('group', { name: /19:30/ }).getByRole('radio', { name: /입구에서/ }).check();
  await go(s, '막고 손님에게 알리기');
  await expect(heading(s)).toHaveText('F열 12번을 막았어요');
  await state(page, '산 손님 없음');
  await go(s, '이 자리 막기');
  await expect(heading(s)).toHaveText('F열 12번을 막았어요');
});

test('late guests wait until the stage manager says so', async ({ page }) => {
  const s = await open(page, 'late-entry');
  await expect(s.getByRole('button', { name: /들여보내기/ })).toHaveCount(0);
  await expect(s.getByText(/까닭|왜/)).toHaveCount(0);
  await go(s, '3명');
  await go(s, '기다리는 손님 더하기');
  await expect(s.getByRole('heading', { name: '기다리는 손님 5명' })).toBeVisible();
  await go(s, '무대 감독이 들어가도 된다고 했어요');
  await expect(heading(s)).toHaveText('지금 들어갈 수 있어요');
  await go(s, '2번째로 온 3명, 들여보내기');
  await expect(s.getByRole('heading', { name: '기다리는 손님 2명' })).toBeVisible();
  await state(page, '더 못 들어감');
  await expect(s.getByRole('button')).toHaveCount(0);
});

test('the audience is told before anything else is decided', async ({ page }) => {
  const s = await open(page, 'show-stop');
  await expect(s.getByRole('button', { name: /다시 시작하기|그만하기/ })).toHaveCount(0);
  await go(s, '손님에게 말했어요');
  await expect(s.getByText(/하나를 골라 주세요/)).toBeVisible();
  await go(s, '까닭을 몰라요');
  await expect(s.locator('.th-say')).toContainText('까닭은 아직 모릅니다');
  await go(s, '손님에게 말했어요');
  await go(s, '오늘은 그만하기');
  await expect(heading(s)).toHaveText('오늘 상영을 그만했어요');
  await expect(s.getByText('표 값을 돌려받거나 다른 회차로 바꿀 수 있어요')).toBeVisible();
  await state(page, '연기나 불');
  await expect(s.getByRole('button', { name: /119에 전화하기/ })).toBeVisible();
  await expect(s.getByRole('button', { name: '손님에게 말했어요' })).toHaveCount(0);
});

test('a cue is called only after standby, and a skipped one stays skipped', async ({ page }) => {
  const s = await open(page, 'cue-sheet');
  await expect(s.getByRole('button', { name: /시작!/ })).toHaveCount(0);
  await go(s, '41번, 준비');
  await expect(s.getByText('아직 대답이 없는 팀: 조명')).toBeVisible();
  await expect(s.getByRole('button', { name: '41번, 시작!' })).toBeFocused();
  await go(s, '조명 대답함');
  await go(s, '41번, 시작!');
  await go(s, '건너뛰기');
  await expect(s.getByRole('listitem').filter({ hasText: '42번' })).toContainText('건너뜀');
  await go(s, '43번, 준비');
  await go(s, '모두 멈추기');
  await expect(s.getByRole('button', { name: /시작!/ })).toHaveCount(0);
  await go(s, '다시 43번 준비부터');
  await expect(s.getByRole('button', { name: '43번, 준비' })).toBeVisible();
});

test('needs are asked, not reasons, and what a seat lacks is said', async ({ page }) => {
  const s = await open(page, 'access-seating');
  await expect(s.getByText(/장애|진단/)).toHaveCount(0);
  await go(s, '이 자리 잡기');
  await expect(s.getByText('하나라도 골라 주세요')).toBeVisible();
  await go(s, '휠체어에 탄 채 보기');
  await expect(heading(s)).toHaveText('모두 맞는 자리 1곳');
  await go(s, '소리로 듣는 설명');
  await expect(heading(s)).toHaveText('모두 맞는 자리가 없어요');
  await go(s, '이 자리 잡기');
  await expect(s.getByText('자리를 골라 주세요')).toBeVisible();
  await s.getByRole('radio', { name: /H열 휠체어/ }).check();
  await go(s, '이 자리 잡기');
  await expect(heading(s)).toHaveText('자리를 잡았어요');
  await expect(s.getByText('이 자리에서 안 되는 것: 소리로 듣는 설명')).toBeVisible();
});

test('119 comes first, and an unseen place is never called empty', async ({ page }) => {
  const s = await open(page, 'hall-clear');
  await expect(s.getByRole('group')).toHaveCount(0);
  await s.getByRole('button', { name: /119에 전화하기/ }).click();
  await expect(s.getByText(/전화를 눌렀어요/)).toBeVisible();
  await go(s, '소방대에 전할 말 보기');
  await expect(s.getByText('눈으로 본 대로 골라 주세요')).toBeVisible();
  const pick = (z: string, v: string) => s.getByRole('group', { name: z }).getByRole('button', { name: v }).click();
  await pick('앞쪽 자리', '비었어요');
  await pick('뒤쪽 자리', '사람이 있어요');
  await pick('영사실', '못 봤어요');
  await pick('화장실', '비었어요');
  await go(s, '소방대에 전할 말 보기');
  await expect(s.getByLabel('누가 어디에 있나요?')).toBeFocused();
  await s.getByLabel('누가 어디에 있나요?').fill('K열 끝 한 분');
  await go(s, '소방대에 전할 말 보기');
  await expect(s.locator('dd', { hasText: 'K열 끝 한 분' })).toBeVisible();
  await expect(s.locator('dd', { hasText: '영사실' })).toBeVisible();
  await expect(s.getByText(/모두 나갔|안전/)).toHaveCount(0);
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
