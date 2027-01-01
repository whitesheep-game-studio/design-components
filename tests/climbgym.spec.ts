import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 실내 클라이밍장 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const IDS = 'partner-check clip-first mat-clear hold-spin rope-feel first-climb ankle-still top-freeze'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string) => s.getByRole('button', { name, exact: true }).first().click();
const tick = (s: Stage, name: string) => s.getByRole('checkbox', { name, exact: true }).check();
const button = (s: Stage, name: string | RegExp) => s.getByRole('button', { name });
const more = async (s: Stage, name: RegExp, n: number) => { for (let i = 0; i < n; i++) await s.getByRole('button', { name }).click(); };

test('one thing to repair means every check starts again, and a fault up high never loads the rope', async ({ page }) => {
  const s = await open(page, 'partner-check');
  const all = ['오를 분 허리띠와 버클', '오를 분 매듭', '줄 잡을 분 허리띠와 버클', '줄 잡을 분 확보기에 낀 줄', '줄 잡을 분 카라비너 잠금'];
  for (const x of all.slice(0, 4)) await tick(s, x);
  await expect(button(s, '올라갔어요')).toBeDisabled();
  await go(s, '고칠 것이 있어요');
  await expect(s.getByRole('button')).toHaveText(['고쳤어요, 모두 다시 보기']);
  await go(s, '고쳤어요, 모두 다시 보기');
  await expect(s).toContainText('안 본 것이 5가지 남았어요');
  for (const x of all) await tick(s, x);
  await go(s, '올라갔어요');
  await go(s, '이상한 것이 보여요');
  await expect(heading(s)).toHaveText('줄에 매달리지 말라고 말해요');
  await go(s, '직원과 함께 내려왔어요');
  await go(s, '처음부터 보기');
  await expect(s.getByRole('checkbox', { name: all[0] })).not.toBeChecked();
});

test('the bar stays until all three are done, and a line that does not pull back is closed', async ({ page }) => {
  const s = await open(page, 'clip-first');
  await tick(s, '허리띠 고리에 걸었어요');
  await tick(s, '카라비너가 잠겼어요');
  await expect(button(s, '막대를 치우고 올라갔어요')).toBeDisabled();
  await go(s, '당겨도 줄이 안 감겨요');
  await expect(heading(s)).toHaveText('이 줄은 쓰지 않아요');
  await go(s, '고친 분이 시험해 봤어요');
  for (const x of ['허리띠 고리에 걸었어요', '카라비너가 잠겼어요', '당겼더니 줄이 감겨요']) { await expect(s.getByRole('checkbox', { name: x })).not.toBeChecked(); await tick(s, x); }
  await go(s, '막대를 치우고 올라갔어요');
  await go(s, '내려왔어요');
  await go(s, '걸고 막았어요');
  await expect(s).toContainText('할 일이 3가지 남았어요');
});

test('someone not clipped in is told to hold on first, and a loose line stays closed afterwards', async ({ page }) => {
  const s = await open(page, 'clip-first');
  await go(s, '안 걸고 올라간 분이 있어요');
  await expect(heading(s)).toHaveText('손을 놓지 말라고 말해요');
  await go(s, '홀드를 잡고 내려올 수 있대요');
  await go(s, '더는 못 내려오겠대요');
  await expect(heading(s)).toHaveText('직원이 다른 줄로 올라가요');
  await go(s, '바닥에 내려왔어요');
  await expect(heading(s)).toHaveText('줄을 막대에 다시 걸어요');
  await go(s, '걸고 막았어요');
  await expect(heading(s)).toHaveText('막대를 치우기 전에 걸어요');
  await s.getByLabel('상태', { exact: true }).selectOption({ label: '오르는 중' });
  await go(s, '오르는데 줄이 늘어져요');
  await expect(heading(s)).toHaveText('손을 놓지 말라고 말해요');
  await go(s, '못 하거나 모르겠대요');
  await go(s, '바닥에 내려왔어요');
  await expect(heading(s)).toHaveText('이 줄은 쓰지 않아요');
  await go(s, '안 걸고 올라간 분이 있어요');
  await go(s, '못 하거나 모르겠대요');
  await go(s, '바닥에 내려왔어요');
  await expect(heading(s)).toHaveText('이 줄은 쓰지 않아요');
});

test('a mat that was cleared is looked at again, and the climber stops first when someone walks in', async ({ page }) => {
  const s = await open(page, 'mat-clear');
  await go(s, '비었어요');
  await go(s, '물건이 있어요');
  await go(s, '치웠어요, 다시 보기');
  await expect(heading(s)).toHaveText('가운데 매트에 무엇이 있나요?');
  await go(s, '사람이 있어요');
  await go(s, '비켰어요, 다시 보기');
  await go(s, '비었어요');
  await go(s, '매트가 벌어졌어요');
  await go(s, '못 붙이겠어요');
  await expect(s.getByRole('button')).toHaveText(['고쳤어요, 처음부터 보기']);
  await go(s, '고쳤어요, 처음부터 보기');
  await more(s, /^비었어요$/, 3);
  await go(s, '올라갔어요');
  await go(s, '누가 매트로 들어왔어요');
  await expect(heading(s)).toHaveText('홀드를 잡고 기다리라고 말해요');
  await go(s, '비켰어요');
  await go(s, '내려왔어요');
  await expect(s).toContainText('안 본 자리가 3곳 남았어요');
});

test('the route is closed first, and a hold that still turns comes off', async ({ page }) => {
  const s = await open(page, 'hold-spin');
  await go(s, '누가 오르고 있어요');
  await expect(s.getByRole('button')).toHaveText(['내려왔어요']);
  await go(s, '내려왔어요');
  await go(s, '길을 막았어요');
  await go(s, '금은 없어요');
  await go(s, '조였어요');
  await go(s, '아직 돌아가요');
  await go(s, '조였어요');
  await go(s, '아직 돌아가요');
  await expect(heading(s)).toHaveText('홀드를 떼어 내요');
  await go(s, '뗐어요');
  await go(s, '새 홀드를 달았어요');
  await expect(heading(s)).toHaveText('가운데 볼트를 조여요');
  await expect(s).toContainText('0 / 2번');
  await go(s, '조였어요');
  await go(s, '금이 보여요');
  await expect(heading(s)).toHaveText('홀드를 떼어 내요');
  await go(s, '뗐어요');
  await go(s, '새 홀드를 달았어요');
  await go(s, '조였어요');
  await go(s, '안 돌아가요');
  await go(s, '길을 열었어요');
  await go(s, '다음 홀드 보기');
  await expect(heading(s)).toHaveText('그 길부터 막아요');
});

test('a cracked hold is taken off and never tightened', async ({ page }) => {
  const s = await open(page, 'hold-spin');
  await go(s, '길을 막았어요');
  await go(s, '금이 갔거나 모르겠어요');
  await expect(s.getByRole('button')).toHaveText(['뗐어요']);
  await go(s, '뗐어요');
  await go(s, '없어도 오를 수 있어요');
  await expect(s).toContainText('길 표지도 새로 고쳐요');
});

test('a rope is used again only when felt to the end, and it counts as thrown away only when cut', async ({ page }) => {
  const s = await open(page, 'rope-feel');
  for (const x of ['처음 쓴 날이 정한 기간 안이에요', '약품이 묻은 적이 없어요', '크게 떨어진 적이 없어요']) { await expect(button(s, '손으로 훑기')).toBeDisabled(); await tick(s, x); }
  await go(s, '손으로 훑기');
  await more(s, /늘리기/, 7);
  await expect(button(s, '끝까지 훑었어요')).toBeDisabled();
  await go(s, '납작하거나 딱딱해요');
  await expect(heading(s)).toHaveText('이 로프는 쓰지 않아요');
  await go(s, '잘못 눌렀어요');
  await expect(s).toContainText('5m 남았어요');
  await more(s, /늘리기/, 1);
  await go(s, '끝까지 훑었어요');
  await expect(heading(s)).toHaveText('이상한 데를 못 찾았어요');
  await go(s, '다시 보니 이상해요');
  await go(s, '잘라서 버렸어요');
  await expect(heading(s)).toHaveText('버린 것으로 적었어요');
  await go(s, '다음 로프 보기');
  await go(s, '아니거나 모르는 것이 있어요');
  await expect(heading(s)).toHaveText('이 로프는 쓰지 않아요');
});

test('a newcomer goes to the wall only after trying a low fall', async ({ page }) => {
  const s = await open(page, 'first-climb');
  await go(s, '아이가 혼자 왔어요');
  await go(s, '보호자가 왔어요');
  await go(s, '마시지 않았고 아픈 데도 없대요');
  for (const x of await s.getByRole('checkbox').all()) { await expect(button(s, '낮은 데서 해 보기')).toBeDisabled(); await x.check(); }
  await go(s, '낮은 데서 해 보기');
  await go(s, '팔을 뒤로 짚었어요');
  await expect(heading(s)).toHaveText('팔을 가슴 앞에 모으게 해요');
  await go(s, '다시 해 보기');
  await go(s, '한 발로 내리거나 무릎을 폈어요');
  await expect(heading(s)).toHaveText('두 발로 내리고 무릎을 굽히게 해요');
  await go(s, '다시 해 보기');
  await go(s, '두 발로 내리고 무릎을 굽혔어요');
  await expect(heading(s)).toHaveText('이제 벽에 가요');
  await go(s, '다음 분 보기');
  await go(s, '술을 마셨거나 아픈 데가 있대요');
  await expect(s.getByRole('button')).toHaveText(['다음 분 보기']);
});

test('not sure counts as hurt, and a wrong tap can be taken back', async ({ page }) => {
  const s = await open(page, 'ankle-still');
  await go(s, '멈추고 비웠어요');
  await go(s, '잘 모르겠어요');
  await expect(heading(s)).toHaveText('119에 전화하고 머리를 잡아요');
  await go(s, '잘못 눌렀어요, 다시 묻기');
  await go(s, '안 아프대요');
  await go(s, '잘 모르겠어요');
  await expect(heading(s)).toHaveText('119에 바로 전화해요');
  await go(s, '잘못 눌렀어요, 다시 묻기');
  await go(s, '안 아프대요');
  await go(s, '따뜻하고 안 저리대요');
  for (const x of await s.getByRole('checkbox').all()) await x.check();
  await go(s, '발끝이 차가워졌어요');
  await expect(heading(s)).toHaveText('119에 바로 전화해요');
  await go(s, '구급대에 맡겼어요');
  await go(s, '처음부터 보기');
  await expect(heading(s)).toHaveText('위에 있는 분을 멈추고 매트를 비워요');
});

test('no answer can be said at every step, and the mat is still cleared afterwards', async ({ page }) => {
  const s = await open(page, 'ankle-still');
  await go(s, '대답이 없어요');
  await go(s, '안 쉬거나 모르겠어요');
  await expect(s).toContainText('위에 있는 분도 멈추게 하고 119에 알려요');
  await go(s, '멈추고 비웠어요');
  await expect(heading(s)).toHaveText('가슴을 눌러요');
  await expect(button(s, '멈추고 비웠어요')).toHaveCount(0);
  await go(s, '다시 숨을 쉬어요');
  await expect(heading(s)).toHaveText('119에 전화하고 머리를 잡아요');
  await s.getByLabel('상태', { exact: true }).selectOption({ index: 0 });
  await go(s, '대답이 없어요');
  await go(s, '숨을 쉬어요');
  await expect(heading(s)).toHaveText('위에 있는 분을 멈추고 매트를 비워요');
  await go(s, '멈추고 비웠어요');
  await expect(heading(s)).toHaveText('119에 전화하고 머리를 잡아요');
  await expect(button(s, '잘못 눌렀어요, 다시 묻기')).toHaveCount(0);
  for (const label of ['목 묻기', '목을 다침', '발끝 보기', '발끝이 차가움', '받치기']) { await s.getByLabel('상태', { exact: true }).selectOption({ label }); await expect(button(s, '대답이 없어요')).toBeVisible(); }
});

test('without a line nobody is told to let go', async ({ page }) => {
  const s = await open(page, 'top-freeze');
  await go(s, '안 걸렸거나 모르겠어요');
  await expect(heading(s)).toHaveText('홀드를 꼭 잡으라고 말해요');
  await expect(s).not.toContainText('놓아도');
  await go(s, '잘못 눌렀어요, 줄 다시 보기');
  await go(s, '걸려 있어요');
  await go(s, '했어요');
  await go(s, '했어요');
  await expect(s).not.toContainText('놓아도');
  await go(s, '했어요');
  await expect(heading(s)).toHaveText('이제 손을 놓아도 된다고 말해요');
  await go(s, '다시 보니 줄이 안 걸렸어요');
  await expect(heading(s)).toHaveText('홀드를 꼭 잡으라고 말해요');
  await go(s, '함께 내려왔어요');
  await expect(heading(s)).toHaveText('바닥에 내려왔어요');
});

test('at the set time the staff goes up', async ({ page }) => {
  const s = await open(page, 'top-freeze');
  await go(s, '걸려 있어요');
  await more(s, /늘리기/, 4);
  await expect(heading(s)).toHaveText('숨을 길게 쉬자고 말해요');
  await more(s, /늘리기/, 1);
  await expect(heading(s)).toHaveText('직원이 다른 줄로 올라가요');
  await expect(s.getByRole('button')).toHaveText(['직원이 올라갔어요', '함께 내려왔어요', '다시 보니 줄이 안 걸렸어요']);
  await go(s, '직원이 올라갔어요');
  await expect(s.getByRole('button')).toHaveText(['함께 내려왔어요', '다시 보니 줄이 안 걸렸어요']);
  await go(s, '다시 보니 줄이 안 걸렸어요');
  await expect(heading(s)).toHaveText('홀드를 꼭 잡으라고 말해요');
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
