import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 안경점 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'eye-ask lens-compare lens-numbers frame-fit lens-plan glasses-handover contact-teach glasses-fix'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();

const chip = (s: Stage, group: RegExp, v: string) => s.getByRole('group', { name: group }).getByRole('button', { name: v, exact: true }).click();

test('a sudden change stops the measuring, and no sign is not called healthy', async ({ page }) => {
  const s = await open(page, 'eye-ask');
  await go(s, '눈 재러 가기');
  await expect(s.getByText('손님의 대답을 골라 주세요')).toBeVisible();
  await chip(s, /번쩍이거나/, '네');
  await expect(heading(s)).toHaveText('재지 말고 지금 안과로 가요');
  await expect(s.getByRole('button', { name: '눈 재러 가기' })).toHaveCount(0);
  await chip(s, /번쩍이거나/, '아니요');
  await chip(s, /어린가요/, '네');
  await chip(s, /받은 종이/, '있어요');
  await chip(s, /빨간가요/, '아니요');
  await chip(s, /흐려졌나요/, '잘 모르겠어요');
  await chip(s, /다니고 있나요/, '아니요');
  await go(s, '눈 재러 가기');
  await expect(s.getByText('쉬운 말로 다시 여쭤 보고 골라 주세요')).toBeVisible();
  await chip(s, /흐려졌나요/, '아니요');
  await go(s, '눈 재러 가기');
  await expect(heading(s)).toHaveText('이제 눈을 재요');
  await expect(s.getByText(/건강하다는 뜻은 아니에요/)).toBeVisible();
});

test('a child without a paper goes to the eye doctor first', async ({ page }) => {
  const s = await open(page, 'eye-ask');
  await state(page, '어린이');
  await chip(s, /받은 종이/, '없어요');
  await go(s, '안과에 먼저 가기로 적기');
  await expect(s.getByText('어린이라 안과에서 먼저 재요')).toBeVisible();
});

test('both views are seen before an answer, and an answer can be taken back', async ({ page }) => {
  const s = await open(page, 'lens-compare');
  await go(s, '가 쪽이 나아요');
  await expect(s.getByText('두 가지를 다 본 뒤에 골라 주세요')).toBeVisible();
  await expect(s.getByRole('button', { name: '나 보기' })).toBeFocused();
  const turn = async (v: string) => { await go(s, '나 보기'); await go(s, v); };
  await turn('비슷해요');
  await expect(heading(s)).toHaveText('오른쪽 눈, 2번째');
  await go(s, '하나 전으로');
  await expect(heading(s)).toHaveText('오른쪽 눈, 1번째');
  for (const v of ['가 쪽이 나아요', '나 쪽이 나아요', '비슷해요']) await turn(v);
  await expect(heading(s)).toHaveText('이제 왼쪽 눈이에요');
  await go(s, '잠깐 쉬기');
  await go(s, '이어서 보기');
  for (let i = 0; i < 3; i++) await turn('비슷해요');
  await expect(heading(s)).toHaveText('두 눈을 다 봤어요');
});

test('the sign is always picked, and an odd number is asked about, never changed', async ({ page }) => {
  const s = await open(page, 'lens-numbers');
  const right = s.getByRole('region', { name: /오른쪽 눈/ }), left = s.getByRole('region', { name: /왼쪽 눈/ });
  const save = () => go(s, '도수 저장하기');
  await go(s, '한 달 안');
  await right.getByLabel(/도수 \(SPH\)/).fill('2.60');
  await left.getByLabel(/도수 \(SPH\)/).fill('2.25');
  await s.getByLabel(/눈 사이/).fill('63');
  await save();
  await expect(s.getByText(/0\.25씩 커지고 보통 20/)).toBeVisible();
  await expect(right.getByLabel(/도수 \(SPH\)/)).toHaveValue('2.60');
  await right.getByLabel(/도수 \(SPH\)/).fill('2.50');
  await save();
  await expect(right.getByText('더하기인지 빼기인지 골라 주세요')).toBeVisible();
  await right.getByRole('button', { name: '빼기 −' }).click();
  await expect(right.getByLabel(/축/)).toHaveCount(0);
  await right.getByLabel(/난시 \(CYL\)/).fill('0.75');
  await right.getByRole('group', { name: '난시 부호' }).getByRole('button', { name: '빼기 −' }).click();
  await left.getByRole('button', { name: '더하기 +' }).click();
  await save();
  await expect(s.getByText(/난시가 있으면 축이 있어야 해요/)).toBeVisible();
  await right.getByLabel(/축/).fill('180');
  await expect(s.getByText('한쪽은 더하기, 한쪽은 빼기예요')).toBeVisible();
  await save();
  await expect(s.getByText('종이와 견준 뒤에 눌러 주세요')).toBeVisible();
  await left.getByRole('button', { name: '빼기 −' }).click();
  await expect(s.getByText('다시 볼 것')).toHaveCount(0);
  await save();
  await expect(heading(s)).toHaveText('도수를 저장했어요');
  await expect(s.getByText('−2.50, 난시 −0.75, 축 180')).toBeVisible();
});

test('a spot that cannot be fixed offers a bigger frame first', async ({ page }) => {
  const s = await open(page, 'frame-fit');
  await go(s, '이 테로 하기');
  await expect(s.getByText('편한지 골라 주세요')).toBeVisible();
  await chip(s, /코에 닿는 곳/, '불편해요');
  await chip(s, /귀 뒤/, '편해요');
  await chip(s, /웃을 때 볼/, '편해요');
  await chip(s, /관자놀이/, '불편해요');
  await expect(heading(s)).toHaveText('이 테는 옆이 좁아요');
  await go(s, '한 치수 큰 테 써 보기');
  await expect(heading(s)).toHaveText('여쭤 볼 곳 4군데');
  for (const x of [/코에 닿는 곳/, /귀 뒤/, /웃을 때 볼/]) await chip(s, x, '편해요');
  await chip(s, /관자놀이/, '불편해요');
  await go(s, '이 테로 하기');
  await expect(s.getByText('고친 뒤에 다시 써 보고 눌러 주세요')).toBeVisible();
  await go(s, '고쳤어요');
  await go(s, '이 테로 하기');
  await expect(heading(s)).toHaveText('이 테로 하기로 했어요');
});

test('the cheapest lens that does the job comes first, with nothing picked', async ({ page }) => {
  const s = await open(page, 'lens-plan');
  await go(s, '멀리 볼 때');
  await expect(s.getByRole('radio').first()).toHaveAccessibleName(/보통 안경알, 40,000원/);
  await expect(s.locator('input:checked')).toHaveCount(0);
  await s.getByRole('radio').first().check();
  await go(s, '둘 다');
  await expect(s.getByRole('radio').first()).toHaveAccessibleName(/멀리와 가까이가 함께/);
  await expect(s.getByText(/하나만 또렷해요/)).toBeVisible();
  await go(s, '멀리 볼 때');
  await s.getByLabel(/긁힘이 덜/).check();
  await go(s, '110,000원에 맞추기');
  await expect(heading(s)).toHaveText('안경을 맞췄어요');
});

test('glasses that differ from the order are not handed over', async ({ page }) => {
  const s = await open(page, 'glasses-handover');
  await expect(s.getByRole('button', { name: '안경 건네기' })).toHaveCount(0);
  await state(page, '주문과 다름');
  await expect(s.getByRole('button', { name: '안경 건네기' })).toHaveCount(0);
  await go(s, '다시 만들기로 적기');
  await expect(heading(s)).toHaveText('오늘은 건네지 않아요');
  await state(page, '정상');
  await go(s, '만든 안경 재기');
  await chip(s, /멀리/, '괜찮아요');
  await chip(s, /손에 든/, '괜찮아요');
  await chip(s, /걸어 보니/, '어지러워요');
  await go(s, '안경 건네기');
  await expect(s.getByText('다시 볼지, 써 볼지 골라 주세요')).toBeVisible();
  await s.getByRole('radio', { name: /며칠 써 보고/ }).check();
  await expect(s.getByText(/운전하지 말고/)).toBeVisible();
  await go(s, '안경 건네기');
  await expect(heading(s)).toHaveText('안경을 건넸어요');
});

test('lenses go home only after both were taken out alone', async ({ page }) => {
  const s = await open(page, 'contact-teach');
  await expect(s.getByText(/바로 빼고 안과에 가세요/)).toBeVisible();
  for (let i = 0; i < 4; i++) await go(s, '스스로 했어요');
  await go(s, '아직 어려워요');
  await expect(s.getByText(/혼자 뺄 수 있을 때까지는/).first()).toBeVisible();
  await expect(s.getByRole('button', { name: '렌즈 가져가기' })).toHaveCount(0);
  for (let i = 0; i < 2; i++) await go(s, '스스로 했어요');
  await go(s, '렌즈 가져가기');
  await expect(s.getByText('손님이 함께 읽고 직접 눌러 주세요')).toBeVisible();
  await s.getByLabel(/읽고 들었어요/).check();
  await go(s, '렌즈 가져가기');
  await expect(heading(s)).toHaveText('렌즈를 가져가셨어요');
  await state(page, '날이 지남');
  await expect(s.locator('.wc').getByRole('button')).toHaveCount(0);
});

test('the risk is told and agreed before bending, and a break is not hidden', async ({ page }) => {
  const s = await open(page, 'glasses-fix');
  await s.getByRole('radio', { name: /벌어졌어요/ }).check();
  await go(s, '고쳐 주세요');
  await expect(s.getByText('손님이 듣고 직접 눌러 주세요')).toBeVisible();
  await s.getByLabel(/들었고, 고쳐 주세요/).check();
  await go(s, '고쳐 주세요');
  await go(s, '부러졌어요');
  await expect(heading(s)).toHaveText('고치다가 다리가 부러졌어요');
  await expect(s.getByText('없어요', { exact: true })).toBeVisible();
  await state(page, '못 고침');
  await expect(s.getByRole('button', { name: '고쳐 주세요' })).toHaveCount(0);
  await go(s, '그대로 돌려드리기');
  await expect(heading(s)).toHaveText('고치지 않고 돌려드렸어요');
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
