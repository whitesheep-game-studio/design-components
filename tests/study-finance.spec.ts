import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** WSDS 1.10.0 회계·금융 8종과 시험·자격증 학습 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};

test('hiding balances hides every amount, also the last known one', async ({ page }) => {
  const s = await open(page, 'account-card');
  await expect(s.getByText('6,484,500원')).toBeVisible();
  await s.getByRole('button', { name: '잔액 가리기' }).click();
  await expect(s.getByText('잔액 가림')).toHaveCount(3);
  await expect(s.getByText(/\d원/)).toHaveCount(0);
});

test('filtering transactions changes the sums and leaves pending ones out', async ({ page }) => {
  const s = await open(page, 'transaction-list');
  await expect(s.getByText('−21,200원')).toBeVisible();
  await s.getByRole('searchbox').fill('편의점');
  await expect(s.getByRole('status')).toContainText('찾은 1건만 더했어요');
  await expect(s.locator('.st-inout').getByText('−3,200원')).toBeVisible();
  await s.getByRole('searchbox').fill('없는 곳');
  await s.getByRole('button', { name: '모두 보기' }).click();
  await expect(s.getByText('은하 주유소')).toBeVisible();
});

test('money is sent only after the name is checked and the amount fits', async ({ page }) => {
  const s = await open(page, 'money-transfer');
  await s.getByLabel(/받는 계좌/).fill('123');
  await s.getByRole('button', { name: '보낼 내용 확인' }).click();
  await expect(s.getByText('받는 분 이름을 먼저 확인해 주세요.')).toBeVisible();
  await expect(s.getByLabel(/받는 계좌/)).toBeFocused();
  await s.getByLabel(/받는 계좌/).fill('1102045778');
  await s.getByRole('button', { name: '이름 확인' }).click();
  await s.getByLabel('금액').fill('2000000');
  await s.getByRole('button', { name: '보낼 내용 확인' }).click();
  await expect(s.getByText('쓸 수 있는 돈은 1,254,500원이에요.')).toBeVisible();
  await s.getByLabel('금액').fill('50000');
  await s.getByRole('button', { name: '보낼 내용 확인' }).click();
  await expect(s.getByRole('heading', { name: '김하늘 님에게 50,000원 보낼까요?' })).toBeFocused();
  await s.getByRole('button', { name: '50,000원 보내기' }).click();
  await expect(s.getByRole('heading', { name: '김하늘 님에게 50,000원 보냈어요' })).toBeFocused();
  await expect(s.getByText('1,234,500원')).toBeVisible();
});

test('a sent tax invoice is amended, never edited', async ({ page }) => {
  const s = await open(page, 'tax-invoice');
  await s.getByRole('button', { name: '수정 세금계산서 만들기' }).click();
  await s.getByLabel('잘못 썼어요').check();
  await expect(s.getByRole('status')).toContainText('바른 계산서 1장');
  await s.getByRole('button', { name: '수정 세금계산서 내기' }).click();
  await expect(s.getByRole('status')).toContainText('20261222-1000-4821에 이어');
});

test('reconciling ends only when nothing is left', async ({ page }) => {
  const s = await open(page, 'bank-reconciliation');
  await s.getByRole('button', { name: '12월 끝내기' }).press('Enter');
  await expect(s.getByText('아직 5줄이 남아서')).toBeVisible();
  await s.getByRole('button', { name: '맞추기' }).click();
  await s.getByRole('button', { name: /새벽 택배/ }).click();
  await s.getByRole('button', { name: /배송비/ }).click();
  await expect(s.getByText('차이 9,000원.')).toBeVisible();
  await s.getByRole('button', { name: '장부를 −12,000원으로 고치기' }).click();
  await s.getByRole('button', { name: '맞추기', exact: true }).click();
  await s.getByRole('button', { name: /통장 수수료/ }).click();
  await s.getByRole('button', { name: '장부에 새로 쓰기' }).click();
  await s.getByRole('button', { name: '맞추기', exact: true }).click();
  await expect(s.getByText('맞춘 것 3쌍 · 차이 0원')).toBeVisible();
  await s.getByRole('button', { name: '12월 끝내기' }).click();
  await expect(s.getByText('12월을 끝냈어요.')).toBeVisible();
});

test('trial balance says where the gap is and folds groups', async ({ page }) => {
  const s = await open(page, 'trial-balance');
  await expect(s.getByText('차변이 9,000원 모자라요')).toBeVisible();
  await s.getByRole('button', { name: '전표 고치기' }).click();
  await expect(s.getByText('차변과 대변이 맞아요')).toBeVisible();
  await expect(s.getByRole('row', { name: /^합계/ })).toHaveText('합계8,575,0008,575,000');
  await s.getByRole('button', { name: '자산' }).click();
  await expect(s.getByText('보통 예금')).toHaveCount(0);
  await s.getByRole('button', { name: '천 원으로 보기' }).click();
  await expect(s.getByRole('row', { name: /^합계/ })).toHaveText('합계8,5758,575');
});

test('budget counts money waiting for approval', async ({ page }) => {
  const s = await open(page, 'budget-tracker');
  await expect(s.getByText('300,000원 넘어요')).toBeVisible();
  await expect(s.getByRole('meter', { name: '마케팅 예산' })).toHaveAttribute('aria-valuetext', /1,100,000원 결재 중/);
  await s.getByLabel('결재 중인 돈도 빼기').uncheck();
  await expect(s.getByText('800,000원 남아요')).toBeVisible();
});

test('no reminder for money in dispute; a reminder shows its text first', async ({ page }) => {
  const s = await open(page, 'aging-report');
  await expect(s.getByRole('button', { name: '바다 상사에 알림 쓰기' })).toHaveCount(0);
  await s.getByRole('button', { name: /61일 넘음/ }).click();
  await expect(s.getByRole('listitem')).toHaveCount(1);
  await s.getByRole('button', { name: '구름 카페에 알림 쓰기' }).click();
  await expect(s.getByText('기한이 72일 지났어요')).toBeVisible();
  await s.getByRole('button', { name: '보내기' }).click();
  await expect(s.getByText('오늘 알림을 보냈어요')).toBeVisible();
});

test('mock exam keeps answers, hides the clock and warns about empty ones', async ({ page }) => {
  const s = await open(page, 'mock-exam');
  await s.getByText('두 배로').click();
  await s.getByRole('button', { name: '시작하기' }).click();
  await expect(s.getByRole('timer')).toContainText(/1[56]:/);
  await s.getByRole('button', { name: '시간 가리기' }).click();
  await expect(s.getByRole('timer')).toHaveAccessibleName('남은 시간 가림');
  await s.getByLabel('300만 원').check();
  await s.getByRole('button', { name: '다시 볼 문제' }).click();
  for (const n of [2, 3, 4]) {
    await s.getByRole('button', { name: '다음 문제' }).click();
    await expect(s.getByRole('heading', { name: `${n}번` })).toBeFocused();
  }
  await s.getByRole('button', { name: '끝내기' }).click();
  await expect(s.getByText('안 푼 문제가 3개 있어요: 2번, 3번, 4번')).toBeVisible();
  await expect(s.getByText('표시해 둔 문제: 1번')).toBeVisible();
  await s.getByRole('button', { name: '안 푼 문제로 가기' }).click();
  await s.getByRole('button', { name: '앞 문제' }).click();
  await expect(s.getByLabel('300만 원')).toBeChecked();
});

test('time running out hands in what was answered', async ({ page }) => {
  await page.clock.install();
  const s = await open(page, 'mock-exam');
  await s.getByRole('button', { name: '시작하기' }).click();
  await s.getByLabel('300만 원').check();
  for (let i = 0; i < 8; i++) await page.clock.runFor(60_000);
  await expect(s.getByRole('heading', { name: '답을 냈어요' })).toBeVisible();
  await expect(s.getByText('4문제 가운데 1문제에 답했어요.')).toBeVisible();
});

test('answer sheet names every state and filters', async ({ page }) => {
  const s = await open(page, 'answer-sheet');
  await expect(s.getByRole('button', { name: '3번, 1번 고름, 표시함' })).toBeVisible();
  await s.getByRole('button', { name: '비움 3' }).click();
  await expect(s.locator('.st-cells button')).toHaveCount(3);
  await s.getByRole('button', { name: '채점한 뒤 보기' }).click();
  await expect(s.getByRole('button', { name: '4번, 비움, 틀림, 답은 3번' })).toBeVisible();
});

test('score report leads with the reason and compares', async ({ page }) => {
  const s = await open(page, 'score-report');
  await expect(s.getByText('평균은 넘었지만 원가 회계가 40점보다 낮아요.')).toBeVisible();
  await s.getByRole('button', { name: '2회와 견주기' }).click();
  await expect(s.getByText('2회보다 6점 내렸어요')).toBeVisible();
});

test('retrying a mistake hides both answers, and knowing it can be undone', async ({ page }) => {
  const s = await open(page, 'mistake-note');
  const card = s.getByRole('article', { name: /먼저 받은 돈/ });
  await card.getByRole('button', { name: /다시 풀기/ }).click();
  await expect(card.getByText('맞는 답')).toHaveCount(0);
  await card.getByRole('button', { name: '부채' }).click();
  await expect(s.getByText('12월 26일에 한 번 더')).toBeVisible();
  await card.getByRole('button', { name: '카드로 돌아가기' }).click();
  await card.getByRole('button', { name: /이제 알아요/ }).click();
  await expect(s.getByRole('article')).toHaveCount(1);
  await s.getByRole('button', { name: '되돌리기' }).click();
  await expect(s.getByRole('article')).toHaveCount(2);
});

test('review buttons say the next day and overdue cards are spread', async ({ page }) => {
  const s = await open(page, 'review-schedule');
  await s.getByRole('button', { name: '나흘로 나누기' }).click();
  await expect(s.getByRole('heading', { name: '오늘 볼 것 12개' })).toBeVisible();
  for (const word of ['감가상각', '손익분기점', '선수금']) {
    await expect(s.getByRole('heading', { name: word })).toBeVisible();
    await s.getByRole('button', { name: '뜻 보기' }).click();
    await s.getByRole('button', { name: '어려웠어요, 내일 다시' }).click();
  }
  await expect(s.getByRole('heading', { name: '오늘 몫을 다 했어요' })).toBeVisible();
});

test('study plan recounts when the date or rest days change', async ({ page }) => {
  const s = await open(page, 'study-plan');
  // 다시 나누기 전에는 앞의 몫 그대로다.
  await expect(s.locator('.st-total strong')).toHaveText('하루 17쪽');
  await s.getByRole('button', { name: '토요일 쉬기' }).click();
  await expect(s.getByText('공부하는 날 23일')).toBeVisible();
  await s.getByLabel('시험 날짜').selectOption('2027-02-20');
  await expect(s.getByRole('heading', { name: '시험까지 59일' })).toBeVisible();
  await s.getByRole('button', { name: '다시 나누기' }).click();
  await expect(s.getByText('다시 짰어요.')).toBeVisible();
  await expect(s.locator('.st-total strong')).not.toHaveText('하루 17쪽');
});

test('exam schedule moves on after applying and never makes up a date', async ({ page }) => {
  const s = await open(page, 'exam-schedule');
  await expect(s.getByRole('heading', { name: '접수가 3일 뒤에 끝나요' })).toBeVisible();
  await s.getByRole('button', { name: '이미 접수했어요' }).click();
  await expect(s.getByRole('listitem').filter({ hasText: '시험' }).first()).toHaveAttribute('aria-current', 'step');
  await expect(s.getByText('날짜가 아직 안 나왔어요.')).toBeVisible();
});

test('worked solution opens one step at a time and moves there', async ({ page }) => {
  const s = await open(page, 'worked-solution');
  await expect(s.getByText('답은 10만 원이에요')).toHaveCount(0);
  await s.getByRole('button', { name: '3단계 가운데 1단계 보기' }).click();
  await expect(s.getByRole('listitem')).toHaveCount(1);
  await expect(s.getByRole('listitem').first()).toBeFocused();
  await s.getByRole('button', { name: '모두 보기' }).click();
  await expect(s.getByText('답은 10만 원이에요')).toBeVisible();
});

test('nothing overflows on a small phone', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  for (const id of ['account-card', 'transaction-list', 'money-transfer', 'tax-invoice', 'bank-reconciliation', 'trial-balance', 'budget-tracker', 'aging-report', 'mock-exam', 'answer-sheet', 'score-report', 'mistake-note', 'review-schedule', 'study-plan', 'exam-schedule', 'worked-solution']) {
    const s = await open(page, id, 'mobile');
    expect(await s.locator('.wc.ai').first().evaluate((e) => e.scrollWidth - e.clientWidth), id).toBeLessThanOrEqual(1);
  }
});
