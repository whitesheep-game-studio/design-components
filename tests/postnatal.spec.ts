import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 산후조리원 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'baby-match formula-cool back-sleep baby-warm visitor-wash sick-apart pad-hour mood-ask'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();
const chip = (s: Stage, group: RegExp, v: string) => s.getByRole('group', { name: group }).getByRole('button', { name: v, exact: true }).click();
const tick = (s: Stage, name: string) => s.getByRole('checkbox', { name, exact: true }).check();
const button = (s: Stage, name: string | RegExp) => s.getByRole('button', { name });

const more = async (s: Stage, name: RegExp, n: number) => { for (let i = 0; i < n; i++) await s.getByRole('button', { name }).click(); };

test('a baby is handed over only when both numbers are the same', async ({ page }) => {
  const s = await open(page, 'baby-match');
  await expect(button(s, '아기 안겨 드리기')).toBeDisabled();
  await chip(s, /아기 발찌 번호/, '0321');
  await expect(heading(s)).toHaveText('아기를 건네지 않아요');
  await expect(s.getByRole('button')).toHaveText(['책임자와 다시 볼게요']);
  await go(s, '책임자와 다시 볼게요');
  await expect(button(s, '아기 안겨 드리기')).toBeDisabled();
  await go(s, '발찌가 없어요');
  await expect(heading(s)).toHaveText('혼자 새로 채우지 않아요');
  await go(s, '둘이 보고 채웠어요');
  await chip(s, /아기 발찌 번호/, '0312');
  await go(s, '아기 안겨 드리기');
  await expect(heading(s)).toHaveText('졸리시면 바로 부르시라고 해요');
});

test('cooled water is boiled again, and what is left is thrown away', async ({ page }) => {
  const s = await open(page, 'formula-cool');
  await expect(heading(s)).toHaveText('물 온도를 재요');
  await expect(s).toContainText('안 잼');
  await expect(button(s, '분유를 탔어요')).toBeDisabled();
  await more(s, /늘리기/, 1);
  await more(s, /줄이기/, 5);
  await expect(heading(s)).toHaveText('물을 다시 끓여요');
  await expect(s.getByRole('button')).toHaveText(['다시 끓였어요']);
  await go(s, '다시 끓였어요');
  await expect(heading(s)).toHaveText('물 온도를 재요');
  await expect(button(s, '분유를 탔어요')).toBeDisabled();
  await more(s, /늘리기/, 1);
  await go(s, '분유를 탔어요');
  await expect(heading(s)).toHaveText('분유 온도를 재요');
  await expect(button(s, '먹이기 시작하기')).toBeDisabled();
  await more(s, /늘리기/, 1);
  await expect(heading(s)).toHaveText('20도 더 식혀요');
  await expect(button(s, '먹이기 시작하기')).toBeDisabled();
  await more(s, /줄이기/, 4);
  await go(s, '먹이기 시작하기');
  await more(s, /늘리기/, 6);
  await expect(heading(s)).toHaveText('남은 분유는 버려요');
  await expect(s.getByRole('button')).toHaveText(['버렸어요']);
});

test('the bed is cleared first, and no breath means a call at once', async ({ page }) => {
  const s = await open(page, 'back-sleep');
  await expect(button(s, '눕혔어요')).toBeDisabled();
  for (const x of ['베개와 이불을 치웠어요', '인형과 쿠션을 치웠어요', '바닥이 단단하고 평평해요']) await tick(s, x);
  await go(s, '눕혔어요');
  await expect(button(s, '숨을 안 쉬는 것 같아요')).toBeVisible();
  await go(s, '엎드려 있어요');
  await expect(heading(s)).toHaveText('바로 돌려 눕혀요');
  await go(s, '숨을 안 쉬는 것 같아요');
  await expect(heading(s)).toHaveText('119에 전화하고 가슴을 눌러요');
});

test('a fever goes to the hospital, and a cool baby is measured only once more', async ({ page }) => {
  const s = await open(page, 'baby-warm');
  await expect(heading(s)).toHaveText('체온을 재요');
  await expect(button(s, '적어 두기')).toBeDisabled();
  await expect(button(s, '축 처졌어요')).toBeEnabled();
  await more(s, /늘리기/, 1);
  await more(s, /줄이기/, 4);
  await expect(heading(s)).toHaveText('엄마 품에 맨살로 안겨요');
  await go(s, '품에 안겼어요');
  await expect(heading(s)).toHaveText('30분 뒤에 다시 재요');
  await go(s, '다시 재기');
  await expect(heading(s)).toHaveText('체온을 재요');
  await more(s, /늘리기/, 1);
  await more(s, /줄이기/, 4);
  await expect(heading(s)).toHaveText('바로 병원에 가요');
  await more(s, /늘리기/, 1);
  await expect(heading(s)).toHaveText('맞는 칸 안에 있어요');
  await more(s, /늘리기/, 15);
  await expect(s).toContainText('해열제를 먹이며 기다리지 않아요');
  await go(s, '병원에 연락했어요');
  await go(s, '병원으로 옮겼어요');
  await expect(heading(s)).toHaveText('보건소에 알려요');
});

test('a sick guest sees the baby by video, others wash first', async ({ page }) => {
  const s = await open(page, 'visitor-wash');
  await go(s, '있어요');
  await expect(heading(s)).toHaveText('영상으로 아기를 보여 드려요');
  await expect(s.getByRole('button')).toHaveText(['다음 손님 보기']);
  await go(s, '다음 손님 보기');
  await go(s, '아픈 데가 없어요');
  await expect(button(s, '안으로 모시기')).toBeDisabled();
  await more(s, /늘리기/, 3);
  await go(s, '안으로 모시기');
  await go(s, '기침을 해요');
  await expect(heading(s)).toHaveText('밖으로 모셔요');
});

test('a sick baby is set apart, moved, reported and wiped after in that order', async ({ page }) => {
  const s = await open(page, 'sick-apart');
  await go(s, '설사나 토');
  await expect(button(s, '따로 두었어요')).toBeDisabled();
  for (const x of ['다른 방에 눕혔어요', '가운과 장갑을 꼈어요', '한 사람만 돌봐요']) await tick(s, x);
  await go(s, '따로 두었어요');
  await expect(heading(s)).toHaveText('병원으로 옮겨요');
  await go(s, '다른 아기도 아파요');
  await expect(s).toContainText('새로 받지 않고 면회도 멈춰요. 부모님과 함께 가요');
  await go(s, '병원으로 옮겼어요');
  await expect(heading(s)).toHaveText('보건소에 바로 알려요');
  await go(s, '보건소에 알렸어요');
  await go(s, '다 닦았어요');
  await expect(heading(s)).toHaveText('다른 아기도 자주 봐요');
});

test('a soaked pad, a large clot or dizziness goes to the phone', async ({ page }) => {
  const s = await open(page, 'pad-hour');
  await expect(button(s, '적어 두기')).toBeDisabled();
  await chip(s, /젖은 만큼/, '반');
  await go(s, '적어 두기');
  await expect(heading(s)).toHaveText('한 시간 뒤에 다시 봐요');
  await expect(button(s, '어지럽대요')).toBeVisible();
  await go(s, '다시 보기');
  await expect(button(s, '적어 두기')).toBeDisabled();
  await chip(s, /젖은 만큼/, '다 젖음');
  await expect(heading(s)).toHaveText('눕히고 119에 전화해요');
  await expect(s.getByRole('button')).toHaveText(['처음부터 보기']);
  await go(s, '처음부터 보기');
  await go(s, '달걀만 한 덩어리가 나왔어요');
  await expect(heading(s)).toHaveText('눕히고 119에 전화해요');
});

test('nobody who talks of dying is left alone', async ({ page }) => {
  const s = await open(page, 'mood-ask');
  await go(s, '자주 우신대요');
  await expect(heading(s)).toHaveText('며칠째 우셨는지 여쭤요');
  await expect(button(s, '들어 드렸어요')).toBeDisabled();
  await more(s, /늘리기/, 1);
  await expect(heading(s)).toHaveText('곁에서 들어 드려요');
  await more(s, /늘리기/, 13);
  await expect(heading(s)).toHaveText('진료를 잡아 드려요');
  await go(s, '진료를 잡았어요');
  await go(s, '죽고 싶거나 해칠 것 같대요');
  await expect(heading(s)).toHaveText('혼자 두지 않아요');
  await expect(s).toContainText('109에 함께 전화하고');
  await go(s, '지금 다칠 것 같아요');
  await expect(heading(s)).toHaveText('119에 전화하고 곁에 있어요');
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
