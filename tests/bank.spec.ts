import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 은행 창구 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'counter-call cash-out-check limit-lift agent-visit estate-deposit wrong-transfer worn-money terms-explain'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();

test('a number that is not here is called twice, then kept', async ({ page }) => {
  const s = await open(page, 'counter-call');
  await go(s, '41번 부르기');
  await expect(heading(s)).toHaveText('41번을 불렀어요');
  await expect(heading(s)).toBeFocused();
  await expect(s.getByRole('button', { name: /뒤로 미루기/ })).toHaveCount(0);
  await expect(s.getByRole('button', { name: '44번 먼저 모시기' })).toBeDisabled();
  await go(s, '안 계세요. 한 번 더 부르기');
  await go(s, '안 계세요. 뒤로 미루기');
  await expect(heading(s)).toHaveText('다음은 43번이에요');
  await go(s, '41번, 돌아오셔서 부르기');
  await go(s, '오셨어요');
  await go(s, '일을 마쳤어요');
  await go(s, '46번 먼저 모시기');
  await expect(heading(s)).toHaveText('46번을 불렀어요');
});

test('one sign takes the pay-out button away', async ({ page }) => {
  const s = await open(page, 'cash-out-check');
  await expect(s.locator('[aria-pressed=true]')).toHaveCount(0);
  await go(s, '돈을 내줬다고 적기');
  await expect(s.getByText('손님의 대답을 골라 주세요')).toBeVisible();
  const pick = (q: RegExp, v: string) => s.getByRole('group', { name: q }).getByRole('button', { name: v, exact: true }).click();
  await pick(/전화로/, '아니요');
  await pick(/스스로/, '네');
  await pick(/다르게/, '아니요');
  await pick(/건넬/, '아니요');
  await expect(s.getByText(/신호가 없어도 속는 돈일 수 있어요/)).toBeVisible();
  await pick(/스스로/, '잘 모르겠어요');
  await expect(s.getByRole('button', { name: '돈을 내줬다고 적기' })).toHaveCount(0);
  await go(s, '멈추고 살피기');
  await expect(heading(s)).toHaveText(/잠깐 멈춰요/);
  await expect(s.getByRole('button', { name: /찾기/ })).toHaveCount(0);
  await go(s, /112에 전화하기/);
  await expect(s.getByText('112 전화를 눌렀어요')).toBeVisible();
  await go(s, '책임자 부르기');
  await go(s, '오늘은 찾지 않기');
  await expect(heading(s)).toHaveText('오늘은 찾지 않기로 했어요');
});

test('one paper is enough, and none still leaves something to do today', async ({ page }) => {
  const s = await open(page, 'limit-lift');
  await go(s, '풀어 달라고 부탁하기');
  await expect(s.getByText('쓰는 까닭을 하나 골라 주세요')).toBeVisible();
  await go(s, '가게 하기');
  await go(s, '가져온 서류가 없어요');
  await expect(s.getByText('오늘은 창구에서 3,000,000원까지 찾거나 보낼 수 있어요')).toBeVisible();
  await go(s, '서류를 다시 보기');
  await s.getByLabel(/다른 서류/).check();
  await go(s, '풀어 달라고 부탁하기');
  await expect(s.getByLabel('어떤 서류인가요?')).toBeFocused();
  await s.getByLabel('어떤 서류인가요?').fill('가게 임대 계약서');
  await go(s, '풀어 달라고 부탁하기');
  await expect(heading(s)).toHaveText('한도를 풀어 달라고 부탁했어요');
  await expect(s.getByText('가게 임대 계약서')).toBeVisible();
});

test('owner-only work is said before any paper is asked', async ({ page }) => {
  const s = await open(page, 'agent-visit');
  await s.getByRole('radio', { name: /비밀번호/ }).check();
  await expect(heading(s)).toHaveText('이 일은 본인만 할 수 있어요');
  await expect(s.locator('.ph-pairs, .is-filled')).toHaveCount(0);
  await s.getByRole('radio', { name: /돈 찾기/ }).check();
  const pick = (t: string, v: string) => s.locator('.ph-pairs > li', { hasText: t }).getByRole('button', { name: v, exact: true }).click();
  await pick('맡긴다고 쓴 글', '있어요');
  await pick('맡긴 분의 신분증', '있어요');
  await pick('오신 분의 신분증', '있어요');
  await go(s, '일 이어 가기');
  await expect(s.getByText('통화했는지 골라 주세요')).toBeVisible();
  await pick('계좌 주인과 전화', '못 했어요');
  await expect(s.getByRole('button', { name: '일 이어 가기' })).toHaveCount(0);
  await go(s, '다음에 할 것 적어 주기');
  await expect(heading(s)).toHaveText('다음에 할 것을 적어 드렸어요');
});

test('money waits for every heir, and shares are never told', async ({ page }) => {
  const s = await open(page, 'estate-deposit');
  await expect(s.getByText(/몫|비율|분의 1/)).toHaveCount(0);
  await s.getByLabel('돌아가신 분의 기본증명서').check();
  await s.getByLabel('돌아가신 분의 가족관계증명서').check();
  await s.getByRole('group', { name: /박나무/ }).getByRole('button', { name: '글로 맡겼어요' }).click();
  await s.getByRole('group', { name: /박이슬/ }).getByRole('button', { name: '뜻이 달라요' }).click();
  await expect(s.getByRole('button', { name: '돈 내주는 일로 넘기기' })).toHaveCount(0);
  await expect(s.getByText(/은행은 누가 얼마를 받는지 정하지 않아요/)).toBeVisible();
  await s.getByRole('group', { name: /박이슬/ }).getByRole('button', { name: '함께 왔어요' }).click();
  await go(s, '돈 내주는 일로 넘기기');
  await expect(heading(s)).toHaveText('돈을 내주는 일로 넘겼어요');
});

test('a tricked transfer puts 112 first, a mistake promises nothing', async ({ page }) => {
  const s = await open(page, 'wrong-transfer');
  await expect(s.getByText(/받은 분이 좋다고 해야 돌아와요/)).toBeVisible();
  await go(s, '돌려 달라고 부탁하기');
  await expect(s.getByText('까닭을 하나 골라 주세요')).toBeVisible();
  await s.getByRole('radio', { name: /속아서/ }).check();
  await expect(s.getByRole('button', { name: '돌려 달라고 부탁하기' })).toHaveCount(0);
  await expect(s.getByRole('button', { name: /112에 전화하기/ })).toBeVisible();
  await go(s, '내 계좌 멈추기');
  await expect(heading(s)).toHaveText('내 계좌를 멈췄어요');
  await state(page, '정상');
  await s.getByRole('radio', { name: /잘못 눌렀어요/ }).check();
  await go(s, '돌려 달라고 부탁하기');
  await expect(heading(s)).toHaveText('돌려 달라고 부탁했어요');
  await state(page, '싫다고 함');
  await expect(s.getByText(/예금보험공사/)).toBeVisible();
});

test('every torn note stays on the list with its reason', async ({ page }) => {
  const s = await open(page, 'worn-money');
  await go(s, '이 장 더하기');
  await expect(s.getByText('얼마짜리인지 골라 주세요')).toBeVisible();
  const add = async (face: string, size: RegExp) => { await go(s, face); await s.getByRole('radio', { name: size }).check(); await go(s, '이 장 더하기'); };
  await add('50,000원', /4분의 3 이상/);
  await add('5,000원', /4분의 3 미만/);
  await add('1,000원', /5분의 2 미만/);
  await expect(heading(s)).toHaveText('바꿔 드릴 돈 52,500원');
  await expect(s.getByRole('listitem').filter({ hasText: '5분의 2 미만' })).toContainText('0원');
  await go(s, '3번째 1,000원, 빼기');
  await go(s, '52,500원 바꿔 주기');
  await expect(heading(s)).toHaveText('52,500원을 바꿔 드렸어요');
  await state(page, '가려내기 어려움');
  await expect(s.getByText(/가짜|위조/)).toHaveCount(0);
  await expect(s.getByRole('button', { name: '책임자에게 넘기기' })).toBeVisible();
});

test('joining appears only after each point is understood', async ({ page }) => {
  const s = await open(page, 'terms-explain');
  await expect(s.getByRole('button', { name: /모두/ })).toHaveCount(0);
  await expect(s.locator('.ph-pairs > li').first()).toContainText('잃을 수 있어요');
  const pick = (t: RegExp, v: string) => s.getByRole('group', { name: t }).getByRole('button', { name: v, exact: true }).click();
  await pick(/맡긴 돈을/, '알겠다고 했어요');
  await pick(/나라가/, '다시 설명해 달라고 했어요');
  await expect(s.getByText('이렇게 말해 보세요')).toBeVisible();
  await pick(/3년/, '알겠다고 했어요');
  await expect(s.getByRole('button', { name: '가입하기' })).toHaveCount(0);
  await pick(/나라가/, '알겠다고 했어요');
  const join = s.getByRole('button', { name: '가입하기' }), think = s.getByRole('button', { name: '더 생각하고 오기' });
  expect((await join.boundingBox())!.width).toBeCloseTo((await think.boundingBox())!.width, 0);
  await join.click();
  await expect(heading(s)).toHaveText('가입했어요');
  await expect(s.getByText(/2027년 1월 4일까지는/)).toBeVisible();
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
