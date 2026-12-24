import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** WSDS 1.11.0 인사·재고·상담·건강 32종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};

test('clocking in shows only the next step and can be undone', async ({ page }) => {
  const s = await open(page, 'clock-in');
  await expect(s.getByRole('button', { name: '퇴근 찍기' })).toHaveCount(0);
  await s.getByRole('button', { name: '출근 찍기' }).click();
  await s.getByRole('button', { name: '쉬기', exact: true }).click();
  await expect(s.getByText('쉬는 중이에요')).toBeVisible();
  await s.getByRole('button', { name: '쉬기 되돌리기' }).click();
  await expect(s.getByText('일하는 중이에요')).toBeVisible();
  await s.getByRole('button', { name: '퇴근 찍기' }).click();
  await expect(s.getByText('9시간 6분 일했어요')).toBeVisible();
});

test('leave skips days off, stops at the balance and can be withdrawn', async ({ page }) => {
  const s = await open(page, 'leave-request');
  await expect(s.getByText('2일을 써요')).toBeVisible();
  await expect(s.getByText(/쉬는 날 3일은 뺐어요/)).toBeVisible();
  await s.getByLabel('시작하는 날').selectOption('28');
  await s.getByLabel('오전만 쉬기').check();
  await s.getByRole('button', { name: '0.5일 신청하기' }).click();
  await expect(s.getByRole('heading', { name: '연차 0.5일을 신청했어요' })).toBeFocused();
  await s.getByRole('button', { name: '신청 거두기' }).click();
  await s.getByLabel('시작하는 날').selectOption('30');
  await s.getByLabel('끝나는 날').selectOption('28');
  await expect(s.getByText('끝나는 날이 시작하는 날보다 빨라요.')).toBeVisible();
  await expect(s.getByRole('button', { name: /신청하기/ })).toBeDisabled();
});

test('approving leave updates who is left and never shows the reason', async ({ page }) => {
  const s = await open(page, 'leave-calendar');
  await expect(s.locator('[data-short]')).toHaveCount(1);
  await s.getByRole('button', { name: '승인하기' }).click();
  await expect(s.locator('[data-short]')).toHaveCount(2);
  await expect(s.getByText('기다리는 중')).toHaveCount(0);
});

test('a shift stays mine until the other person accepts', async ({ page }) => {
  const s = await open(page, 'shift-schedule');
  await s.getByRole('button', { name: '12월 24일 목요일 근무 바꾸기' }).click();
  await expect(s.getByRole('radio', { name: /최나무/ })).toBeDisabled();
  await s.getByRole('radio', { name: /박바다/ }).check();
  await s.getByRole('button', { name: '부탁하기' }).click();
  await expect(s.getByText('박바다 님의 답을 기다려요')).toBeVisible();
  await s.getByRole('button', { name: /요청 거두기/ }).click();
  await expect(s.getByText('박바다 님의 답을 기다려요')).toHaveCount(0);
});

test('a payslip hides every amount until asked and adds up', async ({ page }) => {
  const s = await open(page, 'payslip');
  await expect(s.getByText(/\d원/)).toHaveCount(0);
  await s.getByRole('button', { name: '금액 보기' }).click();
  await expect(s.getByText('2,910,000원')).toBeVisible();
  await expect(s.getByText('+3,270,000원')).toBeVisible();
  await expect(s.getByText('−360,000원')).toBeVisible();
});

test('onboarding counts only my own tasks', async ({ page }) => {
  const s = await open(page, 'onboarding-checklist');
  await expect(s.getByText('꼭 할 일이 3개 남았어요')).toBeVisible();
  await expect(s.getByRole('checkbox')).toHaveCount(5);
  await s.getByRole('button', { name: '개발 도구 깔기, 막혔어요' }).click();
  await expect(s.getByText('막혔다고 최나무 님에게 알렸어요')).toBeVisible();
  for (const b of await s.getByRole('checkbox').all()) await b.check();
  await expect(s.getByText('내가 할 일을 다 했어요')).toBeVisible();
});

test('a review is not sent while a goal is empty', async ({ page }) => {
  const s = await open(page, 'performance-review');
  await s.getByRole('button', { name: '이서윤 님에게 보내기' }).click();
  await expect(s.getByText('한 일을 쓰고 단계를 골라 주세요.')).toBeVisible();
  await expect(s.getByLabel('한 일과 근거').nth(1)).toBeFocused();
  await s.getByLabel('한 일과 근거').nth(1).fill('모임을 네 번 열었다');
  await s.getByRole('radio', { name: /^해냈어요/ }).nth(1).check();
  await s.getByRole('button', { name: '이서윤 님에게 보내기' }).click();
  await expect(s.getByRole('button', { name: '보냈어요' })).toBeDisabled();
});

test('stock shows what can be used and a move is fixed by a new line', async ({ page }) => {
  let s = await open(page, 'stock-list');
  await s.getByRole('button', { name: '모자란 것만' }).click();
  await expect(s.getByRole('listitem')).toHaveCount(2);
  await s.getByRole('button', { name: '검은 펜 시키기' }).click();
  await expect(s.getByText('발주서에 담았어요', { exact: true })).toBeVisible();
  s = await open(page, 'stock-movement');
  await expect(s.getByRole('listitem')).toHaveCount(4);
  await s.getByRole('button', { name: '수 바로잡기' }).click();
  await s.getByRole('radio', { name: '망가졌어요' }).check();
  await s.getByRole('button', { name: '1권 빼기' }).click();
  await expect(s.getByRole('listitem')).toHaveCount(5);
  await expect(s.getByText('N-104 · 매장에 19권 있어요')).toBeVisible();
});

test('receiving needs a reason for each difference and rejects unknown codes', async ({ page }) => {
  const s = await open(page, 'goods-receipt');
  await s.getByLabel(/바코드 번호/).fill('99999');
  await s.getByLabel(/바코드 번호/).press('Enter');
  await expect(s.getByRole('status')).toContainText('이 발주에 없는 번호예요');
  await s.getByLabel(/바코드 번호/).fill('88001');
  await s.getByLabel(/바코드 번호/).press('Enter');
  await expect(s.getByLabel('줄 공책 온 수', { exact: true }).getByRole('textbox')).toHaveValue('10');
  await s.getByRole('button', { name: '받기 끝내기' }).press('Enter');
  await expect(s.getByRole('status')).toContainText('까닭을 골라 주세요: 투명 테이프');
  await s.getByRole('button', { name: '나중에 와요' }).click();
  await s.getByRole('button', { name: '받기 끝내기' }).click();
  await expect(s.getByRole('status')).toContainText('받기를 끝냈어요');
});

test('picking goes place by place and accepts a short amount', async ({ page }) => {
  const s = await open(page, 'pick-list');
  await s.getByLabel(/자리에 적힌 번호/).fill('12');
  await s.getByRole('button', { name: '5자루 꺼냈어요' }).click();
  await expect(s.getByRole('heading', { name: '2통로 3칸' })).toBeFocused();
  await s.getByRole('button', { name: '모자라요' }).click();
  await s.getByLabel(/자리에 적힌 번호/).fill('23');
  await s.getByRole('button', { name: '자리에 없어요' }).click();
  await s.getByRole('button', { name: '11권만 꺼내고 다음' }).click();
  await s.getByLabel(/자리에 적힌 번호/).fill('41');
  await s.getByRole('button', { name: '2개 꺼냈어요' }).click();
  await expect(s.getByText(/모자란 물건이 있어요/)).toBeVisible();
  await s.getByRole('button', { name: '방금 것 되돌리기' }).click();
  await expect(s.getByRole('heading', { name: '4통로 1칸' })).toBeVisible();
});

test('counting hides the book numbers and tells empty from zero', async ({ page }) => {
  const s = await open(page, 'stock-count');
  await s.getByLabel(/줄 공책/).fill('18');
  await s.getByLabel(/검은 펜/).fill('14');
  await expect(s.getByText(/기록은 \d/)).toHaveCount(0);
  await s.getByRole('button', { name: '다 셌어요' }).click();
  await expect(s.getByText(/하나도 없으면 0을/)).toBeVisible();
  await s.getByLabel(/투명 테이프/).fill('0');
  await s.getByRole('button', { name: '다 셌어요' }).click();
  await expect(s.getByRole('heading', { name: '2가지가 기록과 달라요' })).toBeFocused();
  await expect(s.getByText('기록은 20권 · 2권 적어요')).toBeVisible();
  await expect(s.getByRole('button', { name: '승인으로 보내기' })).toBeDisabled();
  for (const b of await s.getByRole('button', { name: '모르겠어요' }).all()) await b.click();
  await s.getByRole('button', { name: '승인으로 보내기' }).click();
  await expect(s.getByText('승인하기 전까지 재고는 바뀌지 않아요.')).toBeVisible();
});

test('the map finds a thing by name and says why a place is closed', async ({ page }) => {
  const s = await open(page, 'warehouse-map');
  await s.getByLabel('물건 찾기').fill('봉투');
  await s.getByLabel('물건 찾기').press('Enter');
  await expect(s.getByRole('button', { name: /^3통로 1칸/ })).toHaveAttribute('aria-pressed', 'true');
  await s.getByRole('button', { name: '3통로 3칸, 막힘' }).click();
  await expect(s.getByText(/선반을 고치고 있어요/)).toBeVisible();
});

test('an order below the smallest amount cannot go on', async ({ page }) => {
  const s = await open(page, 'purchase-order');
  await expect(s.getByRole('button', { name: '승인 부탁하기' })).toBeDisabled();
  await s.getByRole('textbox', { name: /검은 펜/ }).fill('50');
  await expect(s.getByText('145,000원')).toBeVisible();
  await s.getByRole('button', { name: '승인 부탁하기' }).click();
  await expect(s.locator('[aria-current=step]')).toHaveText('승인 기다림');
});

test('blocking a lot moves on to the next one, a late lot needs a choice', async ({ page }) => {
  const s = await open(page, 'lot-tracker');
  await s.getByRole('button', { name: '묶음 A12 막기' }).click();
  await s.getByRole('button', { name: '포장이 상했어요' }).click();
  await expect(s.getByText('먼저 나갈 묶음은 B03이에요')).toBeVisible();
  await s.getByRole('button', { name: '정리하기' }).click();
  await s.getByRole('radio', { name: '돌려보내기' }).check();
  await s.getByRole('button', { name: '6개 돌려보내기' }).click();
  await expect(s.getByText('돌려보냄')).toBeVisible();
});

test('new tickets wait behind a count and a taken one leaves the shared list', async ({ page }) => {
  const s = await open(page, 'ticket-queue');
  await expect(s.getByRole('listitem').first()).toContainText('20분 늦었어요');
  await expect(s.getByRole('listitem')).toHaveCount(3);
  await s.getByRole('button', { name: '새 문의 2개 보기' }).click();
  await expect(s.getByRole('listitem')).toHaveCount(5);
  await s.getByRole('button', { name: '결제가 두 번 됐어요, 맡기' }).click();
  await expect(s.getByRole('listitem')).toHaveCount(4);
  await s.getByRole('button', { name: '내가 맡음 1' }).click();
  await expect(s.getByRole('listitem')).toHaveCount(1);
});

test('a note never changes the state and drafts are kept apart', async ({ page }) => {
  const s = await open(page, 'ticket-detail');
  await s.getByLabel('구름 손님에게 갈 답').fill('확인하고 있어요');
  await s.getByRole('button', { name: '팀 메모' }).click();
  await s.getByLabel('팀만 보는 메모').fill('내일 다시 보기');
  await s.getByRole('button', { name: '메모 남기기' }).click();
  await expect(s.getByText('답할 차례')).toBeVisible();
  await s.getByRole('button', { name: '손님에게 답' }).click();
  await expect(s.getByLabel('구름 손님에게 갈 답')).toHaveValue('확인하고 있어요');
  await s.getByRole('button', { name: '답 보내고 끝내기' }).click();
  await s.getByRole('button', { name: '다시 열기' }).click();
  await expect(s.getByText('답할 차례')).toBeVisible();
});

test('the answer timer counts down, pauses with a reason and keeps the result', async ({ page }) => {
  await page.clock.install();
  const s = await open(page, 'sla-timer');
  await page.clock.runFor(4000);
  await expect(s.getByRole('timer')).toHaveText('12분 30초 남았어요');
  await s.getByRole('button', { name: '손님에게 묻고 멈추기' }).click();
  await expect(s.getByText(/손님의 답을 기다리는 동안/)).toBeVisible();
  await page.clock.runFor(4000);
  await s.getByRole('button', { name: '다시 세기' }).click();
  await expect(s.getByRole('timer')).toHaveText('12분 30초 남았어요');
  await s.getByRole('button', { name: '답했어요' }).click();
  await expect(s.getByRole('timer')).toHaveText('47분 30초 만에 답했어요');
});

test('a canned reply is filled in, checked and never sent by itself', async ({ page }) => {
  const s = await open(page, 'canned-replies');
  await s.getByLabel('답 찾기').fill('배송지');
  await s.getByRole('radio', { name: '배송지 바꾸기' }).check();
  await expect(s.getByRole('button', { name: '답 칸에 넣기' })).toBeDisabled();
  await s.getByLabel(/새 주소/).fill('별빛로 3');
  await s.getByRole('button', { name: '답 칸에 넣기' }).click();
  await expect(s.getByLabel('구름 손님에게 갈 답')).toHaveValue('구름 손님, 주문 77번의 배송지를 별빛로 3으로 바꿨어요.');
  await expect(s.getByLabel('구름 손님에게 갈 답')).toBeFocused();
});

test('help is found by another word and asking a person stays in sight', async ({ page }) => {
  const s = await open(page, 'help-center');
  await s.getByLabel('도움말 찾기').fill('환불');
  await s.getByRole('button', { name: '주문을 취소하고 싶어요' }).click();
  await expect(s.getByRole('heading', { name: '주문을 취소하고 싶어요' })).toBeFocused();
  await s.getByRole('button', { name: '안 됐어요' }).click();
  await expect(s.getByRole('button', { name: '사람에게 물어보기' })).toBeVisible();
  await s.getByRole('button', { name: '도움말 목록' }).click();
  await s.getByLabel('도움말 찾기').fill('우주선');
  await s.getByRole('button', { name: '사람에게 물어보기' }).click();
  await expect(s.getByRole('status').filter({ hasText: '적은 채로' })).toContainText('"우주선"이라고 적은 채로');
});

test('the contact form points at what is missing, then says what comes next', async ({ page }) => {
  const s = await open(page, 'contact-form');
  await s.getByRole('button', { name: '보내기' }).click();
  await expect(s.getByLabel('무엇에 관한 건가요?')).toBeFocused();
  await s.getByLabel('무엇에 관한 건가요?').selectOption('앱이 이상해요');
  await expect(s.getByText(/이름과 위치는 보내지 않아요/)).toBeVisible();
  await s.getByRole('button', { name: '보내기' }).click();
  await expect(s.getByLabel('무슨 일이 있었나요?')).toBeFocused();
  await s.getByLabel('무슨 일이 있었나요?').fill('화면이 멈춰요');
  await s.getByRole('button', { name: '보내기' }).click();
  await expect(s.getByRole('heading', { name: '문의 306번으로 받았어요' })).toBeFocused();
});

test('a low score offers a call back and skipping is as easy as answering', async ({ page }) => {
  const s = await open(page, 'satisfaction-survey');
  await expect(s.getByRole('button', { name: '건너뛰기' })).toBeEnabled();
  await s.getByText('아쉬워요', { exact: true }).click();
  await s.getByLabel('다른 상담원이 다시 연락하면 좋겠어요').check();
  await s.getByRole('button', { name: '남기기' }).click();
  await expect(s.getByText('내일까지 다른 상담원이 연락드려요.')).toBeVisible();
});

test('a break keeps my tickets until I hand them over', async ({ page }) => {
  const s = await open(page, 'agent-status');
  await s.getByRole('radio', { name: /쉬는 중/ }).check();
  await expect(s.getByText('맡은 문의 3개는 그대로 있어요')).toBeVisible();
  await s.getByRole('button', { name: '박바다 님에게 넘기기' }).click();
  await expect(s.getByText('꽉 찼어요')).toBeVisible();
});

test('a rest day keeps the run and a missing day is not zero', async ({ page }) => {
  const s = await open(page, 'activity-summary');
  await expect(s.getByText('기록 없음')).toBeVisible();
  await s.getByRole('button', { name: '목표 1,000걸음 낮추기' }).click();
  await expect(s.getByText('목표 7,000걸음까지 760걸음')).toBeVisible();
  await s.getByRole('button', { name: '오늘은 쉬기' }).click();
  await expect(s.getByText('이어 온 12일은 그대로예요.')).toBeVisible();
});

test('finishing a set starts the rest by the clock', async ({ page }) => {
  await page.clock.install();
  const s = await open(page, 'workout-log');
  await s.getByRole('button', { name: '무게 더하기' }).click();
  await s.getByRole('button', { name: '2세트 끝' }).click();
  await expect(s.getByText('21kg · 10번')).toBeVisible();
  await page.clock.runFor(20000);
  await expect(s.getByRole('timer')).toHaveText('40초 쉬기');
  await page.clock.runFor(41000);
  await expect(s.getByRole('timer')).toHaveCount(0);
  await s.getByRole('button', { name: '3세트 끝' }).click();
  await expect(s.getByText('다 했어요. 기록을 저장했어요.')).toBeVisible();
});

test('rounds follow the clock, pause in place and warn before a change', async ({ page }) => {
  await page.clock.install();
  const s = await open(page, 'interval-timer');
  await s.getByRole('button', { name: '시작하기' }).click();
  await page.clock.runFor(3000);
  await expect(s.getByRole('paragraph').filter({ hasText: '곧 움직이기' })).toBeVisible();
  await expect(s.getByRole('status')).toHaveText('곧 움직이기');
  await page.clock.runFor(12000);
  await expect(s.getByRole('timer')).toHaveText('20');
  await s.getByRole('button', { name: '멈추기' }).click();
  await page.clock.runFor(60000);
  await expect(s.getByRole('timer')).toHaveText('20');
  await s.getByRole('button', { name: '이어 하기' }).click();
  await page.clock.fastForward(200000);
  await expect(s.getByRole('heading', { name: '다 했어요' })).toBeVisible();
});

test('a value out of range asks to measure again, the gap stays empty', async ({ page }) => {
  const s = await open(page, 'vitals-chart');
  await s.getByRole('button', { name: '12월 21일' }).click();
  await expect(s.getByText(/쉬었다가 다시 재 보고/)).toBeVisible();
  await s.getByRole('button', { name: '12월 19일' }).click();
  await expect(s.getByText('재지 않았어요', { exact: true })).toBeVisible();
  await s.getByRole('button', { name: '표로 보기' }).click();
  await expect(s.getByRole('row')).toHaveCount(8);
});

test('a dose is written once and a missed one never says to double', async ({ page }) => {
  const s = await open(page, 'medication-schedule');
  await expect(s.getByText(/두 배로 먹지 마세요/)).toBeVisible();
  await s.getByRole('button', { name: '점심 노랑 알약 먹었어요' }).click();
  await expect(s.getByRole('button', { name: /노랑 알약 먹었어요/ })).toHaveCount(0);
  await s.getByRole('button', { name: '점심 노랑 알약 되돌리기' }).click();
  await expect(s.getByRole('button', { name: /노랑 알약 먹었어요/ })).toBeVisible();
  await s.getByLabel('알림에 약 이름 숨기기').uncheck();
  await expect(s.getByText(/노랑 알약 1알 먹을 때예요/)).toBeVisible();
});

test('meals keep numbers hidden and take a food without numbers', async ({ page }) => {
  const s = await open(page, 'meal-log');
  await expect(s.getByText(/kcal/)).toHaveCount(0);
  await s.getByLabel('점심에 먹은 것').fill('할머니 전');
  await s.getByRole('button', { name: '더하기', exact: true }).click();
  await s.getByRole('button', { name: '숫자 보기' }).click();
  await expect(s.getByText('숫자 없음')).toBeVisible();
  await expect(s.getByText('적은 것만 더하면 어림잡아 175kcal')).toBeVisible();
});

test('sleep can be corrected and says so', async ({ page }) => {
  const s = await open(page, 'sleep-report');
  await s.getByRole('button', { name: '잔 때 고치기' }).click();
  await s.getByLabel('잠든 때').fill('23:30');
  await s.getByRole('button', { name: '저장하기' }).click();
  await expect(s.locator('.op-value')).toHaveText('7시간 10분');
  await expect(s.getByText(/고친 값$/)).toBeVisible();
  await expect(s.getByText('기록이 없어요')).toBeVisible();
});

test('a mood alone is enough, is private first and offers help quietly', async ({ page }) => {
  const s = await open(page, 'mood-journal');
  await expect(s.getByText('나만 볼 수 있어요')).toBeVisible();
  await s.locator('.op-faces').getByText('힘들어요').click();
  await s.getByRole('button', { name: '적어 두기' }).click();
  await expect(s.getByText('기분만 적었어요')).toBeVisible();
  await s.getByRole('button', { name: '닫기' }).click();
  await expect(s.getByText('요즘 힘든 날이 이어지나요?')).toHaveCount(0);
  await s.getByRole('button', { name: '12월 21일 기록 지우기' }).click();
  await s.getByRole('button', { name: '지우기', exact: true }).click();
  await expect(s.getByText(/12월 21일$/)).toHaveCount(0);
});
