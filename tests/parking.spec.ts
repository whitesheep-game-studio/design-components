import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 주차장 운영 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'gate-open plate-fix lift-load full-sign charge-bay key-rack scrape-note flood-gate'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();
const chip = (s: Stage, group: RegExp, v: string) => s.getByRole('group', { name: group }).getByRole('button', { name: v, exact: true }).click();

test('opening is one tap, and lowering needs a clear look below', async ({ page }) => {
  const s = await open(page, 'gate-open');
  await go(s, '열기');
  await expect(heading(s)).toHaveText('열렸어요');
  await expect(s.getByRole('button', { name: '내리기' })).toHaveCount(0);
  await chip(s, /봉 아래/, '차가 있어요');
  await expect(s.getByRole('button', { name: '내리기' })).toHaveCount(0);
  await chip(s, /봉 아래/, '안 보여요');
  await expect(heading(s)).toHaveText('내리지 않아요');
  await expect(s.getByRole('button', { name: '내리기' })).toHaveCount(0);
  await chip(s, /봉 아래/, '비었어요');
  await chip(s, /까닭/, '번호를 못 읽음');
  await go(s, '내리기');
  await expect(heading(s)).toHaveText('내렸어요');
  await expect(s.getByText('까닭: 번호를 못 읽음')).toBeVisible();
});

test('only the blurred letters change, and an unreadable plate is never guessed', async ({ page }) => {
  const s = await open(page, 'plate-fix');
  await go(s, '이 차로 고치기');
  await expect(s.locator('fieldset .cr-warn')).toHaveCount(2);
  await chip(s, /3번째/, '7');
  await chip(s, /8번째/, '8');
  await expect(heading(s)).toHaveText('들어온 차와 맞아요');
  await expect(s.getByRole('definition').filter({ hasText: '127고4518' })).toBeVisible();
  await chip(s, /3번째/, '안 보여요');
  await expect(heading(s)).toHaveText('글자가 안 보여요');
  await expect(s.getByRole('button', { name: '이 차로 고치기' })).toHaveCount(0);
  await chip(s, /그 무렵/, '9시 12분 127고4518');
  await go(s, '이 차로 고치기');
  await expect(heading(s)).toHaveText('번호를 고쳤어요');
  await expect(s.getByText('121고4513', { exact: true })).toBeVisible();
  await go(s, '되돌리기');
  await expect(heading(s)).toHaveText('글자 2개가 흐려요');
});

test('the lift does not move a big car or with anyone inside', async ({ page }) => {
  const s = await open(page, 'lift-load');
  await go(s, '움직이기');
  await expect(s.getByText('보고 나서 눌러 주세요')).toHaveCount(4);
  for (const b of await s.getByRole('checkbox').all()) await b.check();
  await go(s, '움직이기');
  await expect(heading(s)).toHaveText('움직이고 있어요');
  await go(s, '멈추기');
  await go(s, '이어서 움직이기');
  await expect(s.getByText('직접 본 뒤에 눌러 주세요')).toBeVisible();
  await go(s, '사람이 있어요');
  await expect(heading(s)).toHaveText('119에 먼저 전화해요');
  await expect(s.getByRole('link', { name: '119에 전화하기' })).toHaveAttribute('href', 'tel:119');
  await expect(s.getByRole('button', { name: /움직이기/ })).toHaveCount(0);
  await state(page, '차가 높음');
  await expect(heading(s)).toHaveText('이 차는 들어갈 수 없어요');
  await expect(s.getByText('1.92m 넘음')).toBeVisible();
  await expect(s.getByRole('button', { name: '움직이기' })).toHaveCount(0);
});

test('a person turns the sign to full, and an unknown sign says so', async ({ page }) => {
  const s = await open(page, 'full-sign');
  await expect(s.getByRole('img', { name: '표지판에 보이는 말: 자리 있음' })).toBeVisible();
  await go(s, '세어 보고 고치기');
  await go(s, '지하 1층 한 자리 줄이기');
  await go(s, '다 셌어요');
  await expect(heading(s)).toHaveText('51자리 있어요');
  await state(page, '거의 참');
  await expect(s.getByRole('img', { name: '표지판에 보이는 말: 자리 있음' })).toBeVisible();
  await go(s, '만차로 바꾸기');
  await expect(s.getByRole('img', { name: '표지판에 보이는 말: 만차' })).toBeVisible();
  await state(page, '자리가 남');
  await expect(s.getByText('기다리는 차 2대가 먼저예요', { exact: true }).first()).toBeVisible();
  await state(page, '실패');
  await expect(s.getByRole('img', { name: '표지판에 무엇이 보이는지 몰라요' })).toBeVisible();
});

test('the asking note is shown first, is kind, and is sent once', async ({ page }) => {
  const s = await open(page, 'charge-bay');
  await expect(heading(s)).toHaveText('1번이 8분 남았어요');
  await expect(s.locator('blockquote')).toContainText('옮겨 주시면 고맙겠습니다');
  await expect(s.getByText(/과태료|신고/)).toHaveCount(0);
  await expect(s.getByText('127고4518')).toHaveCount(0);
  await go(s, '부탁 보내기');
  await expect(heading(s)).toHaveText('부탁을 보냈어요');
  await expect(s.getByRole('button', { name: '부탁 보내기' })).toHaveCount(0);
  await go(s, '1번이 옮겼어요');
  await expect(heading(s)).toHaveText('2자리가 비었어요');
  await state(page, '충전하지 않는 차');
  await expect(s.locator('blockquote')).toContainText('주실 수 있나요?');
  await state(page, '시간이 넘음');
  await expect(heading(s)).toHaveText('1번이 25분 넘었어요');
});

test('a key leaves only when its number is the ticket number', async ({ page }) => {
  const s = await open(page, 'key-rack');
  await go(s, '4번 걸이, 71번 열쇠');
  await expect(heading(s)).toHaveText('번호가 달라요');
  await expect(s.getByRole('button', { name: '차 가지러 가기' })).toHaveCount(0);
  await go(s, '3번 걸이, 17번 열쇠');
  await expect(heading(s)).toHaveText('번호가 같아요');
  await go(s, '차 가지러 가기');
  await expect(heading(s)).toHaveText('지하 2층 14에서 가져와요');
  await go(s, '손님께 드렸어요');
  await go(s, '다음 차 보기');
  await expect(heading(s)).toHaveText('24번 차를 불렀어요');
  await go(s, '표가 없으세요');
  await go(s, '6번 걸이, 24번 열쇠');
  await go(s, '차 가지러 가기');
  await expect(s.getByText('여쭤보고 나서 눌러 주세요')).toHaveCount(2);
  await state(page, '걸이가 빔');
  await expect(heading(s)).toHaveText('걸이가 비었어요');
});

test('the film is kept first, and others are covered before it is shown', async ({ page }) => {
  const s = await open(page, 'scrape-note');
  await expect(heading(s)).toHaveText('영상부터 지켜요');
  await go(s, '이 사이 영상 지키기');
  await expect(heading(s)).toHaveText('어디가 긁혔나요?');
  await chip(s, /긁힌 곳/, '왼쪽 뒤');
  await expect(s.getByRole('img', { name: '긁힌 곳: 왼쪽 뒤' })).toBeVisible();
  await go(s, '보여 드렸어요');
  await expect(s.getByText('가리고 나서 눌러 주세요')).toHaveCount(2);
  for (const b of await s.getByRole('checkbox').all()) await b.check();
  await go(s, '보여 드렸어요');
  await expect(heading(s)).toHaveText('보여 드렸어요');
  await state(page, '지워짐');
  await expect(heading(s)).toHaveText('영상이 지워졌어요');
  await expect(s.getByText(/책임/)).toHaveCount(0);
});

test('water in is one tap, and nobody is told to move a car or go down', async ({ page }) => {
  const s = await open(page, 'flood-gate');
  await s.getByRole('checkbox', { name: '앞쪽 경사로에 세웠어요' }).check();
  await expect(heading(s)).toHaveText('물막이 2곳이 남았어요');
  await go(s, '물이 들어왔어요');
  await expect(heading(s)).toHaveText('차를 두고 모두 나가요');
  await expect(s.locator('blockquote')).toContainText('차를 두고 계단으로');
  await expect(s.getByRole('link', { name: '119에 전화하기' })).toHaveAttribute('href', 'tel:119');
  for (const f of ['지하 1층', '지하 2층']) await chip(s, new RegExp(f), '비었어요');
  await chip(s, /지하 3층/, '몰라요');
  await expect(heading(s)).toHaveText('지하 3층은 몰라요');
  await expect(s.getByRole('button', { name: '물이 빠졌어요' })).toHaveCount(0);
  await chip(s, /지하 3층/, '비었어요');
  await go(s, '물이 빠졌어요');
  await go(s, '다시 열기');
  await expect(s.getByText('확인한 뒤에 눌러 주세요')).toHaveCount(3);
  for (const b of await s.getByRole('checkbox').all()) await b.check();
  await go(s, '다시 열기');
  await expect(heading(s)).toHaveText('다시 열었어요');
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
