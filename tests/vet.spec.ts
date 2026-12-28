import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 동물병원 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'vet-triage weight-dose vet-fasting anesthesia-watch kennel-board handling-note vet-estimate farewell-plan'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();
const chip = (s: Stage, group: RegExp, v: string) => s.getByRole('group', { name: group }).getByRole('button', { name: v, exact: true }).click();

test('the most urgent sign decides the order, and nothing is sorted without a sign', async ({ page }) => {
  const s = await open(page, 'vet-triage');
  await go(s, '차례에 넣기');
  await expect(s.getByText('보이는 것을 하나는 골라 주세요')).toBeVisible();
  await chip(s, /그 밖에/, '밥을 덜 먹어요');
  await chip(s, /바로 볼/, '숨을 힘들게 쉬어요');
  await go(s, '차례에 넣기');
  await expect(heading(s)).toHaveText('달이를 바로 봐요');
  await expect(s.getByRole('listitem').first()).toContainText('달이');
  await expect(s.getByRole('listitem').first()).not.toContainText('밥을 덜 먹어요');
  await go(s, '달이 진료실로');
  await expect(s.getByRole('button', { name: '되돌리기' })).toBeFocused();
  await go(s, '되돌리기');
  await expect(s.getByRole('listitem').first()).toContainText('달이');
  await go(s, '보리 나빠졌어요');
  await expect(heading(s)).toHaveText('보리가 어떻게 나빠졌나요?');
  await chip(s, /바로 볼/, '쓰러졌어요');
  await go(s, '차례에 넣기');
  await expect(s.getByText('2마리')).toBeVisible();
});

test('a dose uses the weight of today and two people count apart', async ({ page }) => {
  const s = await open(page, 'weight-dose');
  const kg = s.getByLabel('오늘 몸무게', { exact: true });
  await go(s, '다른 분께 넘기기');
  await expect(kg).toBeFocused();
  await kg.fill('42');
  await expect(s.getByText(/=.*ml/)).toHaveCount(0);
  await expect(s.getByRole('button', { name: '다른 분께 넘기기' })).toHaveCount(0);
  await kg.fill('5.3');
  await expect(heading(s)).toHaveText('몸무게를 다시 재 주세요');
  await go(s, '다른 분께 넘기기');
  await expect(s.getByText('다시 재고 눌러 주세요')).toBeVisible();
  await kg.fill('4.2');
  await expect(heading(s)).toHaveText('주사기에 0.56ml를 담아요');
  await go(s, '다른 분께 넘기기');
  await expect(s.getByText(/0\.56/)).toHaveCount(0);
  await s.getByLabel('따로 셈한 양', { exact: true }).fill('5.6');
  await go(s, '두 값 견주기');
  await expect(heading(s)).toHaveText('두 값이 달라요');
  await go(s, '둘 다 처음부터 셈하기');
  await expect(kg).toHaveValue('');
  await kg.fill('4.2');
  await go(s, '다른 분께 넘기기');
  await s.getByLabel('따로 셈한 양', { exact: true }).fill('0.56');
  await go(s, '두 값 견주기');
  await expect(heading(s)).toHaveText('0.56ml로 둘이 같아요');
});

test('hours without food are told, and the vet decides', async ({ page }) => {
  const s = await open(page, 'vet-fasting');
  await go(s, '수의사에게 넘기기');
  await expect(s.getByText('보호자께 여쭙고 골라 주세요')).toBeVisible();
  await chip(s, /마지막/, '어젯밤 10시');
  await expect(s.getByText(/마취할지는 수의사가 정해요/).first()).toBeVisible();
  await go(s, '수의사에게 넘기기');
  await expect(s.getByText('물도 여쭤봐 주세요')).toBeVisible();
  await chip(s, /물은요/, '모르겠대요');
  await go(s, '수의사에게 넘기기');
  await expect(heading(s)).toHaveText('수의사에게 넘겼어요');
  await state(page, '어린데 오래 굶음');
  await expect(s.getByText(/지금 수의사를 불러 주세요/)).toBeVisible();
  await state(page, '당뇨가 있음');
  await expect(heading(s)).toHaveText('수의사께 바로 여쭤요');
  await expect(s.getByRole('img')).toHaveCount(0);
});

test('a number outside the range is named, blanks stay blank, and waking is watched', async ({ page }) => {
  const s = await open(page, 'anesthesia-watch');
  await go(s, '적기');
  await expect(s.getByText('잰 것을 하나는 써 주세요')).toBeVisible();
  await s.getByLabel('산소', { exact: true }).fill('91');
  await go(s, '적기');
  await expect(heading(s)).toHaveText('수의사에게 바로 말해요');
  await expect(s.getByText('산소 91%. 정한 폭은 95~100%').first()).toBeVisible();
  await expect(s.getByText('못 잼')).toHaveCount(4);
  await go(s, '튜브를 뺐어요');
  await go(s, '지켜보기 끝내기');
  await expect(s.getByText(/조금 더 지켜봐요/)).toHaveCount(3);
  for (const x of [/머리를 들고/, /체온이 돌아/, /비틀거리지/]) await s.getByRole('checkbox', { name: x }).check();
  await go(s, '지켜보기 끝내기');
  await expect(heading(s)).toHaveText('다 깨어났어요');
  await state(page, '이어서 내려감');
  await expect(heading(s)).toHaveText('혈압이 이어서 내려가요');
});

test('late work goes first, and the cage apart needs a change of clothes', async ({ page }) => {
  const s = await open(page, 'kennel-board');
  await state(page, '늦은 일');
  await expect(heading(s)).toHaveText('보리, 15분 늦었어요');
  await go(s, '보리, 아픔 줄이는 약 먹이기 했어요');
  await expect(heading(s)).toHaveText('오후 2시 45분, 나비');
  await go(s, '되돌리기');
  await expect(heading(s)).toHaveText('보리, 15분 늦었어요');
  await expect(s.getByRole('button', { name: /구름/ })).toHaveCount(0);
  await go(s, '갈아입고 들어가기');
  await expect(s.getByText('아직 안 입었어요')).toHaveCount(3);
  for (const x of ['가운', '장갑', '덧신']) await s.getByRole('checkbox', { name: new RegExp(x) }).check();
  await go(s, '갈아입고 들어가기');
  await go(s, '구름, 물과 체온 보기 했어요');
  await go(s, '방에서 나왔어요');
  await expect(heading(s)).toHaveText('나왔으면 손을 씻어요');
});

test('fear means stop, and only what worked is written down', async ({ page }) => {
  const s = await open(page, 'handling-note');
  await chip(s, /편안해/, '먼저 다가와요');
  await expect(heading(s)).toHaveText('이어서 해도 돼요');
  await chip(s, /무서워해요/, '숨으려고 해요');
  await expect(heading(s)).toHaveText('멈추고 숨게 해 줘요');
  await expect(s.getByRole('button', { name: '다음 분께 남기기' })).toHaveCount(0);
  await go(s, '쉬게 할게요');
  await go(s, '다시 보고 고르기');
  await chip(s, /긴장해/, '몸을 낮춰요');
  await go(s, '다음 분께 남기기');
  await expect(s.getByText('통한 것을 하나는 골라 주세요')).toBeVisible();
  await chip(s, /이번에 통한/, '간식 조금씩');
  await go(s, '다음 분께 남기기');
  await expect(heading(s)).toHaveText('다음 분도 이렇게 해요');
});

test('the price is a span, extras start off, and consent needs all four talks', async ({ page }) => {
  const s = await open(page, 'vet-estimate');
  await expect(heading(s)).toHaveText('425,000~545,000원');
  await expect(s.getByRole('checkbox', { checked: true })).toHaveCount(0);
  await s.getByRole('checkbox', { name: /하룻밤/ }).check();
  await expect(heading(s)).toHaveText('475,000~595,000원');
  await go(s, '이대로 하기');
  await expect(s.getByText('언제 전화드릴지 여쭙고 골라 주세요')).toBeVisible();
  await chip(s, /먼저 전화/, '조금이라도 더 들면');
  await go(s, '이대로 하기');
  await go(s, '보호자가 동의했어요');
  await expect(s.getByText('아직 말씀드리지 않았어요')).toHaveCount(4);
  for (const x of await s.getByRole('checkbox').all()) await x.check();
  await go(s, '보호자가 동의했어요');
  await expect(heading(s)).toHaveText('동의를 받았어요');
  await state(page, '더 들 것 같음');
  await go(s, '답 적기');
  await expect(s.getByText('여쭤본 답을 골라 주세요')).toBeVisible();
  await s.getByRole('radio', { name: /처음 정한/ }).check();
  await go(s, '답 적기');
  await expect(heading(s)).toHaveText('정한 대로 할게요');
});

test('nothing has to be decided, and a choice can be changed', async ({ page }) => {
  const s = await open(page, 'farewell-plan');
  await expect(s.getByRole('radio', { checked: true })).toHaveCount(0);
  await expect(s.getByRole('radio', { name: '아직 모르겠어요' })).toHaveCount(3);
  await s.getByRole('radio', { name: /인사하고/ }).check();
  await go(s, '더 생각할게요');
  await go(s, '이어서 고르기');
  await expect(s.getByRole('radio', { name: /인사하고/ })).toBeChecked();
  await go(s, '이대로 부탁드려요');
  await expect(heading(s)).toHaveText('말씀하신 대로 준비할게요');
  await expect(s.getByText('그날 다시 여쭐게요')).toHaveCount(3);
  await go(s, '바꾸기');
  await expect(s.getByRole('radio', { name: /인사하고/ })).toBeChecked();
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
