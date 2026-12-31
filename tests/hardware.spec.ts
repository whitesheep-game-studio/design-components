import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 철물점·열쇠 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'wall-fix bolt-match key-copy door-open lock-measure rope-load strip-load fume-sale'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();
const chip = (s: Stage, group: RegExp, v: string) => s.getByRole('group', { name: group }).getByRole('button', { name: v, exact: true }).click();
const button = (s: Stage, name: string | RegExp) => s.getByRole('button', { name });

const said = (s: Stage, text: string) => expect(s.getByText(text, { exact: true }).first()).toBeVisible();

const tick = (s: Stage, name: string | RegExp) => s.getByRole('checkbox', { name }).check();

const more = async (s: Stage, name: RegExp, n: number) => { for (let i = 0; i < n; i++) await s.getByRole('button', { name }).click(); };

test('the wall comes first and only a share of the printed weight is used', async ({ page }) => {
  const s = await open(page, 'wall-fix');
  await expect(button(s, /무게/)).toHaveCount(0);
  await go(s, '콘크리트');
  await expect(heading(s)).toHaveText('콘크리트 칼블록과 나사 1개');
  await more(s, /무게 늘리기/, 5);
  await expect(heading(s)).toHaveText('콘크리트 칼블록과 나사 2개');
  await go(s, '2개로 고르기');
  await expect(heading(s)).toHaveText('뚫기 전에 말해 줘요');
});

test('a heavy thing on plasterboard goes to the stud, an unknown wall gets nothing', async ({ page }) => {
  const s = await open(page, 'wall-fix');
  await go(s, '모르겠어요');
  await go(s, '통통 울려요');
  await expect(heading(s)).toHaveText('석고 보드 앵커 2개');
  await more(s, /무게 늘리기/, 2);
  await expect(heading(s)).toHaveText('벽 속 기둥에 박아요');
  await go(s, '벽 다시 고르기');
  await go(s, '모르겠어요');
  await go(s, '그래도 모르겠어요');
  await expect(heading(s)).toHaveText('벽을 알아보고 다시 와요');
});

test('two close bolts are told apart by the pitch and turned by hand', async ({ page }) => {
  const s = await open(page, 'bolt-match');
  await expect(heading(s)).toHaveText('2가지가 비슷해요');
  await go(s, '산 간격 재기');
  await chip(s, /딱 물린 자/, '1인치에 18산');
  await chip(s, /머리 숫자/, '10.9');
  await go(s, '한 바퀴 돌았어요');
  await go(s, '걸려요');
  await expect(heading(s)).toHaveText('멈추고 다시 재요');
  await go(s, '굵기부터 다시 재기');
  await go(s, '산 간격 재기');
  await chip(s, /딱 물린 자/, '1.25mm');
  await chip(s, /머리 숫자/, '10.9');
  await more(s, /한 바퀴 돌았어요/, 3);
  await expect(heading(s)).toHaveText('M8 너트를 줘요');
  await said(s, '머리에 10.9가 있는 것만 줘요. 낮은 것으로 바꾸지 않아요');
});

test('a marked key is not cut and a cut key is not called right before the door', async ({ page }) => {
  const s = await open(page, 'key-copy');
  await go(s, '글이 있어요');
  await expect(heading(s)).toHaveText('이 열쇠는 깎지 않아요');
  await go(s, '다른 열쇠 보기');
  await go(s, '그런 글이 없어요');
  await go(s, '복사했거나 몰라요');
  await go(s, '이것으로 해 달래요');
  await tick(s, /홈이 같아요/);
  await expect(button(s, '손님에게 주기')).toBeDisabled();
  await tick(s, /쇳가루/);
  await go(s, '손님에게 주기');
  await expect(heading(s)).toHaveText('문에서 돌려 보게 해요');
  await go(s, '안 돌아간대요');
  await go(s, '처음 열쇠로 다시 깎기');
  await expect(button(s, '손님에게 주기')).toBeDisabled();
});

test('somebody in danger comes before any question about who it is', async ({ page }) => {
  const s = await open(page, 'door-open');
  await go(s, '있거나 모르겠어요');
  await expect(s.getByRole('link', { name: '119에 전화' })).toHaveAttribute('href', 'tel:119');
  await expect(button(s, /신분증/)).toHaveCount(0);
});

test('nobody is let in on words alone and the look inside can stop it', async ({ page }) => {
  const s = await open(page, 'door-open');
  await go(s, '없어요');
  await go(s, '가진 것이 없어요');
  await go(s, '안 받거나 모른대요');
  await expect(heading(s)).toHaveText('경찰과 함께만 열어요');
  await go(s, '경찰이 와서 확인했어요');
  await tick(s, /여는 값/);
  await expect(button(s, '해 달래요')).toBeDisabled();
  await tick(s, /망가질 수/);
  await go(s, '해 달래요');
  await go(s, '열었어요');
  await go(s, '다르거나 안 보여 줘요');
  await expect(s.getByRole('link', { name: '112에 전화' })).toBeVisible();
});

test('one size that is off means it does not fit', async ({ page }) => {
  const s = await open(page, 'lock-measure');
  await go(s, '당겨서 여는 철문');
  await expect(heading(s)).toHaveText('세 곳이 모두 맞아요');
  await more(s, /문 두께 줄이기/, 3);
  await expect(heading(s)).toHaveText('이 도어록은 안 맞아요');
  await said(s, '안 맞는 곳: 문 두께');
  await expect(button(s, '이것으로 고르기')).toHaveCount(0);
});

test('new holes in a fire door are asked about first', async ({ page }) => {
  const s = await open(page, 'lock-measure');
  await go(s, '당겨서 여는 철문');
  await more(s, /구멍 사이 늘리기/, 1);
  await go(s, '뚫어도 되는지 보기');
  await go(s, '맞거나 모르겠어요');
  await expect(heading(s)).toHaveText('뚫지 않고 먼저 물어요');
  await go(s, '뚫어도 된다고 들었어요');
  await go(s, '빌린 집이에요');
  await go(s, '그래도 된다고 했대요');
  await said(s, '떼어 낸 것과 나사는 버리지 않아요');
});

test('rope is chosen by the working load, less with a knot, never for people', async ({ page }) => {
  const s = await open(page, 'rope-load');
  await go(s, /사람이 매달리거나/);
  await expect(heading(s)).toHaveText('사람에게 쓸 줄은 팔지 않아요');
  await go(s, '처음부터 다시 고르기');
  await go(s, '매달기');
  await expect(heading(s)).toHaveText('30kg에 맞는 줄 2가지');
  await more(s, /무게 늘리기/, 4);
  await tick(s, /매듭을 지어/);
  await expect(heading(s)).toHaveText('50kg에 맞는 줄 1가지');
  await said(s, '10kg 모자라요');
  await said(s, '무게를 몰라요');
  await expect(button(s, /표시 없는 줄 고르기/)).toHaveCount(0);
});

test('watts are added up to a line under the limit and a heater goes to the wall', async ({ page }) => {
  const s = await open(page, 'strip-load');
  await tick(s, /전기난로/);
  await expect(heading(s)).toHaveText('460W, 줄 안이에요');
  await said(s, '전기난로: 더하지 않았어요. 벽 콘센트에 혼자 꽂아요');
  await tick(s, /전기 주전자/);
  await expect(heading(s)).toHaveText('20W가 넘어요');
  await expect(button(s, '이 멀티탭으로 고르기')).toBeDisabled();
  await s.getByRole('checkbox', { name: /모니터/ }).uncheck();
  await tick(s, /선물 받은 조명/);
  await expect(heading(s)).toHaveText('와트를 보고 와야 해요');
});

test('age first, two bags, and every warning said before the sale', async ({ page }) => {
  const s = await open(page, 'fume-sale');
  await go(s, '신분증이 없어요');
  await go(s, '빼고 이어서 하기');
  await expect(heading(s)).toHaveText('따로 담아요');
  await go(s, '따로 담았어요');
  await tick(s, /창문/);
  await tick(s, /불 가까이/);
  await expect(button(s, '팔기')).toBeDisabled();
  await tick(s, /섞지/);
  await go(s, '팔기');
  await expect(heading(s)).toHaveText('팔았어요');
  await said(s, '나머지 물건만 팔았어요');
});

test('a sale that was not written keeps what was said', async ({ page }) => {
  const s = await open(page, 'fume-sale');
  await state(page, '실패');
  await said(s, '적지 못했어요. 말한 것은 그대로 있어요');
  await expect(s.getByRole('checkbox', { checked: true })).toHaveCount(3);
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
