import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** WSDS 1.7.0 장소·예약·배송 8종과 결제·구독·계정 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};

test('place card says when it closes and opens the week', async ({ page }) => {
  const s = await open(page, 'place-card');
  const hours = s.getByRole('button', { name: '영업 중 · 오후 9시에 닫아요' });
  await expect(s.getByText('쉬는 날')).toBeHidden();
  await hours.click();
  await expect(hours).toHaveAttribute('aria-expanded', 'true');
  await expect(s.getByText('쉬는 날')).toBeVisible();
  await s.getByRole('button', { name: '한빛 도서관 저장' }).click();
  await expect(s.getByRole('button', { name: '한빛 도서관 저장' })).toHaveAttribute('aria-pressed', 'true');
});

test('choosing an address moves to the detail box and keeps what was written', async ({ page }) => {
  const s = await open(page, 'address-form');
  await s.getByRole('button', { name: /은하로 12길 7/ }).click();
  const detail = s.getByLabel(/상세 주소/);
  await expect(detail).toBeFocused();
  await detail.fill('101동 1203호');
  await s.getByRole('button', { name: '다시 찾기' }).click();
  await expect(s.getByLabel('주소 찾기')).toBeFocused();
  await s.getByRole('button', { name: /은하로 120/ }).click();
  await expect(s.getByLabel(/상세 주소/)).toHaveValue('101동 1203호');
});

test('an address that is not found can be written by hand, and an empty one is explained', async ({ page }) => {
  const s = await open(page, 'address-form');
  await s.getByLabel('주소 찾기').fill('없는길');
  await page.keyboard.press('Enter');
  await expect(s.getByText('찾은 주소가 없어요.')).toBeVisible();
  await s.getByRole('button', { name: '주소 직접 쓰기' }).click();
  await s.getByRole('button', { name: '저장', exact: true }).click();
  await expect(s.getByLabel('주소', { exact: true })).toBeFocused();
  await expect(s.getByText('도로 이름과 건물 번호를 써 주세요.')).toBeVisible();
});

test('route follows one step at a time', async ({ page }) => {
  const s = await open(page, 'route-steps');
  await s.getByRole('radio', { name: '버스 11분' }).check({ force: true });
  await s.getByRole('button', { name: '따라가기' }).click();
  await expect(s.locator('[aria-current=step]')).toContainText('은하역 정류장까지 걷기');
  for (let i = 0; i < 3; i++) await s.getByRole('button', { name: '다음 단계' }).click();
  await expect(s.locator('[aria-current=step]')).toContainText('한빛 도서관 도착');
  await s.getByRole('button', { name: '안내 끝내기' }).click();
  await expect(s.locator('[aria-current=step]')).toHaveCount(0);
});

test('arrivals keep timetable rows apart from live ones and pin a line', async ({ page }) => {
  const s = await open(page, 'transit-arrivals');
  const rows = s.getByRole('listitem');
  await expect(rows.first()).toContainText('은하대학교');
  await expect(rows.filter({ hasText: '바다역' })).toContainText('시간표로 어림한 시각');
  await s.getByRole('button', { name: '730번 위에 고정' }).click();
  await expect(rows.nth(1)).toContainText('별빛공원');
  await s.getByRole('button', { name: '새로고침' }).click();
  await expect(s.getByText('오후 2시 1분 기준')).toBeVisible();
});

test('booking drops a time that no longer fits the party', async ({ page }) => {
  const s = await open(page, 'booking-slots');
  await expect(s.getByRole('radio', { name: /오후 12시/ })).toBeDisabled();
  await s.getByRole('radio', { name: /오후 6시/ }).check({ force: true });
  await expect(s.getByRole('button', { name: '12월 24일 오후 6시, 2명 예약' })).toBeEnabled();
  await s.getByRole('button', { name: '인원 늘리기' }).click();
  await s.getByRole('button', { name: '인원 늘리기' }).click();
  await expect(s.getByRole('button', { name: '예약하기' })).toBeDisabled();
  await expect(s.getByText('시간을 고르면 예약할 수 있어요.')).toBeVisible();
  await expect(s.getByRole('status')).toContainText('자리가 모자라 뺐어요');
});

test('a used ticket hides the code and says why', async ({ page }) => {
  const s = await open(page, 'ticket-pass');
  await expect(s.getByRole('img', { name: '입장 QR 코드 예시' })).toBeVisible();
  await expect(s.getByText('HB-2041')).toBeVisible();
  await s.getByRole('button', { name: '다음 표' }).click();
  await s.getByRole('button', { name: '다음 표' }).click();
  await expect(s.getByRole('img', { name: '입장 QR 코드 예시' })).toHaveCount(0);
  await expect(s.getByText('다시 쓸 수 없어요.')).toBeVisible();
});

test('queue announces near and called, and cancelling asks once', async ({ page }) => {
  const s = await open(page, 'queue-ticket');
  const next = s.getByRole('button', { name: '예시: 한 팀 들어가기' });
  await next.click();
  await expect(s.getByText('앞에 3팀')).toBeVisible();
  await expect(s.getByRole('status')).toHaveCount(0);
  await next.click();
  await expect(s.getByRole('status')).toContainText('두 팀 남았어요');
  await s.getByRole('button', { name: '대기 취소' }).click();
  await s.getByRole('button', { name: '계속 기다리기' }).click();
  for (let i = 0; i < 3; i++) await next.click();
  await expect(s.getByText('지금 들어오세요')).toBeVisible();
});

test('delivery starts with the free way and shows the new total', async ({ page }) => {
  const s = await open(page, 'delivery-options');
  await expect(s.getByRole('radio', { name: /보통 배송/ })).toBeChecked();
  await expect(s.getByRole('radio', { name: /새벽 배송/ })).toBeDisabled();
  await s.getByRole('radio', { name: /빠른 배송/ }).check();
  await expect(s.locator('[data-total]')).toContainText('23,000원');
  await s.getByRole('radio', { name: /가게에서 받기/ }).check();
  await expect(s.getByLabel(/배송 메모/)).toHaveCount(0);
});

test('an expired card can be fixed, removing asks and can be undone', async ({ page }) => {
  const s = await open(page, 'payment-method');
  await expect(s.getByRole('radio', { name: /구름카드/ })).toBeDisabled();
  await s.getByRole('button', { name: '구름카드 기한 고치기' }).click();
  await expect(s.getByRole('radio', { name: /구름카드, 끝 번호 5 5 2 0/ })).toBeChecked();
  await s.getByRole('button', { name: '구름카드 지우기' }).click();
  await expect(s.getByRole('button', { name: '그대로 두기' })).toBeFocused();
  await s.getByRole('button', { name: '지우기', exact: true }).click();
  await expect(s.getByRole('radio', { name: /구름카드/ })).toHaveCount(0);
  await expect(s.getByRole('button', { name: '되돌리기' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(s.getByRole('radio', { name: /구름카드/ })).toHaveCount(1);
});

test('the pay button carries the amount, a wrong code is kept and explained', async ({ page }) => {
  const s = await open(page, 'order-summary');
  await expect(s.getByRole('button', { name: '23,000원 내기' })).toBeVisible();
  const code = s.getByLabel(/할인 코드/);
  await code.fill('autumn');
  await page.keyboard.press('Enter');
  await expect(s.getByRole('alert')).toContainText('AUTUMN 코드는 12월 20일에 끝났어요.');
  await expect(code).toHaveValue('autumn');
  await code.fill('winter');
  await s.getByRole('button', { name: '적용' }).click();
  await s.getByRole('button', { name: '21,000원 내기' }).click();
  await expect(s.getByRole('button', { name: '21,000원 냈어요' })).toBeVisible();
});

test('subscription says the next payment and cancelling can be undone', async ({ page }) => {
  const s = await open(page, 'subscription-card');
  await expect(s.getByText('2027년 1월 12일, 4,900원')).toBeVisible();
  await s.getByRole('button', { name: '공부 플러스 해지' }).click();
  await expect(s.getByText('1월 11일에 끝나요')).toBeVisible();
  await s.getByRole('button', { name: '해지 되돌리기' }).click();
  await expect(s.getByText('2027년 1월 12일, 4,900원')).toBeVisible();
});

test('cancel ends in one step with two buttons of one size', async ({ page }) => {
  const s = await open(page, 'cancel-flow');
  const [keep, off] = await Promise.all(['그대로 두기', '해지하기'].map((name) => s.getByRole('button', { name, exact: true }).boundingBox()));
  expect(keep!.width).toBeCloseTo(off!.width, 0);
  expect(keep!.height).toBeCloseTo(off!.height, 0);
  await s.getByRole('button', { name: '해지하기', exact: true }).click();
  await expect(s.getByRole('heading', { name: '해지했어요' })).toBeFocused();
  await expect(s.getByText(/1월 11일까지 그대로/)).toBeVisible();
});

test('billing keeps failures and refunds, total leaves them out', async ({ page }) => {
  const s = await open(page, 'billing-history');
  await expect(s.getByText(/낸 돈 9,800원/)).toBeVisible();
  await expect(s.getByText('10월 22일 환불 9,900원')).toBeVisible();
  await s.getByRole('button', { name: '12월 12일 공부 플러스 다시 결제' }).click();
  await expect(s.getByText(/낸 돈 14,700원/)).toBeVisible();
  await s.getByRole('combobox', { name: '해', exact: true }).selectOption('2025');
  await expect(s.getByRole('status')).toHaveText('2025년 결제 1개');
});

test('invite splits pasted mails, keeps the wrong one, names the extra cost', async ({ page }) => {
  const s = await open(page, 'member-invite');
  await expect(s.getByText('주소가 덜 됐어요')).toBeVisible();
  await s.getByLabel(/메일 주소/).fill('a@example.com b@example.com,');
  await expect(s.getByText('자리가 1개 모자라요. 보내면 달마다 6,000원이 늘어요.')).toBeVisible();
  await s.getByRole('button', { name: '3명 초대, 달마다 6,000원 더 내기' }).click();
  await expect(s.getByText('기다리는 초대 4개')).toBeVisible();
  await expect(s.getByRole('button', { name: 'jun@example 빼기' })).toBeVisible();
});

test('turning everything off keeps security and can be undone', async ({ page }) => {
  const s = await open(page, 'notification-settings');
  await expect(s.getByRole('checkbox', { name: '광고와 행사, 앱으로 받기' })).not.toBeChecked();
  await s.getByRole('button', { name: '모두 끄기' }).click();
  await expect(s.getByRole('checkbox', { name: '댓글과 답글, 메일로 받기' })).not.toBeChecked();
  await expect(s.getByRole('checkbox', { name: '보안, 문자로 받기' })).toBeChecked();
  await expect(s.getByRole('checkbox', { name: '보안, 문자로 받기' })).toBeDisabled();
  await s.getByRole('button', { name: '되돌리기' }).click();
  await expect(s.getByRole('checkbox', { name: '댓글과 답글, 메일로 받기' })).toBeChecked();
});

test('signing a device out moves focus on, all others asks first', async ({ page }) => {
  const s = await open(page, 'device-sessions');
  await s.getByRole('button', { name: '창가 노트북 로그아웃' }).click();
  await expect(s.getByRole('button', { name: '거실 태블릿 로그아웃' })).toBeFocused();
  await s.getByRole('button', { name: '다른 기기 모두 로그아웃' }).click();
  await s.getByRole('button', { name: '2대 로그아웃' }).click();
  await expect(s.getByRole('heading', { name: '로그인한 기기 1대' })).toBeFocused();
});

for (const platform of ['web', 'mobile', 'windows', 'macos']) {
  test(`${platform}: nothing is cut off sideways`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 800 });
    for (const id of ['place-card', 'address-form', 'route-steps', 'transit-arrivals', 'booking-slots', 'ticket-pass', 'queue-ticket', 'delivery-options', 'payment-method', 'order-summary', 'subscription-card', 'cancel-flow', 'billing-history', 'member-invite', 'notification-settings', 'device-sessions']) {
      const s = await open(page, id, platform);
      const wide = await s.locator('.wc').first().evaluate((e) => e.scrollWidth - e.clientWidth);
      expect(wide, id).toBeLessThanOrEqual(1);
    }
  });
}
