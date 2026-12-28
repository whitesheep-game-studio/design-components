import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 수영장 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'swim-ready lane-pick swim-class guard-turn pool-break pool-water pool-clear water-watch'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();

const chip = (s: Stage, group: RegExp, v: string) => s.getByRole('group', { name: group }).getByRole('button', { name: v, exact: true }).click();

test('a bad stomach means a rest today, and nobody is told why', async ({ page }) => {
  const s = await open(page, 'swim-ready');
  await expect(s.locator('.wc [aria-pressed=true]')).toHaveCount(0);
  await go(s, '들어가기');
  await expect(s.getByText('있는지 없는지 골라 주세요')).toBeVisible();
  await chip(s, /배탈/, '있어요');
  await expect(heading(s)).toHaveText('오늘은 물에 들어가지 않아요');
  await expect(s.getByRole('button', { name: '들어가기', exact: true })).toHaveCount(0);
  await go(s, '돈 돌려받기');
  await expect(s.getByText(/까닭은 알리지 않았어요/)).toBeVisible();
  await state(page, '함께할 어른이 없음');
  await go(s, '들어가기');
  await expect(s.getByText(/없으면 아이는 물에 들어가지 않아요/)).toBeVisible();
  await s.getByLabel('아이와 같이 물에 들어갈 어른').fill('한가을');
  await go(s, '들어가기');
  await expect(heading(s)).toHaveText('들어가도 돼요');
});

test('a lane is suggested, not picked, and a full one says why', async ({ page }) => {
  const s = await open(page, 'lane-pick');
  await chip(s, /쉬지 않고/, '두세 바퀴 가요');
  await expect(heading(s)).toHaveText('3번 레인이 맞아요');
  await expect(s.locator('.wc input:checked')).toHaveCount(0);
  await expect(s.getByRole('radio', { name: /5번 강습/ })).toBeDisabled();
  await go(s, '레인으로 가기');
  await expect(s.getByText('레인을 골라 주세요')).toBeVisible();
  await s.getByRole('radio', { name: /2번 천천히/ }).check();
  await expect(s.getByText(/벽에서만 해요/)).toBeVisible();
  await go(s, '2번 레인으로 가기');
  await expect(heading(s)).toHaveText('2번 레인으로 가요');
  await state(page, '모두 참');
  await expect(heading(s)).toHaveText('레인이 모두 찼어요');
  await expect(s.locator('.wc input:not(:disabled)')).toHaveCount(0);
});

test('being afraid of water is an answer, and a full class can be waited for', async ({ page }) => {
  const s = await open(page, 'swim-class');
  await go(s, '신청하기');
  await expect(s.getByText(/하나라도 골라 주세요/)).toBeVisible();
  await chip(s, /할 수 있는 것/, '25m를 쉬지 않고 가요');
  await expect(heading(s)).toHaveText('네 가지 영법 반이 맞아요');
  await s.getByRole('radio', { name: /네 가지 영법/ }).check();
  await go(s, '자리가 나면 알려 주세요');
  await expect(heading(s)).toHaveText('4번째로 기다려요');
  await state(page, '물이 무서움');
  await expect(heading(s)).toHaveText('물과 친해지기 반이 맞아요');
});

test('the one who comes takes over, and somebody always watches', async ({ page }) => {
  const s = await open(page, 'guard-turn');
  await expect(s.locator('.pz-now b')).toHaveText('한가을');
  await state(page, '오는 중');
  await go(s, '정다온: 이제 제가 봐요');
  await expect(s.getByText(/그때까지 한가을 님이 봐요/)).toBeVisible();
  await expect(s.locator('.pz-now b')).toHaveText('한가을');
  await s.getByLabel(/훑었어요/).check();
  await s.getByLabel(/들었어요 둘 다|지켜볼 것을 들었어요/).check();
  await go(s, '정다온: 이제 제가 봐요');
  await expect(s.locator('.pz-now b')).toHaveText('정다온');
  await state(page, '한 명뿐');
  await go(s, '모두 물에서 나오게 하기');
  await expect(heading(s)).toHaveText('물에서 나오게 하고 있어요');
});

test('the pool opens only after every bottom was seen', async ({ page }) => {
  const s = await open(page, 'pool-break');
  await go(s, '나오라고 말했어요');
  await go(s, '물에 아무도 없어요');
  await go(s, '다시 열기');
  await expect(s.getByText('바닥까지 보고 골라 주세요')).toBeVisible();
  await chip(s, /얕은 쪽/, '바닥까지 보여요');
  await chip(s, /가운데/, '물건이 있어요');
  await chip(s, /깊은 쪽/, '바닥이 안 보여요');
  await expect(heading(s)).toHaveText('깊은 쪽 바닥이 안 보여요');
  await expect(s.getByRole('button', { name: '다시 열기' })).toHaveCount(0);
  await chip(s, /깊은 쪽/, '바닥까지 보여요');
  await go(s, '다시 열기');
  await expect(s.getByText('치운 뒤에 눌러 주세요')).toBeVisible();
  await s.getByLabel(/가운데 물건을 치웠어요/).check();
  await go(s, '사람이 보여요');
  await expect(s.getByRole('link', { name: /119/ })).toHaveAttribute('href', 'tel:119');
  await go(s, '잘못 눌렀어요');
  await go(s, '다시 열기');
  await expect(heading(s)).toHaveText('다시 열었어요');
});

test('a number that is off closes the pool and stays in the record', async ({ page }) => {
  const s = await open(page, 'pool-water');
  const fill = async (cl: string, ph: string) => { for (const [k, v] of [[/유리잔류염소/, cl], [/수소이온농도/, ph], [/탁도/, '0.5'], [/결합잔류염소/, '0.2']] as const) await s.getByLabel(k).fill(v); };
  await fill('0.2', '74');
  await expect(s.getByText(/벗어났어요/).first()).toBeVisible();
  await go(s, '숫자 남기기');
  await expect(s.getByText(/나오기 어려워요/)).toBeVisible();
  await expect(s.getByLabel(/수소이온농도/)).toHaveValue('74');
  await s.getByLabel(/수소이온농도/).fill('7.4');
  await go(s, '숫자 남기기');
  await expect(heading(s)).toHaveText('지금은 물에 들어가지 않아요');
  await go(s, '다시 재기');
  await fill('0.6', '7.4');
  await go(s, '숫자 남기기');
  await expect(heading(s)).toHaveText('물이 알맞아요');
  await expect(s.getByText('0.6 mg/L (앞에 잰 숫자 0.2 mg/L)')).toBeVisible();
});

test('words to read come first, nobody is blamed, and thunder starts the wait again', async ({ page }) => {
  const s = await open(page, 'pool-clear');
  await go(s, '모두 나왔어요');
  await expect(s.getByText('까닭을 골라 주세요')).toBeVisible();
  await chip(s, /까닭/, '천둥이 쳐요');
  await expect(s.getByText('모두 물에서 나와 주세요.')).toBeVisible();
  await go(s, '모두 나왔어요');
  await expect(s.getByText('물속까지 보고 눌러 주세요')).toBeVisible();
  for (const x of ['큰 수영장', '아이 수영장', '따뜻한 탕']) await s.getByLabel(new RegExp(x)).check();
  await go(s, '모두 나왔어요');
  await go(s, '사람이 보고 다시 열기');
  await expect(s.getByText(/아직 때가 안 됐어요/)).toBeVisible();
  await go(s, '천둥이 또 쳤어요');
  await expect(s.getByText('오후 3시 54분')).toBeVisible();
  await state(page, '때가 지남');
  await go(s, '사람이 보고 다시 열기');
  await expect(heading(s)).toHaveText('다시 열었어요');
  await state(page, '오늘은 닫음');
  await expect(s.getByRole('button', { name: /다시 열기/ })).toHaveCount(0);
});

test('one named person watches until the next one takes over', async ({ page }) => {
  const s = await open(page, 'water-watch');
  await go(s, '다른 분께 넘기기');
  await go(s, '넘겨 달라고 하기');
  await expect(s.getByText('한 사람을 골라 주세요')).toBeVisible();
  await s.getByRole('radio', { name: '정다온' }).check();
  await go(s, '넘겨 달라고 하기');
  await expect(s.locator('.pz-now b')).toHaveText('한가을');
  await go(s, '정다온: 이제 제가 봐요');
  await expect(s.locator('.pz-now b')).toHaveText('정다온');
  await go(s, '아이가 안 보여요');
  await expect(heading(s)).toHaveText('물속부터 찾아요');
  await expect(s.getByRole('listitem').first()).toHaveText('물속과 바닥을 봐요');
  await state(page, '정하지 않음');
  await expect(s.getByText('정할 때까지 아이는 물에 들어가지 않아요')).toBeVisible();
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
