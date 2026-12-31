import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 인쇄소 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'print-file proof-sign sheet-fit color-hold fold-line cutter-guard wash-air box-count'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();
const chip = (s: Stage, group: RegExp, v: string) => s.getByRole('group', { name: group }).getByRole('button', { name: v, exact: true }).click();
const button = (s: Stage, name: string | RegExp) => s.getByRole('button', { name });

const said = (s: Stage, text: string) => expect(s.getByText(text, { exact: true }).first()).toBeVisible();

test('each thing found is asked, and the requests go out together', async ({ page }) => {
  const s = await open(page, 'print-file');
  await expect(heading(s)).toHaveText('색이 자를 선에서 끝나요');
  await go(s, '새 파일을 부탁할게요');
  await said(s, '놓인 크기에서 1인치에 203점이에요. 300점이 알맞고, 늘릴수록 흐려져요');
  await go(s, '새 파일을 부탁할게요');
  await go(s, '물어봤더니 이대로 좋대요');
  await go(s, '2가지 부탁하기');
  await expect(heading(s)).toHaveText('2가지를 부탁했어요');
});

test('a missing font is never printed as it is, and an unread file is not called fine', async ({ page }) => {
  const s = await open(page, 'print-file');
  await state(page, '글꼴이 빠짐');
  await expect(button(s, /이대로 좋대요/)).toHaveCount(0);
  await state(page, '못 읽음');
  await said(s, '이상이 없는 것으로 치지 않아요. 파일을 다시 받아요');
});

test('one wrong line makes a new proof that is read from the start', async ({ page }) => {
  const s = await open(page, 'proof-sign');
  await go(s, '맞대요');
  await expect(heading(s)).toHaveText('전화를 한 자씩 읽어요');
  await go(s, '다르대요');
  await expect(button(s, '2번 시안을 처음부터 읽기')).toBeDisabled();
  await s.getByLabel('맞는 전화').fill('010-0000-2581');
  await go(s, '2번 시안을 처음부터 읽기');
  await expect(heading(s)).toHaveText('가게 이름을 읽어요');
  for (let i = 0; i < 4; i++) await go(s, '맞대요');
  await go(s, '2번 시안 확인 남기기');
  await expect(heading(s)).toHaveText('2번 시안대로 찍어요');
});

test('a change after the sign-off stops the print', async ({ page }) => {
  const s = await open(page, 'proof-sign');
  await state(page, '확인받음');
  await go(s, '바뀐 것이 있대요');
  await expect(heading(s)).toHaveText('찍기를 멈췄어요');
  await go(s, '여는 때');
  await s.getByLabel('맞는 여는 때').fill('아침 10시');
  await go(s, '2번 시안을 처음부터 읽기');
  await expect(heading(s)).toHaveText('가게 이름을 읽어요');
});

test('sheets are rounded up with spares, and a fold keeps to the grain', async ({ page }) => {
  const s = await open(page, 'sheet-fit');
  await expect(heading(s)).toHaveText('종이 24장을 꺼내요');
  await s.getByRole('checkbox', { name: /접는 것이에요/ }).check();
  await expect(heading(s)).toHaveText('종이 28장을 꺼내요');
  await expect(button(s, '돌려서 24개')).toBeDisabled();
  await go(s, '버릴 장 줄이기');
  await expect(button(s, '버릴 장 줄이기')).toBeDisabled();
});

test('missing paper is said before the print', async ({ page }) => {
  const s = await open(page, 'sheet-fit');
  await state(page, '종이가 모자람');
  await expect(heading(s)).toHaveText('종이가 4장 모자라요');
  await expect(button(s, /꺼냈어요/)).toHaveCount(0);
  await go(s, '10장 더 가져왔어요');
  await expect(heading(s)).toHaveText('종이 24장을 꺼내요');
  await state(page, '안 들어감');
  await expect(heading(s)).toHaveText('이 종이에는 안 들어가요');
});

test('not sure counts as different, and the sheets since the last match are set aside', async ({ page }) => {
  const s = await open(page, 'color-hold');
  await go(s, '600장째를 뽑았어요');
  await expect(button(s, '같아요')).toBeDisabled();
  await s.getByRole('checkbox').check();
  await go(s, '모르겠어요');
  await said(s, '401장부터 600장까지 따로 둬요. 좋은 장과 섞지 않아요');
  await go(s, '따로 두고 색을 맞췄어요');
  await s.getByRole('checkbox').check();
  await go(s, '같아요');
  for (const n of ['800', '1,000', '1,200']) { await go(s, `${n}장째를 뽑았어요`); await s.getByRole('checkbox').check(); await go(s, '같아요'); }
  await expect(heading(s)).toHaveText('좋은 것 1,000장을 찍었어요');
  await said(s, '따로 둔 200장은 빼고 셌어요');
});

test('an unknown grain is scored first, and a crack after scoring ends it', async ({ page }) => {
  const s = await open(page, 'fold-line');
  await go(s, '모르겠어요');
  await expect(heading(s)).toHaveText('먼저 눌러 자국을 내요');
  await go(s, '누르고 한 장 접어 봤어요');
  await go(s, '터졌어요');
  await expect(heading(s)).toHaveText('더 접지 않아요');
  await go(s, '결을 따라 다시 앉혔어요');
  await expect(heading(s)).toHaveText('누르지 않고 접어 봐요');
  await go(s, '한 장 접어 봤어요');
  await go(s, '터졌어요');
  await expect(heading(s)).toHaveText('먼저 눌러 자국을 내요');
});

test('one guard that does not stop the blade locks the cutter', async ({ page }) => {
  const s = await open(page, 'cutter-guard');
  await go(s, '멈췄어요');
  await go(s, '모르겠어요');
  await expect(heading(s)).toHaveText('전원을 끄고 잠가요');
  await go(s, /부르기/);
  await expect(heading(s)).toHaveText('고칠 사람을 불렀어요');
  await go(s, /처음부터 다시 보기/);
  await expect(heading(s)).toHaveText('빛 막이 왼쪽을 시험 막대로 가려요');
});

test('after a jam or a new blade every check starts again', async ({ page }) => {
  const s = await open(page, 'cutter-guard');
  for (const n of ['멈췄어요', '멈췄어요', '멈췄어요', '안 움직였어요', '멈췄어요']) await go(s, n);
  await expect(heading(s)).toHaveText('5가지를 모두 해 봤어요');
  await go(s, '종이가 끼었어요');
  await said(s, '칼이 멈춘 다음 막대로 밀어요. 손으로 빼지 않아요');
  await go(s, /처음부터 다시 보기/);
  await expect(heading(s)).toHaveText('빛 막이 왼쪽을 시험 막대로 가려요');
});

test('washing starts after four checks, and dizzy means out at once', async ({ page }) => {
  const s = await open(page, 'wash-air');
  await expect(button(s, '닦기 시작')).toBeDisabled();
  for (const c of await s.getByRole('checkbox').all()) await c.check();
  await go(s, '닦기 시작');
  await go(s, '어지러워요');
  await expect(heading(s)).toHaveText('두고 밖으로 나가요');
  await go(s, '밖에 나왔어요');
  await go(s, '아니요, 모르겠어요');
  await expect(s.getByRole('link', { name: '119에 전화' })).toBeVisible();
  await state(page, '누가 쓰러짐');
  await said(s, '혼자 들어가 끌어내지 않아요. 문과 창문을 열고 기다려요');
});

test('a short count is told first, and the last box is counted again', async ({ page }) => {
  const s = await open(page, 'box-count');
  for (const n of [3, 4]) await go(s, `${n}번 상자를 세었어요`);
  for (let i = 0; i < 2; i++) await go(s, '5번 상자에 든 수 줄이기');
  await go(s, '5번 상자를 세었어요');
  await expect(heading(s)).toHaveText('2개가 모자라요');
  await go(s, '2개 더 찍기');
  await go(s, '넣었어요. 마지막 상자 다시 세기');
  await go(s, '5번 상자를 세었어요');
  await expect(heading(s)).toHaveText('500개, 주문과 같아요');
  await go(s, '안에 든 것 보기');
  await go(s, '같아요');
  await s.getByLabel('손님이 말한 네 자리').fill('1111');
  await go(s, '건네기');
  await said(s, '번호가 달라요. 주문서를 함께 봐요');
  await s.getByLabel('손님이 말한 네 자리').fill('0482');
  await go(s, '건네기');
  await expect(heading(s)).toHaveText('500개를 건넸어요');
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
