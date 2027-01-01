import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 스키장 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const IDS = 'slope-open kid-ride lift-stop lift-stuck binding-set sled-down frost-nip groom-clear'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string) => s.getByRole('button', { name, exact: true }).first().click();
const chip = (s: Stage, group: RegExp, v: string) => s.getByRole('group', { name: group }).getByRole('button', { name: v, exact: true }).click();
const tick = (s: Stage, name: string) => s.getByRole('checkbox', { name, exact: true }).check();
const button = (s: Stage, name: string | RegExp) => s.getByRole('button', { name });
const more = async (s: Stage, name: RegExp, n: number) => { for (let i = 0; i < n; i++) await s.getByRole('button', { name }).click(); };

test('a slope opens only after all four are right, and a repaired one is looked at again', async ({ page }) => {
  const s = await open(page, 'slope-open');
  await go(s, '네, 괜찮아요');
  await go(s, '고칠 것이 있어요');
  await expect(s).toContainText('안 본 것이 2가지 남았어요. 고칠 것 1가지');
  await go(s, '네, 괜찮아요');
  await go(s, '네, 괜찮아요');
  await expect(heading(s)).toHaveText('줄로 막아 둬요');
  await expect(button(s, '슬로프를 열었어요')).toHaveCount(0);
  await go(s, '고쳤어요, 다시 보기');
  await expect(heading(s)).toHaveText('그물과 매트가 제자리인가요?');
  await go(s, '네, 괜찮아요');
  await go(s, '슬로프를 열었어요');
  await go(s, '안개나 바람이 세졌어요');
  await expect(heading(s)).toHaveText('들어가는 데를 막아요');
  await go(s, '막고 모두 내려왔어요');
  await expect(s).toContainText('안 본 것이 4가지 남았어요');
});

test('a small child rides beside an adult, and a bad seat stops the lift', async ({ page }) => {
  const s = await open(page, 'kid-ride');
  await expect(button(s, '키를 쟀어요')).toBeDisabled();
  await more(s, /늘리기/, 1);
  await go(s, '키를 쟀어요');
  await go(s, '어른이 없어요');
  await expect(heading(s)).toHaveText('태우지 않아요');
  await expect(button(s, '보냈어요')).toHaveCount(0);
  await go(s, '어른이 왔어요');
  await tick(s, '등을 등받이에 붙였어요');
  await expect(button(s, '보냈어요')).toBeDisabled();
  await go(s, '제대로 못 앉았어요');
  await expect(s.getByRole('button')).toHaveText(['세우고 내려왔어요']);
  await go(s, '세우고 내려왔어요');
  for (const x of ['등을 등받이에 붙였어요', '폴을 깔고 앉지 않았어요', '안전바를 내렸어요']) { await expect(s.getByRole('checkbox', { name: x })).not.toBeChecked(); await tick(s, x); }
  await go(s, '보냈어요');
  await expect(button(s, '제대로 못 앉았어요')).toBeVisible();
});

test('the lift stops first and moves again only after both ends answer', async ({ page }) => {
  const s = await open(page, 'lift-stop');
  await expect(s.getByRole('button')).toHaveText(['리프트를 세웠어요']);
  await go(s, '리프트를 세웠어요');
  await go(s, '의자에 매달려 있어요');
  await expect(heading(s)).toHaveText('잡아당기지 않아요');
  await go(s, '내려왔어요');
  await go(s, '다쳤거나 못 일어나요');
  await go(s, '구조요원이 옮겼어요');
  await tick(s, '아래에서 답했어요');
  await expect(button(s, '다시 움직였어요')).toBeDisabled();
  await go(s, '아직 사람이 있어요');
  await go(s, '비켜났어요');
  await expect(s.getByRole('checkbox', { name: '아래에서 답했어요' })).not.toBeChecked();
  await tick(s, '아래에서 답했어요');
  await tick(s, '위에서 답했어요');
  await go(s, '다시 움직였어요');
  await go(s, '또 넘어져서 세웠어요');
  await expect(heading(s)).toHaveText('넘어진 분이 어떤가요?');
});

test('guests are told first, and at the set time they come down by rope', async ({ page }) => {
  const s = await open(page, 'lift-stuck');
  await go(s, '방송으로 알렸어요');
  await more(s, /멈춘 시간.*늘리기/, 4);
  await expect(heading(s)).toHaveText('이제 줄로 내려요');
  await expect(button(s, '빈 의자만 남았어요')).toHaveCount(0);
  await go(s, '줄로 내리기 시작했어요');
  await expect(heading(s)).toHaveText('몇 분이 탔는지 세요');
  await expect(button(s, '다시 움직여요')).toHaveCount(0);
  await expect(button(s, '빈 의자만 남았어요')).toBeDisabled();
  await more(s, /타고 있는 분.*늘리기/, 1);
  const n = Number((await heading(s).textContent())!.match(/\d+/)![0]);
  await more(s, /내려온 분.*늘리기/, n - 1);
  await expect(button(s, '빈 의자만 남았어요')).toBeDisabled();
  await more(s, /내려온 분.*늘리기/, 1);
  await go(s, '빈 의자만 남았어요');
  await expect(heading(s)).toHaveText('모두 내려왔어요');
});

test('someone about to jump does not make the others miss the words', async ({ page }) => {
  const s = await open(page, 'lift-stuck');
  await go(s, '뛰어내리려는 분이 있어요');
  await go(s, '다시 앉으셨어요');
  await expect(heading(s)).toHaveText('손님께 먼저 알려요');
  await go(s, '방송으로 알렸어요');
  await expect(heading(s)).toHaveText('이제 줄로 내려요');
  await go(s, '줄로 내리기 시작했어요');
  await go(s, '뛰어내리려는 분이 있어요');
  await go(s, '다시 앉으셨어요');
  await expect(heading(s)).toHaveText('몇 분이 탔는지 세요');
});

test('no value is shown until weight, boots and age are known', async ({ page }) => {
  const s = await open(page, 'binding-set');
  await expect(button(s, '이 값으로 맞추기')).toBeDisabled();
  await more(s, /몸무게.*늘리기/, 1);
  await more(s, /부츠 바닥 길이.*늘리기/, 1);
  await expect(s).toContainText('모르는 것이 1가지 남았어요');
  await chip(s, /나이/, '10세부터 49세');
  const z = async () => Number((await heading(s).textContent())!.match(/[\d.]+/)![0]);
  const mid = await z();
  await chip(s, /나이/, '50세 이상');
  expect(await z()).toBeLessThan(mid);
  await go(s, '이 값으로 맞추기');
  for (const x of ['왼쪽 앞', '왼쪽 뒤', '오른쪽 앞']) await tick(s, x);
  await expect(button(s, '스키를 드렸어요')).toBeDisabled();
  await tick(s, '오른쪽 뒤');
  await go(s, '스키를 드렸어요');
  await go(s, '넘어졌는데 안 풀렸대요');
  await expect(heading(s)).toHaveText('그 스키는 더 타지 않아요');
  await expect(s.getByRole('button')).toHaveText(['새 스키로 처음부터 재기']);
});

test('no answer on the slope is handled, and the steps before it are not skipped', async ({ page }) => {
  const s = await open(page, 'sled-down');
  await go(s, '대답이 없어요');
  await go(s, '안 쉬거나 모르겠어요');
  await expect(heading(s)).toHaveText('가슴을 눌러요');
  await go(s, '다시 숨을 쉬어요');
  await expect(heading(s)).toHaveText('위쪽에 스키를 엇갈려 세워요');
  await go(s, '위쪽을 막았어요');
  await expect(heading(s)).toHaveText('머리를 잡고 백보드에 묶어요');
  await go(s, '백보드에 묶었어요');
  await go(s, '알렸어요');
  for (const x of ['가슴 띠를 맸어요', '허리 띠를 맸어요']) await tick(s, x);
  await expect(button(s, '내려가기')).toBeDisabled();
  await tick(s, '다리 띠를 맸어요');
  await go(s, '내려가기');
  await go(s, '대답이 없어요');
  await go(s, '숨을 쉬어요');
  await expect(heading(s)).toHaveText('가파르면 둘이 잡아요');
  await go(s, '구급대에 맡겼어요');
  await expect(button(s, '대답이 없어요')).toHaveCount(0);
});

test('someone not on a board goes back to the board after no answer', async ({ page }) => {
  const s = await open(page, 'sled-down');
  await go(s, '위쪽을 막았어요');
  await go(s, '안 아프대요');
  await go(s, '알렸어요');
  await go(s, '대답이 없어요');
  await go(s, '숨을 쉬어요');
  await expect(heading(s)).toHaveText('머리를 잡고 백보드에 묶어요');
});

test('frozen hands are warmed indoors only, in water that was measured', async ({ page }) => {
  const s = await open(page, 'frost-nip');
  await go(s, '아직 밖이에요');
  await expect(button(s, '담갔어요')).toHaveCount(0);
  await go(s, '안에 들어왔어요');
  await go(s, '말랑하고 물집이 없어요');
  await expect(button(s, '담갔어요')).toBeDisabled();
  await more(s, /늘리기/, 1);
  await expect(heading(s)).toHaveText('너무 뜨거워요');
  while (!(await button(s, '담갔어요').isEnabled())) await more(s, /줄이기/, 1);
  await go(s, '담갔어요');
  await more(s, /늘리기/, 1);
  await go(s, '물이 식었어요');
  await expect(s).toContainText('안 잼');
  await more(s, /늘리기/, 1);
  while (!(await button(s, '담갔어요').isEnabled())) await more(s, /줄이기/, 1);
  await go(s, '담갔어요');
  await more(s, /늘리기/, 2);
  await go(s, '아직 하얗거나 느낌이 없어요');
  await expect(heading(s)).toHaveText('감싸서 병원으로 가요');
  await go(s, '말이 어눌하거나 졸려 해요');
  await expect(heading(s)).toHaveText('119에 바로 전화해요');
});

test('the groomer leaves after every part is swept, and a person means sweeping again', async ({ page }) => {
  const s = await open(page, 'groom-clear');
  await go(s, '아무도 없어요');
  await go(s, '앞 구역 다시 보기');
  await expect(heading(s)).toHaveText('맨 위에 사람이 있나요?');
  await go(s, '아무도 없어요');
  await go(s, '사람이 있어요');
  await go(s, '내려보냈어요');
  await expect(heading(s)).toHaveText('위쪽에 사람이 있나요?');
  for (let i = 0; i < 3; i++) await go(s, '아무도 없어요');
  await go(s, '앞 구역 다시 보기');
  await expect(heading(s)).toHaveText('아래쪽에 사람이 있나요?');
  await go(s, '아무도 없어요');
  await tick(s, '위를 줄로 막았어요');
  await expect(button(s, '정설차를 보냈어요')).toBeDisabled();
  await tick(s, '아래를 줄로 막았어요');
  await tick(s, '당김줄 표지를 세웠어요');
  await go(s, '정설차를 보냈어요');
  await go(s, '사람이 보여요');
  await expect(s.getByRole('button')).toHaveText(['나갔어요, 처음부터 훑기']);
  await go(s, '나갔어요, 처음부터 훑기');
  await expect(heading(s)).toHaveText('맨 위에 사람이 있나요?');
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
