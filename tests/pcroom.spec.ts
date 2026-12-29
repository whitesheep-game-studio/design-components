import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** PC방 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'pc-seats time-topup minor-hours seat-move seat-tray pc-fault seat-reset long-sit'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();
const chip = (s: Stage, group: RegExp, v: string) => s.getByRole('group', { name: group }).getByRole('button', { name: v, exact: true }).click();
const button = (s: Stage, name: string | RegExp) => s.getByRole('button', { name });

test('the most urgent seat comes first, and dirty or broken seats are not free', async ({ page }) => {
  const s = await open(page, 'pc-seats');
  await expect(heading(s)).toHaveText('7번이 불러요');
  await expect(s.getByText('5곳', { exact: true })).toBeVisible();
  for (const [say, act] of [['7번이 불러요', '다녀왔어요'], ['12번이 불러요', '다녀왔어요'], ['5번이 고장 났어요', '수리를 맡겼어요'], ['4번이 6분 남았어요', '물어봤어요'], ['10번을 치워요', '치웠어요'], ['13번을 치워요', '치웠어요']]) {
    await expect(heading(s)).toHaveText(say);
    await go(s, act);
  }
  await expect(heading(s)).toHaveText('급한 자리가 없어요');
  await expect(s.getByText('빈자리는 7곳이에요', { exact: true })).toBeVisible();
});

test('a tapped seat shows its own work and leads back to the urgent one', async ({ page }) => {
  const s = await open(page, 'pc-seats');
  await go(s, /^2번, 비었음/);
  await expect(heading(s)).toHaveText('2번은 비었어요');
  await go(s, '먼저 할 일 보기');
  await expect(heading(s)).toHaveText('7번이 불러요');
});

test('time is sold at the cheapest price, even when that is a longer plan', async ({ page }) => {
  const s = await open(page, 'time-topup');
  await expect(heading(s)).toHaveText('7,000원이에요');
  await expect(s.getByText('1시간 2개, 3시간 1개', { exact: true })).toBeVisible();
  await state(page, '긴 쪽이 쌈');
  await expect(heading(s)).toHaveText('10시간이 더 싸요');
  await go(s, '11,000원 받고 넣기');
  await expect(heading(s)).toHaveText('10시간을 넣었어요');
  await go(s, '쓰기 시작했어요');
  await expect(button(s, '넣은 것 되돌리기')).toHaveCount(0);
});

test('a teenager sees what is left for another day', async ({ page }) => {
  const s = await open(page, 'time-topup');
  await chip(s, /손님은/, '청소년');
  await expect(s.locator('dd').filter({ hasText: '3시간 30분' })).toBeVisible();
  await expect(s.locator('dd').filter({ hasText: '2시간 10분' })).toBeVisible();
});

test('teenagers are told twice, and the time left is kept', async ({ page }) => {
  const s = await open(page, 'minor-hours');
  await expect(heading(s)).toHaveText('오후 9시 30분에 말해요');
  await go(s, '오후 9시 30분 화면 보기');
  for (const n of [3, 9, 14]) {
    await expect(heading(s)).toHaveText(`${n}번에 가서 말해요`);
    await go(s, '말했어요');
  }
  await go(s, '오후 9시 50분 화면 보기');
  await go(s, '말했어요');
  await expect(heading(s)).toHaveText('14번에 가서 말해요');
  await go(s, '말했어요');
  await go(s, '오후 10시 화면 보기');
  await expect(s.getByText('지금 마쳐요. 남은 55분은 다음에 써요', { exact: true })).toBeVisible();
  await go(s, '마쳤어요');
  await go(s, '보호자와 있대요');
  await chip(s, /보호자를/, '전화로 말했어요');
  await expect(heading(s)).toHaveText('함께 온 것이 아니에요');
  await go(s, '마쳤어요');
  await go(s, '오늘 밤 일 적기');
  await expect(heading(s)).toHaveText('오늘 밤 일을 적었어요');
});

test('without an identity card no seat is opened', async ({ page }) => {
  const s = await open(page, 'minor-hours');
  await state(page, '새 손님');
  await expect(button(s, '자리를 열었어요')).toHaveCount(0);
  await chip(s, /신분증은/, '신분증이 없어요');
  await expect(heading(s)).toHaveText('자리를 열지 않아요');
  await expect(s.getByText('내일 오전 9시부터 올 수 있다고 알려요')).toBeVisible();
});

test('a dearer seat needs a yes, and the shop pays when it is at fault', async ({ page }) => {
  const s = await open(page, 'seat-move');
  await go(s, /^21번/);
  await expect(heading(s)).toHaveText('1시간 8분으로 줄어요');
  await s.getByRole('checkbox', { name: /저장했대요/ }).check();
  await expect(button(s, '21번으로 옮기기')).toBeDisabled();
  await chip(s, /까닭/, '가게 탓이에요');
  await expect(heading(s)).toHaveText('1시간 30분 그대로예요');
  await expect(button(s, /^12번/)).toBeDisabled();
  await go(s, '21번으로 옮기기');
  await expect(s.getByText('7번은 치울 곳으로 바꿨어요', { exact: true })).toBeVisible();
});

test('one hot bowl a trip, and it comes back when nobody is there', async ({ page }) => {
  const s = await open(page, 'seat-tray');
  await s.getByRole('checkbox', { name: /15번/ }).uncheck();
  await s.getByRole('checkbox', { name: /9번 우동/ }).click();
  await expect(heading(s)).toHaveText('뜨거운 국물은 하나씩 날라요');
  await go(s, '2개를 실었어요');
  await expect(heading(s)).toHaveText('12번 자리');
  await go(s, '자리에 없어서 가져가요');
  await expect(heading(s)).toHaveText('3번 자리');
  await go(s, '옆 선반에 놓았어요');
  await expect(s.getByText('기다리는 주문 4개')).toBeVisible();
  await expect(s.getByRole('checkbox', { name: /12번 라면/ })).toBeChecked();
});

test('after a spill the person comes before the keyboard', async ({ page }) => {
  const s = await open(page, 'seat-tray');
  await go(s, '쏟았어요');
  await expect(button(s, '뽑고 바꿨어요')).toHaveCount(0);
  await chip(s, /손님은/, '데었어요');
  await expect(heading(s)).toHaveText('흐르는 찬물에 식혀요');
  await go(s, '식히고 있어요. 다음은');
  await expect(heading(s)).toHaveText('자판의 줄을 뽑아요');
});

test('the customer moves first, then the checks run in order', async ({ page }) => {
  const s = await open(page, 'pc-fault');
  await go(s, '화면이 안 나와요');
  await chip(s, /빈자리/, '8번');
  await expect(heading(s)).toHaveText('8번으로 옮기고 10분을 더해요');
  await go(s, '옮기고 시간 더하기');
  await go(s, '그대로예요');
  await go(s, '나았어요');
  await expect(heading(s)).toHaveText('직접 켜 봐요');
  await go(s, '켜 보니 다 돼요');
  await expect(heading(s)).toHaveText('14번을 다시 열었어요');
});

test('a burning smell is unplugged and never switched on again', async ({ page }) => {
  const s = await open(page, 'pc-fault');
  await go(s, '타는 냄새가 나요');
  await expect(heading(s)).toHaveText('콘센트에서 뽑아요');
  await go(s, '뽑았어요');
  await chip(s, /빈자리/, '15번');
  await go(s, '옮기고 시간 더하기');
  await expect(heading(s)).toHaveText('고장 표시를 하고 맡겨요');
  await go(s, '수리 맡기기');
  await expect(heading(s)).toHaveText('수리를 맡겼어요');
});

test('a seat opens only when things, account, wiping and drying are done', async ({ page }) => {
  const s = await open(page, 'seat-reset');
  await chip(s, /두고 간 것/, '있어요');
  await expect(s.getByRole('group', { name: /손님 계정/ })).toHaveCount(0);
  await chip(s, /무엇인가요/, '지갑');
  await go(s, '적고 맡아 뒀어요');
  await chip(s, /손님 계정/, '켜져 있어요');
  await expect(button(s, '닦으러 가기')).toHaveCount(0);
  await go(s, '다시 켰어요');
  await go(s, '닦으러 가기');
  await chip(s, /없는 것/, '마우스');
  for (const p of ['헤드셋', '자판', '책상', '의자']) await s.getByRole('checkbox', { name: p }).check();
  await expect(heading(s)).toHaveText('마우스를 채워요');
  await s.getByRole('checkbox', { name: /마우스/ }).check();
  await go(s, '말리기');
  await go(s, '말랐어요. 자리 열기');
  await expect(heading(s)).toHaveText('10번을 열었어요');
});

test('the customer not seen for longest comes first, and silence is not sleep', async ({ page }) => {
  const s = await open(page, 'long-sit');
  await expect(heading(s)).toHaveText('11번에 가서 물어봐요');
  await chip(s, /괜찮으세요/, '대답이 없어요');
  await go(s, '그래도 대답이 없어요');
  await expect(s.getByRole('link', { name: '119에 전화하기' })).toBeVisible();
  await go(s, '부탁했어요');
  await go(s, '안 쉬거나 이상해요');
  await expect(heading(s)).toHaveText('가슴 가운데를 눌러요');
  await go(s, '119가 왔어요');
  await go(s, '다음 손님 보기');
  await expect(heading(s)).toHaveText('6번에 가서 물어봐요');
  await chip(s, /괜찮으세요/, '한쪽 다리가 붓고 아프대요');
  await go(s, '숨도 차대요');
  await expect(heading(s)).toHaveText('119를 불러요');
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
