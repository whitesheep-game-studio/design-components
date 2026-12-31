import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 볼링·당구장 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'lane-board shoe-loan ball-fit score-fix pin-jam table-clock cue-check cloth-care'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();
const chip = (s: Stage, group: RegExp, v: string) => s.getByRole('group', { name: group }).getByRole('button', { name: v, exact: true }).click();
const button = (s: Stage, name: string | RegExp) => s.getByRole('button', { name });

test('waiting guests get a fitting lane, and wet or stopped lanes are not free', async ({ page }) => {
  const s = await open(page, 'lane-board');
  await expect(heading(s)).toHaveText('21번 손님은 2번 레인');
  await go(s, '2번에 보내기');
  await expect(heading(s)).toHaveText('22번 손님은 5·6번 레인');
  await go(s, '5·6번에 보내기');
  await expect(heading(s)).toHaveText('23번 손님은 조금 기다려요');
  await go(s, /^8번, 젖음/);
  await go(s, '닦고 말랐어요');
  await expect(heading(s)).toHaveText('23번 손님은 8번 레인');
});

test('taking a later guest first shows who waited longer', async ({ page }) => {
  const s = await open(page, 'lane-board');
  await chip(s, /기다리는 손님/, '23번, 2명');
  await expect(s.getByText('먼저 온 21번이 6분째 기다려요.', { exact: true })).toBeVisible();
});

test('shoes count as free only after they are touched and dry', async ({ page }) => {
  const s = await open(page, 'shoe-loan');
  await go(s, /^265, 없음/);
  await expect(heading(s)).toHaveText('265은 지금 없어요');
  await chip(s, /할 일/, '돌아온 신발');
  await chip(s, /밑창은/, '젖었어요');
  await expect(s.getByText('오후 7시 50분쯤', { exact: true })).toBeVisible();
  await chip(s, /할 일/, '빌려주기');
  await expect(button(s, /^265, 없음/)).toBeVisible();
  await chip(s, /할 일/, '돌아온 신발');
  await go(s, '14번 만져 보니 말랐어요');
  await chip(s, /할 일/, '빌려주기');
  await go(s, /^265, 1켤레/);
  await go(s, '1켤레 빌려주기');
  await expect(heading(s)).toHaveText('1켤레를 빌려줬어요');
});

test('a ball is fitted one answer at a time', async ({ page }) => {
  const s = await open(page, 'ball-fit');
  await chip(s, /손님은/, '처음이에요');
  await chip(s, /들어 보니/, '무거워요');
  await expect(s.getByText('9파운드, 4.1kg이에요', { exact: true })).toBeVisible();
  await chip(s, /들어 보니/, '편해요');
  await chip(s, /엄지는/, '꽉 껴요');
  await chip(s, /엄지는/, '편하게 빠져요');
  await chip(s, /틈은/, '연필 하나쯤이요');
  await expect(heading(s)).toHaveText('9파운드, 보라 공');
  await expect(s.getByText('2번 칸, 엄지 구멍 큼', { exact: true })).toBeVisible();
});

test('a sore wrist rests first', async ({ page }) => {
  const s = await open(page, 'ball-fit');
  await chip(s, /손님은/, '아이예요');
  await chip(s, /들어 보니/, '팔이나 손목이 아파요');
  await expect(heading(s)).toHaveText('먼저 쉬어요');
  await go(s, '굴림대로 해 볼래요');
  await expect(heading(s)).toHaveText('굴림대를 써요');
});

test('a corrected pin changes every total after it, before saving', async ({ page }) => {
  const s = await open(page, 'score-fix');
  await expect(button(s, '고친 점수 저장')).toBeDisabled();
  await expect(button(s, '8번 핀, 앞에서 넘어짐')).toBeDisabled();
  await go(s, '10번 핀, 서 있음');
  await expect(heading(s)).toHaveText('합계가 88에서 95');
  await expect(button(s, '7프레임, 7 −, 합계 95')).toBeVisible();
  await go(s, '고친 점수 저장');
  await expect(heading(s)).toHaveText('점수를 고쳤어요');
  await go(s, '되돌리기');
  await expect(button(s, '7프레임, 7 −, 합계 88')).toBeVisible();
});

test('a strike removes the second ball, and an unfinished bonus stays empty', async ({ page }) => {
  const s = await open(page, 'score-fix');
  await chip(s, /던진 차례/, '첫 번째');
  await go(s, '모두 넘어졌어요');
  await expect(s.getByRole('group', { name: /던진 차례/ }).getByRole('button')).toHaveCount(1);
  await expect(button(s, '8프레임, 9 /, 합계 아직')).toBeVisible();
  await state(page, '열 번째');
  await expect(button(s, '10프레임, 9 / X, 합계 131')).toBeVisible();
});

test('nobody goes in before power, lock and test, and nothing restarts while someone is inside', async ({ page }) => {
  const s = await open(page, 'pin-jam');
  await go(s, '멈추고 말했어요');
  await chip(s, /기계 정비를/, '배웠어요');
  await go(s, '껐어요');
  await go(s, '걸었어요');
  await go(s, '움직였어요');
  await expect(heading(s)).toHaveText('아직 전기가 살아 있어요');
  await go(s, '다시 껐어요');
  await go(s, '걸었어요');
  await go(s, '안 움직여요');
  await expect(heading(s)).toHaveText('정비 담당 1 들어가 있음');
  await expect(button(s, /켜/)).toHaveCount(0);
  await go(s, '꺼내고 나왔어요');
  await expect(button(s, '자물쇠 풀러 가기')).toBeDisabled();
  for (const n of ['사람이 모두 나왔어요', '손과 연장을 모두 뺐어요', '덮개를 닫았어요']) await s.getByRole('checkbox', { name: n }).check();
  await go(s, '자물쇠 풀러 가기');
  await go(s, '또 걸렸어요');
  await expect(heading(s)).toHaveText('레인을 닫고 맡겨요');
});

test('without training the lane is left alone, and a hurt person comes first', async ({ page }) => {
  const s = await open(page, 'pin-jam');
  await go(s, '멈추고 말했어요');
  await chip(s, /기계 정비를/, '배우지 않았어요');
  await expect(heading(s)).toHaveText('뒤로 가지 말고 불러요');
  await go(s, '다쳤어요');
  await expect(heading(s)).toHaveText('전원부터 꺼요');
  await go(s, '껐어요');
  await expect(s.getByRole('link', { name: '119에 전화하기' })).toBeVisible();
});

test('the price is known before the end, and shop stops are taken off', async ({ page }) => {
  const s = await open(page, 'table-clock');
  await expect(heading(s)).toHaveText('12,000원');
  await expect(s.getByText('1시간 13분 쳤어요. 7분 뒤에 13,500원이에요', { exact: true })).toBeVisible();
  for (let i = 0; i < 3; i++) await go(s, '가게 탓으로 멈춘 시간 늘리기');
  await expect(heading(s)).toHaveText('9,000원');
  await go(s, '끝내고 셈하기');
  for (let i = 0; i < 5; i++) await go(s, '사람 수 늘리기');
  await expect(s.locator('.bw-share')).toHaveText('6명은 1,200원, 한 명은 1,800원');
  await go(s, '다 받았어요');
  await go(s, '다른 당구대 보기');
  await expect(heading(s)).toHaveText('8,800원');
  await expect(button(s, '2번')).toHaveCount(0);
});

test('a cracked cue is pulled at once, and small things wait for a fix', async ({ page }) => {
  const s = await open(page, 'cue-check');
  await chip(s, /몸통/, '없어요');
  await chip(s, /하얀 곳/, '금이 갔어요');
  await expect(heading(s)).toHaveText('1번은 빼 둬요');
  await go(s, '빼 두고 다음 큐');
  for (const [g, v] of [[/몸통/, '없어요'], [/하얀 곳/, '괜찮아요'], [/이음새/, '단단해요'], [/가죽 끝/, '얇아요'], [/굴려 보기/, '조금 흔들려요']] as const) await chip(s, g, v);
  await expect(s.getByText('가죽 갈기, 휘었는지 자로 재기', { exact: true })).toBeVisible();
  await go(s, '손볼 칸에 두고 다음 큐');
  await go(s, '2번, 손보기');
  await go(s, '손보고 다시 걸었어요');
  await expect(heading(s)).toHaveText('2번은 괜찮음');
  await go(s, '살피던 큐로');
  await expect(s.getByText('3번 큐, 몸통', { exact: true })).toBeVisible();
});

test('the cloth is brushed one way, and a spill is blotted before going on', async ({ page }) => {
  const s = await open(page, 'cloth-care');
  await go(s, '이 줄 했어요');
  await go(s, '음료를 쏟았어요');
  await go(s, '물기가 안 묻어나요');
  await go(s, '다 말랐어요');
  await expect(heading(s)).toHaveText('2번째 줄을 솔질해요');
  for (let i = 0; i < 4; i++) await go(s, '이 줄 했어요');
  await go(s, '빨아들였어요');
  await expect(button(s, '공을 올렸어요')).toBeDisabled();
  await s.getByRole('checkbox', { name: /공이 다 말랐어요/ }).check();
  await go(s, '공을 올렸어요');
  await go(s, '닦았어요');
  await go(s, '손질한 것 적기');
  await expect(heading(s)).toHaveText('적었어요');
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
