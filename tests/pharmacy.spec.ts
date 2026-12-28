import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 약국 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'dispense-check prescription-query substitute-offer dose-label medicine-counsel medicine-overlap controlled-count medicine-disposal'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();

test('a wrong medicine cannot be handed on, and another person looks again', async ({ page }) => {
  const s = await open(page, 'dispense-check');
  await expect(s.getByRole('button', { name: /모두 맞/ })).toHaveCount(0);
  await state(page, '비슷한 이름');
  await expect(s.locator('.ph-pairs > li').first()).toContainText('혈압에 쓰는 약');
  await expect(s.locator('.ph-diff').first()).toHaveText('비');
  await expect(s.getByRole('button', { name: '다른 약사에게 넘기기' })).toHaveCount(0);
  await go(s, '가루비정, 고쳐 담고 다시 읽기');
  await go(s, '단비시럽, 바코드 읽기');
  await go(s, '다른 약사에게 넘기기');
  await expect(s.getByRole('radio', { name: /가람 약사/ })).toBeDisabled();
  await go(s, '다시 보기 마치기');
  await expect(s.getByText('다시 보는 사람을 골라 주세요')).toBeVisible();
  await s.getByRole('radio', { name: '나래 약사' }).check();
  await go(s, '다시 보기 마치기');
  await expect(s.getByRole('checkbox').first()).toBeFocused();
  for (const c of await s.getByRole('checkbox').all()) await c.check();
  await go(s, '다시 보기 마치기');
  await expect(heading(s)).toHaveText('두 사람이 모두 봤어요');
  await state(page, '바코드를 못 읽음');
  await go(s, '단비시럽, 이름과 세기를 눈으로 봤어요');
  await go(s, '다른 약사에게 넘기기');
  await expect(s.getByText(/바코드를 읽지 못했어요/)).toBeVisible();
});

test('only the doctor changes a prescription, and the old one stays', async ({ page }) => {
  const s = await open(page, 'prescription-query');
  await go(s, '푸른의원에 전화하기');
  await expect(heading(s)).toHaveText('의사의 답을 기다려요');
  await go(s, '답 남기기');
  await expect(s.getByLabel('답한 사람')).toBeFocused();
  await s.getByLabel('답한 사람').fill('한결 의사');
  await s.getByRole('radio', { name: '바꿔 주세요' }).check();
  await expect(s.getByLabel('바뀐 먹는 법')).toHaveValue('');
  await go(s, '답 남기기');
  await expect(s.getByLabel('바뀐 먹는 법')).toBeFocused();
  await s.getByLabel('바뀐 먹는 법').fill('한 번에 1알');
  await go(s, '답 남기기');
  await expect(heading(s)).toHaveText('의사의 답으로 바뀌었어요');
  await expect(s.getByText('한 번에 10알, 하루 세 번')).toBeVisible();
  await state(page, '전화를 안 받음');
  await go(s, '다시 걸기');
  await expect(heading(s)).toHaveText('의사의 답을 기다려요');
});

test('waiting is as easy as swapping, and the doctor is told', async ({ page }) => {
  const s = await open(page, 'substitute-offer');
  await go(s, '이대로 하기');
  await expect(s.getByText('하나를 골라 주세요')).toBeVisible();
  await expect(s.getByRole('radio')).toHaveCount(3);
  await s.getByRole('radio', { name: /한솔정으로 바꾸기/ }).check();
  await go(s, '이대로 하기');
  await expect(s.getByText('의사에게 내일 오후 6시까지 알려요')).toBeVisible();
  await go(s, '의사에게 알리기');
  await expect(heading(s)).toHaveText('의사에게도 알렸어요');
  await state(page, '바꿀 수 없음');
  await expect(s.getByRole('radio')).toHaveCount(2);
  await state(page, '실패');
  await expect(s.getByRole('button', { name: '다시 알리기' })).toBeVisible();
  await expect(s.getByText('알리지 못했어요. 전화로 알려 주세요')).toBeVisible();
});

test('a dose label grows by pages and never prints an unchecked language', async ({ page }) => {
  const s = await open(page, 'dose-label');
  await expect(s.getByRole('article')).toHaveCount(1);
  await go(s, '큰 글자');
  await expect(s.getByRole('article')).toHaveCount(2);
  await s.getByLabel('봉지에 쓸 말').selectOption('English');
  await expect(s.locator('.ph-sheets')).toHaveAttribute('lang', 'en');
  await s.getByLabel('봉지에 쓸 말').selectOption('中文');
  await expect(s.getByRole('button', { name: '뽑기' })).toHaveCount(0);
  await go(s, '한국어로 바꾸기');
  await go(s, '뽑기');
  await expect(heading(s)).toHaveText('약봉지를 뽑았어요');
  await state(page, '실패');
  await expect(s.getByText(/종이가 걸렸어요/)).toBeVisible();
});

test('counselling asks back in the person\'s own words and never scores', async ({ page }) => {
  const s = await open(page, 'medicine-counsel');
  await go(s, '말했어요. 되묻기');
  await expect(heading(s)).toHaveText('집에서 하루 동안 어떻게 드실지 말해 주시겠어요?');
  await go(s, '다른 말로 다시 말하기');
  await expect(heading(s)).toBeFocused();
  for (let i = 0; i < 3; i++) { await go(s, '말했어요. 되묻기'); await go(s, '제대로 말했어요'); }
  await expect(heading(s)).toHaveText('세 가지를 모두 나눴어요');
  await expect(s.getByText(/점수|틀렸/)).toHaveCount(0);
  await state(page, '정상');
  await go(s, '듣지 않겠다고 해요');
  await expect(heading(s)).toHaveText('적은 글을 드려요');
});

test('a shared ingredient comes first, and an unknown one is called unknown', async ({ page }) => {
  const s = await open(page, 'medicine-overlap');
  await expect(s.locator('.ph-twice')).toContainText('솔미산이 든 약 2가지');
  await go(s, '솔미정 10mg, 목록에서 빼기');
  await expect(heading(s)).toHaveText('적힌 성분 가운데 겹치는 것은 없어요');
  await expect(s.getByText('함께 먹어도 되는지는 약사에게 물어봐 주세요')).toBeVisible();
  await go(s, '더하기');
  await expect(s.getByLabel('더할 약 이름')).toBeFocused();
  await s.getByLabel('더할 약 이름').fill('흰 알약');
  await go(s, '더하기');
  await expect(heading(s)).toHaveText('성분을 모르는 약 1가지');
  await go(s, '약사에게 목록을 보내 묻기');
  await expect(s.getByText(/새봄약국에 보냈어요/)).toBeVisible();
});

test('the ledger is shown after counting and a gap is kept as it is', async ({ page }) => {
  const s = await open(page, 'controlled-count');
  await expect(s.getByText('장부', { exact: true })).toHaveCount(0);
  await s.getByLabel('함께 보는 사람').selectOption('가람 약사');
  await go(s, '장부와 견주기');
  await expect(s.getByLabel('함께 보는 사람')).toBeFocused();
  await s.getByLabel('함께 보는 사람').selectOption('다솜 약사');
  const fill = async (a: string, b: string) => { if (a) await s.getByLabel(/고요정/).fill(a); await s.getByLabel(/잔잔정/).fill(b); await go(s, '장부와 견주기'); };
  await fill('48', '29');
  await expect(heading(s)).toHaveText('장부와 다른 약 1가지');
  await expect(s.getByText('1알 모자라요')).toBeVisible();
  await go(s, '다른 약만 다시 세기');
  await expect(s.getByLabel(/고요정/)).toHaveValue('48');
  await fill('', '29');
  await go(s, '차이를 그대로 남기기');
  await expect(s.getByLabel('본 것')).toBeFocused();
  await s.getByLabel('본 것').fill('한 알이 모자라요');
  await go(s, '차이를 그대로 남기기');
  await expect(heading(s)).toHaveText('차이를 그대로 남겼어요');
});

test('each kind of medicine has its own way out', async ({ page }) => {
  const s = await open(page, 'medicine-disposal');
  await expect(s.getByText('새봄사거리 우체통')).toBeVisible();
  await go(s, '물약');
  await expect(s.getByText(/물약은 우체통에 넣으면 안 돼요/)).toBeVisible();
  await expect(s.getByText('새봄사거리 우체통')).toHaveCount(0);
  await state(page, '가까운 곳 없음');
  await expect(s.getByText(/가까운 곳을 찾지 못했어요/)).toBeVisible();
  await go(s, '버리고 왔어요');
  await expect(heading(s)).toHaveText('잘 버렸어요');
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
