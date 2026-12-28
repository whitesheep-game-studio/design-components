import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 회의·프로젝트, 설문·양식, 마케팅, 가게 운영 32종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'meeting-agenda meeting-notes decision-log risk-register goal-tracker workload-view task-dependency status-update form-builder question-branch matrix-question rank-question scale-question form-resume check-answers survey-results campaign-send ab-test campaign-link ad-spend channel-result coupon-maker content-calendar review-reply checkout-register split-payment cash-count counter-refund table-status walk-in-list sales-today sold-out-switch'.split(' ');
const heading = (s: ReturnType<Page['locator']>) => s.getByRole('heading', { level: 3 }).first();

const go = (s: ReturnType<Page['locator']>, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();


const dialog = (page: Page, name: string) => page.getByRole('alertdialog').getByRole('button', { name, exact: true }).click();

test('a meeting never moves on by itself and says the new end before adding time', async ({ page }) => {
  const s = await open(page, 'meeting-agenda');
  await expect(s.getByText('오후 2시 30분에 끝나요')).toBeVisible();
  await go(s, '5분 더 (오후 2시 35분까지)');
  await expect(s.getByText('방을 비울 때보다 5분 늦어요', { exact: false })).toBeVisible();
  await go(s, '다음에 말하기');
  await expect(heading(s)).toHaveText('설 연휴 배송');
  await expect(heading(s)).toBeFocused();
  await go(s, '회의 마치기');
  await expect(s.getByText('새 상자 크기는 다음에 이야기해요')).toBeVisible();
});

test('notes are shared only when every to-do has a person and a day', async ({ page }) => {
  const s = await open(page, 'meeting-notes');
  await go(s, '3명에게 나누기');
  const who = s.getByLabel('설 배송 끊는 날 묻기, 맡은 사람');
  await expect(who).toBeFocused();
  await who.selectOption('봄이');
  await go(s, '3명에게 나누기');
  await expect(heading(s)).toHaveText('3명에게 나눴어요');
  await state(page, 'AI가 적음');
  await who.selectOption('봄이');
  await go(s, '3명에게 나누기');
  await expect(s.getByRole('checkbox')).toBeFocused();
});

test('a changed decision stays and points to the new one', async ({ page }) => {
  const s = await open(page, 'decision-log');
  await go(s, '상자는 두 가지로, 자세히');
  await go(s, '바꿔 정하기');
  await s.getByLabel('무엇으로 정했나요?').fill('상자는 한 가지로');
  await go(s, '적기');
  await expect(s.getByLabel('왜 그렇게 정했나요?')).toBeFocused();
  await s.getByLabel('왜 그렇게 정했나요?').fill('값이 올라서');
  await go(s, '적기');
  await expect(s.getByText('바뀐 것 2가지도 남아 있어요')).toBeVisible();
  await expect(s.getByText('바뀜', { exact: true })).toHaveCount(2);
});

test('a risk without an owner is first and needs a person and a plan', async ({ page }) => {
  const s = await open(page, 'risk-register');
  await expect(s.getByRole('listitem').first()).toContainText('상자 값이 오를 수 있어요');
  await go(s, '상자 값이 오를 수 있어요, 고치기');
  await go(s, '적기');
  await s.getByLabel('맡은 사람').selectOption('노을');
  await go(s, '적기');
  await expect(s.getByLabel('미리 할 일')).toBeFocused();
  await s.getByLabel('미리 할 일').fill('미리 사기');
  await go(s, '적기');
  await expect(heading(s)).toHaveText('3가지를 살피고 있어요');
});

test('a goal that goes down is counted the right way', async ({ page }) => {
  const s = await open(page, 'goal-tracker');
  await expect(s.getByText('처음 30개, 지금 18개, 바라는 수 10개 (줄이기)')).toBeVisible();
  await go(s, '깨져서 돌아온 상자, 새로 잰 수 넣기');
  await s.getByLabel('깨져서 돌아온 상자, 지금 수').fill('10');
  await go(s, '걱정돼요');
  await go(s, '넣기');
  await expect(s.getByLabel('무엇이 걱정인가요?')).toBeFocused();
  await go(s, '될 것 같아요');
  await go(s, '넣기');
  await expect(s.getByText('바라던 수를 넘었어요')).toBeVisible();
});

test('moving work shows both people first and can be undone', async ({ page }) => {
  const s = await open(page, 'workload-view');
  await expect(heading(s)).toHaveText('노을 님이 6시간 넘쳐요');
  await go(s, '노을 님 일 옮기기');
  await go(s, '맡아 줄지 묻기');
  await expect(s.getByLabel('누가 맡을까요?')).toBeFocused();
  await s.getByLabel('누가 맡을까요?').selectOption('하늘');
  await expect(s.getByText('6시간 넘쳐요', { exact: false }).last()).toBeVisible();
  await s.getByLabel('누가 맡을까요?').selectOption('봄이');
  await go(s, '봄이 님에게 묻기');
  await expect(s.getByRole('button', { name: '되돌리기' })).toBeFocused();
  await go(s, '되돌리기');
  await expect(heading(s)).toHaveText('노을 님이 6시간 넘쳐요');
});

test('two jobs cannot wait for each other', async ({ page }) => {
  const s = await open(page, 'task-dependency');
  await s.getByLabel('앞서 끝나야 할 일 더하기').selectOption('가게에 올리기');
  await go(s, '잇기');
  await expect(s.getByText('둘 다 못 시작해요', { exact: false })).toBeVisible();
  await go(s, '견본 받기, 잇기 끊기');
  await expect(heading(s)).toHaveText('지금 시작할 수 있어요');
  await go(s, '되돌리기');
  await expect(heading(s)).toHaveText('아직 시작할 수 없어요');
});

test('a stuck week must say what is needed', async ({ page }) => {
  const s = await open(page, 'status-update');
  await go(s, '6명에게 보내기');
  await expect(s.getByRole('radio').first()).toBeFocused();
  await s.getByRole('radio').nth(2).check();
  await s.getByLabel('한 줄로 말하면').fill('견본을 기다려요');
  await go(s, '6명에게 보내기');
  await expect(s.getByLabel('무엇이 필요한가요?')).toBeFocused();
  await s.getByLabel('무엇이 필요한가요?').fill('다른 공장 연락처');
  await go(s, '6명에게 보내기');
  await expect(heading(s)).toHaveText('막혔어요. 6명에게 알렸어요');
});

test('questions move with buttons, start optional and come back after a delete', async ({ page }) => {
  const s = await open(page, 'form-builder');
  await go(s, '1번 물음, 아래로');
  await expect(s.getByRole('listitem').nth(1)).toContainText('어떤 수업을 듣고 싶나요?');
  await expect(s.getByRole('button', { name: '2번 물음 고치기' })).toBeFocused();
  await go(s, '물음 더하기');
  await expect(s.getByRole('switch', { name: '꼭 답하기' })).not.toBeChecked();
  await go(s, '양식 열기');
  await expect(s.getByLabel('물음', { exact: true })).toBeFocused();
  await go(s, '4번 물음 지우기');
  await go(s, '되돌리기');
  await expect(s.getByRole('listitem')).toHaveCount(4);
  await state(page, '답이 온 뒤');
  await go(s, '1번 물음 고치기');
  await go(s, '1번 물음 지우기');
  await expect(page.getByRole('alertdialog')).toContainText('12명이 벌써 답했어요');
});

test('a question nobody can reach stops the save', async ({ page }) => {
  const s = await open(page, 'question-branch');
  await s.getByLabel('“예”라고 답하면').selectOption('3');
  await go(s, '저장하기');
  await expect(s.getByLabel('“예”라고 답하면')).toBeFocused();
  await expect(s.getByText('2번은 아무도 못 봐요')).toBeVisible();
  await s.getByLabel('“예”라고 답하면').selectOption('2');
  await go(s, '“예”로 가 보기');
  await expect(s.locator('.cb-walk li')).toHaveCount(5);
  await go(s, '저장하기');
  await expect(heading(s)).toHaveText('저장했어요');
});

test('the matrix points at the first empty row, wide or narrow', async ({ page }) => {
  const s = await open(page, 'matrix-question');
  await s.getByRole('group', { name: '신청하기' }).getByRole('radio', { name: '좋았어요', exact: true }).check();
  await go(s, '보내기');
  await expect(s.getByRole('group', { name: '선생님' }).getByRole('radio').first()).toBeFocused();
  for (const r of ['선생님', '교실', '알림 문자']) await s.getByRole('group', { name: r }).getByRole('radio', { name: '안 써 봤어요' }).check();
  await go(s, '보내기');
  await expect(heading(s)).toHaveText('고마워요. 답을 받았어요');
});

test('ranking works without dragging and stops at three', async ({ page }) => {
  const s = await open(page, 'rank-question');
  for (const w of ['주차할 곳', '작은 반', '주말 수업']) await go(s, w);
  await expect(s.getByText('3가지를 다 골랐어요', { exact: false })).toBeVisible();
  await go(s, '주말 수업, 위로');
  await expect(s.getByRole('listitem').nth(1)).toContainText('주말 수업');
  await go(s, '주차할 곳, 빼기');
  await go(s, '보내기');
  await expect(s.getByText('가장 바라는 것: 주말 수업')).toBeVisible();
});

test('the scale starts empty, never leads and can be skipped', async ({ page }) => {
  const s = await open(page, 'scale-question');
  await expect(s.getByRole('radio', { checked: true })).toHaveCount(0);
  await go(s, '보내기');
  await expect(s.getByRole('radio').first()).toBeFocused();
  const paint = () => s.locator('.cb-scale label').evaluateAll((l) => new Set(l.map((x) => getComputedStyle(x).backgroundColor)).size);
  expect(await paint()).toBe(1);
  await go(s, '답하지 않기');
  await expect(heading(s)).toHaveText('알겠어요. 답하지 않아도 돼요');
});

test('a draft is kept until it is thrown away on purpose', async ({ page }) => {
  const s = await open(page, 'form-resume');
  await go(s, '처음부터 쓰기');
  await go(s, '되돌리기');
  await go(s, '이어 쓰기');
  await expect(heading(s)).toContainText('8번째 물음');
  await expect(heading(s)).toBeFocused();
  await state(page, '양식이 바뀜');
  await go(s, '이어 쓰기');
  await expect(heading(s)).toContainText('3번째 물음');
});

test('changing an answer comes back to the same line', async ({ page }) => {
  const s = await open(page, 'check-answers');
  await go(s, '연락할 길 고치기');
  await s.getByLabel('연락할 길').fill('');
  await go(s, '고치고 돌아가기');
  await expect(s.getByLabel('연락할 길')).toBeFocused();
  await s.getByLabel('연락할 길').fill('메일');
  await go(s, '고치고 돌아가기');
  await expect(s.getByRole('button', { name: '연락할 길 고치기' })).toBeFocused();
  await go(s, '신청 보내기');
  await expect(s.getByText('받은 번호 0412', { exact: false })).toBeVisible();
});

test('results give people with percent and hide tiny groups', async ({ page }) => {
  const s = await open(page, 'survey-results');
  await expect(s.getByText('18명, 60%')).toBeVisible();
  await go(s, '예순 넘은 분');
  await expect(s.getByText('5명보다 적어서 보이지 않아요')).toBeVisible();
  await expect(s.getByText('33%', { exact: false })).toHaveCount(0);
});

test('an ad goes only to people who said yes, fewer at night, with label and way out', async ({ page }) => {
  const s = await open(page, 'campaign-send');
  await expect(heading(s)).toHaveText('940명에게 가요');
  await s.getByLabel('언제 보낼까요?').selectOption('22');
  await expect(heading(s)).toHaveText('85명에게 가요');
  await s.getByRole('checkbox').nth(1).uncheck();
  await go(s, '85명에게 보내기');
  await expect(s.getByRole('checkbox').nth(1)).toBeFocused();
  await s.getByRole('checkbox').nth(1).check();
  await go(s, '85명에게 보내기');
  await dialog(page, '보내기');
  await expect(heading(s)).toHaveText('85명에게 보내기로 했어요');
  await go(s, '보내기 멈추기');
  await expect(s.getByText('아무에게도 가지 않았어요', { exact: false })).toBeVisible();
});

test('a test that is not full names no winner', async ({ page }) => {
  const s = await open(page, 'ab-test');
  await expect(heading(s)).toHaveText('아직 몰라요');
  await go(s, '일찍 멈추기');
  await dialog(page, '멈추기');
  await expect(s.getByText('어느 쪽이 나은지 말할 수 없어요', { exact: false })).toBeVisible();
  await state(page, '나누기 고장');
  await expect(s.getByRole('button', { name: /쓰기$/ })).toHaveCount(0);
});

test('a link keeps people out and reuses names', async ({ page }) => {
  const s = await open(page, 'campaign-link');
  await s.getByLabel('무슨 일로').fill('a@example.com');
  await go(s, '주소 만들기');
  await expect(s.getByLabel('무슨 일로')).toBeFocused();
  await s.getByLabel('무슨 일로').fill('Winter Sale');
  await s.getByLabel('올릴 곳').selectOption('new');
  await s.getByLabel('새 이름').fill('insta');
  await expect(s.getByText('“instagram”이 이미 있어요', { exact: false })).toBeVisible();
  await s.getByLabel('올릴 곳').selectOption('instagram');
  await go(s, '주소 만들기');
  await expect(s.getByText('utm_source=instagram&utm_campaign=winter-sale', { exact: false })).toBeVisible();
});

test('ad money says the day it runs out and moves only what is left', async ({ page }) => {
  const s = await open(page, 'ad-spend');
  await expect(heading(s)).toHaveText('이대로면 20일에 다 써요');
  await go(s, '돈 옮기기');
  await s.getByLabel('사진 광고에서 검색 광고로').fill('900000');
  await go(s, '옮기기');
  await expect(s.getByText('550,000원까지 옮길 수 있어요')).toBeVisible();
  await s.getByLabel('사진 광고에서 검색 광고로').fill('200000');
  await go(s, '옮기기');
  await expect(s.getByText('2,000,000원 가운데 1,450,000원')).toBeVisible();
});

test('changing how channels are counted changes the order and the unknown stays', async ({ page }) => {
  const s = await open(page, 'channel-result');
  await expect(heading(s)).toHaveText('검색 광고로 가장 많이 샀어요');
  await s.getByRole('radio').nth(1).check();
  await expect(heading(s)).toHaveText('사진 글로 가장 많이 샀어요');
  await expect(s.getByText('모르는 곳', { exact: true })).toBeVisible();
});

test('a coupon shows the most it can cost', async ({ page }) => {
  const s = await open(page, 'coupon-maker');
  await expect(heading(s)).toHaveText('많아야 600,000원 나가요');
  await s.getByRole('radio').nth(1).check();
  await s.getByLabel('많아야').fill('');
  await go(s, '쿠폰 내기');
  await expect(s.getByLabel('많아야')).toBeFocused();
  await s.getByLabel('얼마나').fill('50');
  await s.getByLabel('많아야').fill('20000');
  await expect(s.getByText('들어온 값보다 싸게 팔려요')).toBeVisible();
  await go(s, '쿠폰 내기');
  await expect(heading(s)).toHaveText('쿠폰을 냈어요');
});

test('a moved post can be put back', async ({ page }) => {
  const s = await open(page, 'content-calendar');
  await s.getByLabel('이불 고르는 법, 올릴 날').selectOption('4');
  await expect(heading(s)).toHaveText('같은 날 같은 곳에 두 개예요');
  await expect(s.getByRole('button', { name: '되돌리기' })).toBeFocused();
  await go(s, '되돌리기');
  await expect(heading(s)).toHaveText('내일 올릴 글이 아직이에요');
});

test('a public reply keeps numbers out and thinks twice about stars', async ({ page }) => {
  const s = await open(page, 'review-reply');
  await go(s, '처음 글 넣기');
  await go(s, '모두에게 보이게 올리기');
  await expect(s.getByText('[ ] 안을 채우거나 지워 주세요')).toBeVisible();
  await state(page, '전화번호가 있음');
  await go(s, '모두에게 보이게 올리기');
  await expect(s.getByLabel('답', { exact: true })).toBeFocused();
  await state(page, '별을 올려 달라고 함');
  await go(s, '모두에게 보이게 올리기');
  await dialog(page, '고쳐 쓰기');
  await expect(s.getByLabel('답', { exact: true })).toBeFocused();
});

test('the register adds, takes back, asks age and gives change', async ({ page }) => {
  const s = await open(page, 'checkout-register');
  await go(s, /^라테/);
  await go(s, /^라테/);
  await go(s, /^소금빵/);
  await go(s, '소금빵 하나 빼기');
  await go(s, '되돌리기');
  await expect(s.locator('.cb-due b')).toHaveText('12,500원');
  await go(s, /^병맥주/);
  await dialog(page, '담지 않기');
  await expect(s.locator('.cb-due b')).toHaveText('12,500원');
  await go(s, '현금으로 받기');
  await s.getByLabel('받은 돈').fill('10000');
  await go(s, '받았어요');
  await expect(s.getByText('2,500원이 모자라요')).toBeVisible();
  await go(s, '20,000원');
  await go(s, '받았어요');
  await expect(heading(s)).toHaveText('거스름돈 7,500원');
});

test('a split says who pays the odd won and keeps what was paid', async ({ page }) => {
  const s = await open(page, 'split-payment');
  await expect(s.getByText('첫 번째 분이 20원 더 내요', { exact: false })).toBeVisible();
  await s.getByRole('radio').nth(1).check();
  await go(s, '1번째 분, 16,000원 받기');
  await expect(heading(s)).toHaveText('31,000원 남았어요');
  await expect(s.getByRole('radio')).toHaveCount(0);
  await go(s, '2번째 분, 18,000원 받기');
  await go(s, '3번째 분, 13,000원 받기');
  await expect(heading(s)).toHaveText('모두 받았어요');
});

test('the drawer shows the expected money only after counting', async ({ page }) => {
  const s = await open(page, 'cash-count');
  await expect(s.getByText('있어야 할 돈', { exact: true })).toHaveCount(0);
  await go(s, '다 셌어요');
  await expect(s.getByLabel('50,000원')).toBeFocused();
  await state(page, '모자람');
  await expect(heading(s)).toHaveText('10,000원이 모자라요');
  await go(s, '오늘 마치기');
  await expect(s.getByLabel('짐작되는 까닭')).toBeFocused();
  await s.getByLabel('짐작되는 까닭').fill('모름');
  await go(s, '오늘 마치기');
  await expect(heading(s)).toHaveText('오늘을 마쳤어요');
});

test('a refund goes back the way it was paid, once', async ({ page }) => {
  const s = await open(page, 'counter-refund');
  await s.getByLabel('영수증 번호').fill('20418');
  await go(s, '찾기');
  await expect(s.getByRole('checkbox', { name: /이불 덮개/ })).toBeDisabled();
  await go(s, '돌려주기');
  await expect(s.getByRole('checkbox').first()).toBeFocused();
  await s.getByRole('checkbox', { name: /베개/ }).check();
  await expect(heading(s)).toHaveText('21,600원을 돌려줘요');
  await s.getByRole('radio').first().check();
  await go(s, '돌려주기');
  await dialog(page, '돌려주기');
  await expect(heading(s)).toHaveText('21,600원을 돌려줬어요');
});

test('tables with work come first and a party sees only tables that fit', async ({ page }) => {
  const s = await open(page, 'table-status');
  await expect(s.getByRole('listitem').first()).toContainText('3번');
  await go(s, '3번 식탁, 계산했어요');
  await go(s, '되돌리기');
  for (let i = 0; i < 4; i += 1) await go(s, '한 명 많게');
  await expect(s.getByRole('listitem')).toHaveCount(1);
  await go(s, '6번 식탁, 앉히기');
  await expect(heading(s)).toHaveText('비어 있는 식탁 1개');
});

test('a called team is not dropped at once and waiting is a range', async ({ page }) => {
  const s = await open(page, 'walk-in-list');
  await expect(s.getByText('지금 오면 30~40분쯤 기다려요')).toBeVisible();
  await go(s, '나무 팀 부르기');
  await go(s, '나무 팀 안 왔어요');
  await go(s, '되돌리기');
  await expect(s.getByRole('listitem')).toHaveCount(3);
  await go(s, '줄에 넣기');
  await expect(s.getByLabel('부를 이름')).toBeFocused();
});

test('today is compared with the same hours a week ago', async ({ page }) => {
  const s = await open(page, 'sales-today');
  await expect(heading(s)).toHaveText('756,000원');
  await expect(s.getByText('지난주 월요일 같은 때까지보다 8% 적어요', { exact: false })).toBeVisible();
  await go(s, '표로 보기');
  await expect(s.getByRole('row')).toHaveCount(5);
});

test('sold out tells every place and the orders already in', async ({ page }) => {
  const s = await open(page, 'sold-out-switch');
  await s.getByRole('switch', { name: /소금빵/ }).uncheck();
  await expect(s.getByText('이미 들어온 주문이 2개 있어요', { exact: false }).first()).toBeVisible();
  await state(page, '한 곳이 안 바뀜');
  await expect(heading(s)).toHaveText('배달 앱은 아직 안 바뀌었어요');
  await go(s, '배달 앱에 다시 알리기');
  await expect(heading(s)).toHaveText('1가지를 내렸어요');
});

for (const part of [0, 1, 2, 3]) {
  test(`every state fits a 360px phone and stays readable (${part + 1}/4)`, async ({ page }) => {
    test.setTimeout(120_000);
    await page.setViewportSize({ width: 360, height: 800 });
    for (const id of IDS.slice(part * 8, part * 8 + 8)) {
      const s = await open(page, id, 'mobile');
      const pick = s.getByLabel('상태', { exact: true });
      const labels = await pick.locator('option').allTextContents();
      for (const label of labels) {
        await pick.selectOption({ label });
        const bad = await s.evaluate((el) => {
          const out: string[] = [];
          const edge = el.getBoundingClientRect().right + 1;
          for (const n of el.querySelectorAll<HTMLElement>('*')) {
            const r = n.getBoundingClientRect();
            if (!r.width || n.closest('svg') || n.closest('.wc-visually-hidden') || getComputedStyle(n).clipPath !== 'none') continue;
            if (r.right > edge) out.push(`wide ${n.tagName}.${n.className}`);
            const own = [...n.childNodes].some((c) => c.nodeType === 3 && c.textContent!.trim());
            if (own && n.textContent !== '9:41' && parseFloat(getComputedStyle(n).fontSize) < 12) out.push(`small ${n.tagName} ${n.textContent}`);
          }
          return out.slice(0, 4);
        });
        expect(bad, `${id} · ${label}`).toEqual([]);
      }
    }
  });
}
