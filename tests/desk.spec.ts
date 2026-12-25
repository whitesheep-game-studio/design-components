import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 고객·영업·외주·무역 관리 32종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'customer-record contact-log customer-merge customer-segment contact-consent promise-list customer-handover renewal-watch deal-pipeline deal-room lead-triage visit-plan visit-report discount-request sales-forecast order-entry work-order supplied-material vendor-progress work-inspection rework-request payment-due scope-change vendor-access trade-terms trade-documents shipment-track customs-entry tariff-code landed-cost fx-exposure letter-of-credit'.split(' ');
const heading = (s: ReturnType<Page['locator']>) => s.getByRole('heading', { level: 3 }).first();

const go = (s: ReturnType<Page['locator']>, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();

test('a customer shows the next task first and hides the phone number', async ({ page }) => {
  const s = await open(page, 'customer-record');
  await expect(s.getByText('010-0000-4821')).toHaveCount(0);
  await go(s, '번호 다 보기');
  await expect(s.getByText('010-0000-4821')).toBeVisible();
  await expect(s.getByRole('status')).toContainText('본 것은 기록에 남아요');
  await go(s, '했어요');
  await expect(s.getByRole('button', { name: '되돌리기' })).toBeFocused();
  await expect(s.getByText('정해진 일이 없어요', { exact: false })).toBeVisible();
  await state(page, '못 보는 칸');
  await expect(s.getByText('볼 수 없어요. 회계팀만 봐요')).toBeVisible();
});

test('a contact needs what was said and what comes next', async ({ page }) => {
  const s = await open(page, 'contact-log');
  await go(s, '연락 적기');
  await go(s, '저장하기');
  await expect(s.getByLabel('나눈 말')).toBeFocused();
  await s.getByLabel('나눈 말').fill('상자를 더 보고 싶어 해요');
  await go(s, '저장하기');
  await expect(s.getByLabel('다음 할 일', { exact: true })).toBeFocused();
  await s.getByRole('checkbox', { name: '다음 할 일이 없어요' }).check();
  await go(s, '저장하기');
  await expect(s.getByText('3번 연락했어요')).toBeVisible();
  await expect(heading(s)).toBeFocused();
  await go(s, '전 글 보기');
  await expect(s.getByText('견본 4개를 받았다고 했어요.', { exact: false })).toBeVisible();
});

test('merging asks for each different field and can be undone', async ({ page }) => {
  const s = await open(page, 'customer-merge');
  await go(s, '합치기');
  await expect(s.getByRole('radio').first()).toBeFocused();
  for (const n of [/4821/, /buy@/, /박별/]) await s.getByRole('radio', { name: n }).check();
  await go(s, '합치기');
  await page.getByRole('alertdialog').getByRole('button', { name: '합치기' }).click();
  await expect(heading(s)).toHaveText('하나로 합쳤어요');
  await go(s, '되돌리기');
  await expect(heading(s)).toHaveText('같은 고객일까요?');
});

test('a segment counts again and says who is left out', async ({ page }) => {
  const s = await open(page, 'customer-segment');
  await expect(s.getByText('118명')).toBeVisible();
  await s.getByLabel('있는 곳').selectOption({ label: '서울·경기' });
  await expect(s.getByText('118명')).toHaveCount(0);
  await expect(s.getByText('광고를 받겠다고 하지 않음')).toBeVisible();
  await s.getByLabel('산 물건').selectOption({ label: '스티커' });
  await expect(s.getByText('이 조건을 바꿔 보세요', { exact: false })).toBeVisible();
});

test('stopping is at once, starting needs how it was given', async ({ page }) => {
  const s = await open(page, 'contact-consent');
  await s.getByRole('switch', { name: /문자/ }).click();
  await expect(s.getByRole('switch', { name: /문자/ })).not.toBeChecked();
  await s.getByRole('switch', { name: /전화/ }).click();
  await expect(s.getByRole('switch', { name: /전화/ })).not.toBeChecked();
  await go(s, '동의 적기');
  await expect(s.getByLabel('어떻게 받았는지')).toBeFocused();
  await s.getByLabel('어떻게 받았는지').fill('방금 통화');
  await go(s, '동의 적기');
  await expect(s.getByRole('switch', { name: /전화/ })).toBeChecked();
});

test('moving a promise asks whether the customer knows', async ({ page }) => {
  const s = await open(page, 'promise-list');
  await go(s, '색 견본 보내기 날 바꾸기');
  await go(s, '바꾸기');
  await expect(s.getByRole('button', { name: '알렸어요', exact: true })).toBeFocused();
  await go(s, '아직이에요');
  await go(s, '바꾸기');
  await expect(s.getByText('고객에게 아직 안 알림', { exact: false })).toBeVisible();
  await expect(s.getByText('늦은 것은 없어요')).toBeVisible();
});

test('a handover stays mine until it is taken', async ({ page }) => {
  const s = await open(page, 'customer-handover');
  await expect(s.getByRole('radio', { name: /정강/ })).toBeDisabled();
  await go(s, '넘겨도 되는지 묻기');
  await expect(s.getByRole('radio').first()).toBeFocused();
  await s.getByRole('radio', { name: /박별/ }).check();
  await go(s, '넘겨도 되는지 묻기');
  await expect(s.getByText('받기 전까지는 내가 맡고 있어요')).toBeVisible();
});

test('ending a contract keeps what the customer said', async ({ page }) => {
  const s = await open(page, 'renewal-watch');
  await expect(s.getByText('%', { exact: false })).toHaveCount(0);
  await go(s, '끝내기로 했어요');
  await expect(s.getByLabel('그만둔다면 고객이 한 말')).toBeFocused();
  await s.getByLabel('그만둔다면 고객이 한 말').fill('값이 비싸요');
  await go(s, '끝내기로 했어요');
  await expect(s.getByText('고객이 한 말: 값이 비싸요')).toBeVisible();
});

test('a deal moves by button, asks what is missing and goes back', async ({ page }) => {
  const s = await open(page, 'deal-pipeline');
  await go(s, '별빛상사, 조건 맞춤으로 옮기기');
  await expect(s.getByRole('button', { name: '되돌리기', exact: true })).toBeFocused();
  await s.getByRole('button', { name: /^조건 맞춤\s*2개/ }).click();
  await go(s, '구름전자, 맺음으로 옮기기');
  await expect(s.getByLabel('정하는 사람')).toBeFocused();
  await s.getByLabel('정하는 사람').fill('노을');
  await go(s, '넣고 옮기기');
  await expect(s.getByRole('button', { name: /^맺음\s*1개/ })).toBeVisible();
  await go(s, '되돌리기');
  await expect(s.getByRole('button', { name: /^맺음\s*0개/ })).toBeVisible();
});

test('a deal says it does not know who decides', async ({ page }) => {
  const s = await open(page, 'deal-room');
  await go(s, '풀렸어요');
  await expect(s.getByText('막힌 것이 없어요.')).toBeVisible();
  await state(page, '정할 사람 모름');
  await expect(s.getByText('마지막에 정하는 사람을 몰라요')).toBeVisible();
});

test('a lead is refused only after the words are shown', async ({ page }) => {
  const s = await open(page, 'lead-triage');
  await go(s, '거절하기');
  await go(s, '이대로 보내기');
  await expect(s.getByRole('button', { name: '우리가 안 만드는 것' })).toBeFocused();
  await go(s, '너무 적은 수');
  await expect(s.getByText('5천 개부터', { exact: false })).toBeVisible();
  await go(s, '이대로 보내기');
  await expect(heading(s)).toHaveText('별빛상사');
  await expect(s.getByRole('button', { name: '이바다' })).toHaveAttribute('aria-pressed', 'true');
});

test('reordering visits does not move the agreed time', async ({ page }) => {
  const s = await open(page, 'visit-plan');
  await go(s, '구름전자 위로');
  await expect(s.getByText('오후 2시 구름전자')).toBeVisible();
  await expect(s.getByText('늦을 것 같아요', { exact: false })).toBeVisible();
  await go(s, '하늘푸드 빼기');
  await go(s, '되돌리기');
  await expect(s.getByText('오후 12시 하늘푸드')).toBeVisible();
});

test('a visit report wants a day for a promise', async ({ page }) => {
  const s = await open(page, 'visit-report');
  await s.getByLabel('들은 것').fill('완충재가 딱딱해져요');
  await s.getByLabel('우리가 약속한 것', { exact: false }).fill('다른 견본 보내기');
  await go(s, '저장하기');
  await expect(s.getByLabel('언제까지')).toBeFocused();
  await s.getByLabel('언제까지').fill('2027-01-05');
  await go(s, '저장하기');
  await expect(heading(s)).toHaveText('방문을 적었어요');
});

test('a discount shows what is left and who allows it', async ({ page }) => {
  const s = await open(page, 'discount-request');
  await s.getByLabel('깎을 퍼센트').fill('3');
  await expect(s.getByText('5%까지는 혼자 정할 수 있어요')).toBeVisible();
  await s.getByLabel('깎을 퍼센트').fill('20');
  await expect(s.getByText('들인 값보다 낮아요')).toBeVisible();
  await s.getByLabel('깎을 퍼센트').fill('8');
  await go(s, '허락 부탁하기');
  await expect(s.getByLabel('왜 깎아야 하나요?')).toBeFocused();
  await s.getByLabel('왜 깎아야 하나요?').fill('다른 곳이 더 싸요');
  await go(s, '허락 부탁하기');
  await expect(s.getByText('답이 오기 전에는 고객에게 말하지 마세요')).toBeVisible();
});

test('a forecast keeps sure and likely apart', async ({ page }) => {
  const s = await open(page, 'sales-forecast');
  await expect(heading(s)).toHaveText('4,200만 원은 확실해요');
  await s.getByLabel('구름전자 완충재, 얼마나 확실한가요?').selectOption({ label: '확실해요' });
  await expect(heading(s)).toHaveText('7,400만 원은 확실해요');
  await expect(s.getByText('이번에는 1건을 내가 고쳤어요', { exact: false })).toBeVisible();
});

test('an order asks how to send what is short and says the credit limit', async ({ page }) => {
  const s = await open(page, 'order-entry');
  await s.getByLabel('포장 상자 중간 크기 수').fill('30000');
  await go(s, '수주 넣기');
  await expect(s.getByRole('radio', { name: /두 번에/ })).toBeFocused();
  await s.getByRole('radio', { name: /두 번에/ }).check();
  await go(s, '수주 넣기');
  await expect(heading(s)).toHaveText('수주를 넣었어요');
  await state(page, '외상 한도 넘음');
  await expect(s.getByText('외상 한도를', { exact: false })).toBeVisible();
});

test('work is not started before it is accepted', async ({ page }) => {
  const s = await open(page, 'work-order');
  await go(s, '글로 보내기');
  await expect(s.getByLabel('검사할 기준')).toBeFocused();
  await expect(s.getByText('검사할 기준이 비었어요')).toBeVisible();
  await s.getByLabel('검사할 기준').fill('모서리가 벌어지지 않음');
  await go(s, '글로 보내기');
  await expect(heading(s)).toHaveText('한울목공의 답을 기다려요');
  await state(page, '먼저 시작하려 함');
  await expect(s.getByText('아직 시작하면 안 돼요')).toBeVisible();
});

test('material that does not match needs a reason, not blame', async ({ page }) => {
  const s = await open(page, 'supplied-material');
  await expect(heading(s)).toHaveText('셈과 맞아요');
  await s.getByLabel('소나무 판, 센 수').fill('41');
  await expect(s.getByText('13장 모자라요', { exact: true })).toBeVisible();
  await go(s, '확인 부탁하기');
  await expect(s.getByLabel('왜 다른지', { exact: false })).toBeFocused();
});

test('no news is not on time, and our own turn comes first', async ({ page }) => {
  const s = await open(page, 'vendor-progress');
  await expect(s.getByRole('listitem').first()).toContainText('우리 차례');
  await expect(s.getByText('되고 있는지 몰라요', { exact: false })).toBeVisible();
  await go(s, '바른쇠에 물어보기');
  await expect(s.getByRole('button', { name: '바른쇠에 물어보기' })).toBeDisabled();
});

test('an inspection looks at every agreed point and says why it differs', async ({ page }) => {
  const s = await open(page, 'work-inspection');
  await go(s, '결과 알리기');
  await expect(s.getByRole('radio').first()).toBeFocused();
  await s.getByText('맞아요').nth(0).click();
  await s.getByText('달라요').nth(1).click();
  await s.getByText('맞아요').nth(2).click();
  await go(s, '고칠 것 알리기');
  await expect(s.getByLabel('어떻게 다른가요?')).toBeFocused();
  await s.getByLabel('어떻게 다른가요?').fill('12개가 커요');
  await go(s, '고칠 것 알리기');
  await expect(heading(s)).toHaveText('고쳐 달라고 알렸어요');
});

test('rework asks who pays and shows the other side in their words', async ({ page }) => {
  const s = await open(page, 'rework-request');
  await go(s, '다시 해 달라고 하기');
  await expect(s.getByRole('button', { name: '한울목공이 내요' })).toBeFocused();
  await state(page, '다르게 봄');
  await expect(s.getByText('나무 판이 처음부터 5mm 길었어요', { exact: false })).toBeVisible();
  await go(s, '우리가 내기로 하기');
  await expect(s.getByText('우리가 내요')).toBeVisible();
});

test('a late payment asks once before money leaves', async ({ page }) => {
  const s = await open(page, 'payment-due');
  await expect(s.getByText('우리 쪽에서 막혔어요', { exact: false })).toBeVisible();
  await go(s, '맑은칠에 1,320,000원 보내기');
  await page.getByRole('alertdialog').getByRole('button', { name: '보내기' }).click();
  await expect(heading(s)).toHaveText('줄 돈 2건');
});

test('a change shows both sides and pays for what is made', async ({ page }) => {
  const s = await open(page, 'scope-change');
  await s.getByLabel('바꿀 수').fill('200');
  await go(s, '바꿔도 되는지 묻기');
  await expect(s.getByLabel('바꿀 수')).toBeFocused();
  await s.getByLabel('바꿀 수').fill('100');
  await expect(s.getByText('이미 만든 120개 값', { exact: false })).toBeVisible();
  await go(s, '바꿔도 되는지 묻기');
  await expect(s.getByText('받아들이기 전에는 처음 정한 대로 해요')).toBeVisible();
});

test('access needs an end day and closes at once', async ({ page }) => {
  const s = await open(page, 'vendor-access');
  await go(s, '새로 부르기');
  await s.getByLabel('이름', { exact: true }).fill('이든');
  await s.getByRole('checkbox', { name: '고객 주소' }).check();
  await expect(s.getByText('고객 정보가 보여요')).toBeVisible();
  await go(s, '부르기');
  await expect(s.getByLabel('끝나는 날')).toBeFocused();
  await go(s, '김솔 님 닫기');
  await page.getByRole('alertdialog').getByRole('button', { name: '닫기' }).click();
  await expect(heading(s)).toHaveText('밖의 사람 1명이 볼 수 있어요');
});

test('a trade term splits who pays from who is responsible', async ({ page }) => {
  const s = await open(page, 'trade-terms');
  await expect(s.getByText('보험은 아무도 들지 않아요')).toBeVisible();
  await s.getByRole('radio', { name: /^CIF/ }).check();
  await expect(s.getByText('보험은 아무도 들지 않아요')).toHaveCount(0);
  await expect(s.getByText('배에 실은 때')).toBeVisible();
  await go(s, '열한 가지 모두 보기');
  await expect(s.getByRole('radio')).toHaveCount(11);
  await go(s, '견적에 넣기');
  await expect(s.getByLabel('내리는 항구')).toBeFocused();
});

test('documents show what each one says before they can be sent', async ({ page }) => {
  const s = await open(page, 'trade-documents');
  await expect(s.getByText('4,820kg')).toBeVisible();
  await expect(s.getByRole('button', { name: '관세사에게 보내기' })).toBeDisabled();
  await go(s, '무게, 고친 서류 받았어요');
  await go(s, '받아서 넣었어요');
  await expect(s.getByRole('button', { name: '관세사에게 보내기' })).toBeEnabled();
});

test('a shipment says the old day and when the news came', async ({ page }) => {
  const s = await open(page, 'shipment-track');
  await expect(s.getByText('오늘 오전 9시에 받은 정보예요', { exact: false })).toBeVisible();
  await state(page, '늦어짐');
  await expect(s.locator('s')).toHaveText('1월 4일 월요일');
  await state(page, '소식 없음');
  await expect(heading(s)).toHaveText('어디쯤인지 몰라요');
});

test('customs says whose turn it is and does not blame an inspection', async ({ page }) => {
  const s = await open(page, 'customs-entry');
  await go(s, '원산지증명서 넣기');
  await expect(heading(s)).toHaveText('관세사가 신고할 차례예요');
  await state(page, '물건 검사');
  await expect(s.getByText('잘못이 있다는 뜻이 아니에요', { exact: false })).toBeVisible();
  await state(page, '세금 낼 차례');
  await go(s, '2,914,000원 내기');
  await expect(heading(s)).toHaveText('들여와도 돼요');
});

test('a tariff code is a candidate and nothing is guessed', async ({ page }) => {
  const s = await open(page, 'tariff-code');
  await go(s, '나무');
  await expect(s.getByRole('radio')).toHaveCount(2);
  await go(s, '관세사에게 확인 부탁하기');
  await expect(s.getByRole('radio').first()).toBeFocused();
  await s.getByLabel('물건 이름').fill('반짝이 풀');
  await expect(s.getByText('에 맞는 후보가 없어요', { exact: false })).toBeVisible();
  await expect(s.getByRole('radio')).toHaveCount(0);
});

test('a missing cost is not zero', async ({ page }) => {
  const s = await open(page, 'landed-cost');
  await expect(s.getByText('빠졌어요', { exact: true })).toBeVisible();
  await expect(heading(s)).toHaveText('1,990원');
  await s.getByLabel('항구에서 창고까지 드는 값').fill('420000');
  await expect(s.getByText('빠졌어요', { exact: true })).toHaveCount(0);
  await expect(heading(s)).toHaveText('2,032원');
});

test('currency only counts and never says which way it goes', async ({ page }) => {
  const s = await open(page, 'fx-exposure');
  await expect(heading(s)).toHaveText('27,000원 덜 남아요');
  await go(s, '5% 내리면');
  await expect(heading(s)).toHaveText('135,000원 더 남아요');
  await expect(s.getByText('오를지 내릴지는 몰라요', { exact: false })).toBeVisible();
});

test('a letter of credit is checked line by line and the bank decides', async ({ page }) => {
  const s = await open(page, 'letter-of-credit');
  await go(s, '은행에 내기');
  await expect(s.getByRole('radio').first()).toBeFocused();
  for (const i of [0, 1, 2]) await s.getByText('맞아요', { exact: true }).nth(i).click();
  await expect(s.getByText('은행이 다르게 볼 수 있어요', { exact: false })).toBeVisible();
  await go(s, '은행에 내기');
  await expect(s.getByText('받아 줄지는 은행이 살펴보고 정해요')).toBeVisible();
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
