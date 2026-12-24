import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** WSDS 1.12.0 여행·음식·부동산·커뮤니티 운영 32종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};

test('a stay search fixes a wrong check-out day and asks each child age', async ({ page }) => {
  const s = await open(page, 'stay-search');
  await s.getByLabel('들어가는 날').fill('2027-01-20');
  await expect(s.getByLabel('나오는 날')).toHaveValue('2027-01-21');
  await expect(s.getByText('1박', { exact: true })).toBeVisible();
  await s.getByRole('button', { name: /아이.*(더|늘)/ }).click();
  await s.getByRole('button', { name: /찾기$/ }).click();
  await expect(s.getByLabel('아이 1 나이')).toBeFocused();
  await s.getByLabel('아이 1 나이').selectOption('0');
  await s.getByRole('button', { name: '별빛시, 1박, 어른 2명, 아이 1명 찾기' }).click();
  await expect(s.getByText(/24곳을 찾았어요/)).toBeVisible();
});

test('stay cards show the whole price and say when a place is full', async ({ page }) => {
  const s = await open(page, 'stay-card');
  await expect(s.getByText('2박을 모두 더한 값 · 하룻밤 92,000원')).toBeVisible();
  await expect(s.getByText('1월 22일부터 빈방이 있어요')).toBeVisible();
  const save = s.getByRole('button', { name: '은하 바다 호텔 저장' });
  await save.click();
  await expect(save).toHaveAttribute('aria-pressed', 'true');
});

test('a room price that changes has to be confirmed again', async ({ page }) => {
  const s = await open(page, 'room-options');
  await expect(s.getByRole('radio', { checked: true })).toHaveCount(0);
  await expect(s.getByRole('radio', { name: /작아요/ })).toBeDisabled();
  await s.getByRole('radio', { name: /아침 식사 2명/ }).check();
  await s.getByRole('button', { name: '236,000원에 이 방 고르기' }).click();
  await expect(s.getByText('값이 236,000원에서 244,000원으로 바뀌었어요')).toBeVisible();
  await s.getByRole('button', { name: '244,000원에 이 방 고르기' }).click();
  await expect(s.getByRole('heading', { name: '바다 쪽 방을 골랐어요' })).toBeFocused();
});

test('the fare calendar moves with arrow keys and never prices a day without flights', async ({ page }) => {
  const s = await open(page, 'fare-calendar');
  await s.getByRole('button', { name: /1월 14일/ }).focus();
  await page.keyboard.press('ArrowUp');
  await expect(s.getByRole('button', { name: /1월 7일/ })).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await page.keyboard.press('Enter');
  await expect(s.getByText('날짜를 고르면 정확한 값을 보여요.')).toBeVisible();
  await s.getByRole('button', { name: /1월 12일.*가장 싼 날/ }).click();
  await expect(s.getByRole('status').getByText('82,000원')).toBeVisible();
});

test('flights can be sorted and sold-out ones stay last', async ({ page }) => {
  const s = await open(page, 'flight-results');
  const rows = s.locator('ol > li');
  await expect(rows.first()).toContainText('74,000원');
  await s.getByRole('button', { name: '짧은 것부터' }).click();
  await expect(rows.first()).toContainText('바로 가요');
  await expect(rows.last()).toContainText('자리가 없어요');
  await rows.first().getByRole('button').click();
  await expect(rows.first().getByRole('button')).toHaveAttribute('aria-pressed', 'true');
});

test('a trip that does not fit says by how much and can be fixed and undone', async ({ page }) => {
  const s = await open(page, 'trip-itinerary');
  await s.getByRole('button', { name: '짐 맡기기와 점심을 앞당기기' }).click();
  await expect(s.getByText('다음 일까지 15분이 모자라요')).toHaveCount(0);
  await s.getByRole('button', { name: '되돌리기' }).click();
  await expect(s.getByText('다음 일까지 15분이 모자라요')).toBeVisible();
  await s.getByRole('button', { name: '1월 17일 일' }).click();
  await expect(s.getByRole('button', { name: '할 일 더하기' })).toBeVisible();
});

test('cancelling a booking shows the refund first', async ({ page }) => {
  const s = await open(page, 'booking-detail');
  await s.getByLabel(/하루 전이라고/).check();
  await s.getByRole('button', { name: '예약 취소', exact: true }).click();
  await expect(s.getByRole('button', { name: '그대로 두기' })).toBeFocused();
  await expect(s.getByText('지금 취소하면 92,000원을 돌려받아요')).toBeVisible();
  await s.getByRole('button', { name: '예약 취소하기' }).click();
  await expect(s.getByRole('heading', { name: '예약을 취소했어요' })).toBeFocused();
});

test('packing counts must-have things apart and adds tips only when asked', async ({ page }) => {
  const s = await open(page, 'packing-list');
  await expect(s.getByLabel('우산')).toHaveCount(0);
  await s.getByLabel(/신분증/).check();
  await s.getByLabel(/먹는 약/).check();
  await expect(s.getByText('꼭 필요한 것은 다 챙김')).toBeVisible();
  await s.getByRole('button', { name: '우산 더하기' }).click();
  await expect(s.getByLabel('우산')).not.toBeChecked();
});

test('closed shops say when they open', async ({ page }) => {
  const s = await open(page, 'restaurant-card');
  await expect(s.getByText('내일 오전 8시에 열어요')).toBeVisible();
  await expect(s.getByText('오후 7시 20분에 다시 받아요')).toBeVisible();
});

test('sold-out dishes stay on the menu without a button', async ({ page }) => {
  const s = await open(page, 'food-menu');
  const gone = s.locator('li', { hasText: '새우튀김' });
  await expect(gone).toContainText('내일 오전 11시부터 있어요');
  await expect(gone.getByRole('button')).toHaveCount(0);
  await s.getByRole('button', { name: '김밥 4,000원 담기' }).click();
  await expect(s.getByRole('button', { name: '1개 · 4,000원 담은 것 보기' })).toBeVisible();
});

test('menu options need the required pick, cap extras and add up', async ({ page }) => {
  const s = await open(page, 'menu-options');
  await s.getByRole('button', { name: '6,000원 담기' }).click();
  await expect(s.getByText('맵기를 하나 골라 주세요.')).toBeVisible();
  await expect(s.getByRole('radio', { name: '안 매운맛' })).toBeFocused();
  await s.getByRole('radio', { name: '보통맛' }).check();
  await s.getByRole('checkbox', { name: /삶은 달걀/ }).check();
  await s.getByRole('checkbox', { name: /치즈/ }).check();
  await expect(s.getByRole('checkbox', { name: /라면 사리/ })).toBeDisabled();
  await s.getByRole('button', { name: '8,500원 담기' }).click();
  await expect(s.getByText('떡볶이 1개를 담았어요.')).toBeVisible();
});

test('the basket says what is missing and asks before changing shops', async ({ page }) => {
  const s = await open(page, 'order-basket');
  await expect(s.getByRole('button', { name: '500원 더 담으면 주문할 수 있어요' })).toHaveAttribute('aria-disabled', 'true');
  await s.getByRole('button', { name: /김밥.*(더|늘)/ }).click();
  await expect(s.getByRole('button', { name: '18,500원 주문하기' })).toBeVisible();
  await s.getByRole('button', { name: /다른 가게 소금빵/ }).click();
  await expect(s.getByRole('button', { name: '그대로 두기' })).toBeFocused();
  await s.getByRole('button', { name: '비우고 담기' }).click();
  await expect(s.getByText('소금빵 4개')).toBeVisible();
});

test('a group order names who is missing before ordering without them', async ({ page }) => {
  const s = await open(page, 'group-order');
  await s.getByRole('button', { name: '17,000원 주문하기' }).click();
  await expect(s.getByText('이서윤 님을 빼고 주문할까요?')).toBeVisible();
  await s.getByRole('button', { name: '기다리기' }).click();
  await s.getByRole('button', { name: /고른 뒤 보기/ }).click();
  await s.getByRole('button', { name: '20,500원 주문하기' }).click();
  await expect(s.getByRole('heading', { name: '주문했어요' })).toBeFocused();
});

test('the allergy filter never calls a dish safe and keeps unknown apart', async ({ page }) => {
  const s = await open(page, 'allergy-filter');
  await expect(s.getByText(/안전/)).toHaveCount(0);
  await expect(s.locator('li', { hasText: '오늘의 국' })).toContainText('정보가 없어요. 가게에 물어보세요');
  await s.getByText('달걀', { exact: true }).click();
  await expect(s.getByText('새우, 달걀이 들어 있어요')).toBeVisible();
  await expect(s.locator('ul > li').last()).toContainText('새우볶음밥');
});

test('the kitchen takes, finishes and turns down orders with undo', async ({ page }) => {
  const s = await open(page, 'kitchen-queue');
  await s.getByRole('button', { name: '31번 못 받아요' }).click();
  await s.getByRole('button', { name: '재료가 떨어졌어요' }).click();
  await expect(s.getByText('31번', { exact: true })).toHaveCount(0);
  await s.getByRole('button', { name: '되돌리기' }).click();
  await s.getByLabel('걸리는 시간').selectOption('30');
  await s.getByRole('button', { name: '31번 30분으로 받기' }).click();
  await expect(s.getByRole('heading', { name: '만드는 중 2' })).toBeVisible();
});

test('a food problem shows the refund and asks a photo only when it helps', async ({ page }) => {
  const s = await open(page, 'order-problem');
  await s.getByRole('button', { name: '문제 알리기' }).click();
  await expect(s.getByText('문제가 있는 음식을 골라 주세요.')).toBeVisible();
  await s.getByRole('checkbox', { name: /김밥/ }).check();
  await s.getByRole('radio', { name: '빠졌어요' }).check();
  await expect(s.getByRole('button', { name: /사진/ })).toHaveCount(0);
  await s.getByRole('radio', { name: /먹기 어려워요/ }).check();
  await expect(s.getByRole('button', { name: /사진/ })).toBeVisible();
  await s.getByRole('button', { name: /4,000원 돌려받기|보내기|알리기/ }).click();
  await expect(s.getByRole('heading', { name: '접수 번호 48번으로 받았어요' })).toBeFocused();
  await expect(s.getByText(/4,000원을 3~5일 뒤/)).toBeVisible();
});

test('homes show the monthly total with fees and closed ones cannot be compared', async ({ page }) => {
  const s = await open(page, 'listing-card');
  await expect(s.getByText('다달이 63만원')).toBeVisible();
  await expect(s.getByRole('button', { name: /견주기$/ })).toHaveCount(3);
  await s.getByRole('button', { name: '별빛동 구름집 2층 견주기' }).click();
  await expect(s.getByText('견줄 집 1곳을 골랐어요.')).toBeVisible();
});

test('the floor plan tells whether furniture fits in words', async ({ page }) => {
  const s = await open(page, 'floor-plan');
  await s.getByRole('radio', { name: /욕실/ }).check();
  await s.getByRole('button', { name: '큰 침대' }).click();
  await expect(s.getByText(/큰 침대가 들어가지 않아요\. 0\.2m가 모자라요/)).toBeVisible();
  await s.getByRole('radio', { name: /거실/ }).check();
  await expect(s.getByText(/큰 침대가 들어가요/)).toBeVisible();
});

test('the loan sum matches the formula and explains empty fields', async ({ page }) => {
  const s = await open(page, 'loan-calculator');
  await expect(s.getByText('859,300원')).toBeVisible();
  await expect(s.getByText(/1%포인트 오르면 966,300원/)).toBeVisible();
  await s.getByLabel('가진 돈').fill('30000');
  await expect(s.getByText(/빌릴 돈이 없어요/)).toBeVisible();
  await s.getByLabel('가진 돈').fill('');
  await expect(s.getByText('빈칸을 채우면 바로 셈해요.')).toBeVisible();
});

test('moving costs say on which day money runs short', async ({ page }) => {
  const s = await open(page, 'moving-cost');
  await expect(s.getByText(/1월 15일에 21만원이 모자라요/)).toBeVisible();
  await s.getByRole('checkbox', { name: /이삿짐 차/ }).uncheck();
  // 1월 20일에 돌려받는 보증금은 1월 말에 낼 돈에 더해서 센다.
  await expect(s.getByText('날마다 필요한 돈이 모자라지 않아요.')).toBeVisible();
  await s.getByLabel('지금 가진 돈').fill('500');
  await expect(s.getByText(/모자라요/)).toBeVisible();
  await s.getByLabel('지금 가진 돈').fill('2000');
  await expect(s.getByText('날마다 필요한 돈이 모자라지 않아요.')).toBeVisible();
});

test('a viewing stays a request until the office answers', async ({ page }) => {
  const s = await open(page, 'viewing-booking');
  await expect(s.getByRole('radio', { name: /오후 2시/ })).toBeDisabled();
  await s.getByText('오후 4시', { exact: true }).click();
  await s.getByRole('button', { name: '12월 26일 토요일 오후 4시로 부탁하기' }).click();
  await expect(s.getByRole('heading', { name: '답을 기다려요' })).toBeFocused();
  await expect(s.getByText(/은하로 12길 7/)).toHaveCount(0);
  await s.getByRole('button', { name: /답이 온 뒤/ }).click();
  await expect(s.getByText(/은하로 12길 7/)).toBeVisible();
});

test('area info adds a place once and says when the trip starts', async ({ page }) => {
  const s = await open(page, 'area-info');
  await s.getByLabel('더할 곳').fill('일터');
  await s.getByRole('button', { name: '더하기' }).click();
  await expect(s.getByText('일터는 이미 있어요.')).toBeVisible();
  await s.getByLabel('더할 곳').fill('학교');
  await s.getByRole('button', { name: '더하기' }).click();
  await expect(s.getByText('버스 · 평일 오전 8시에 떠날 때')).toBeVisible();
});

test('a lease step stays locked until the one before it is done', async ({ page }) => {
  const s = await open(page, 'lease-steps');
  await expect(s.getByRole('checkbox', { name: /나머지 돈 보내기/ })).toBeDisabled();
  await s.getByRole('checkbox', { name: /등기 서류 떼어 보기/ }).check();
  await expect(s.getByRole('checkbox', { name: /나머지 돈 보내기/ })).toBeDisabled();
  await s.getByRole('checkbox', { name: /집주인 이름의 계좌인지 보기/ }).check();
  await expect(s.getByRole('checkbox', { name: /나머지 돈 보내기/ })).toBeEnabled();
  await s.getByRole('button', { name: '해당 없어요' }).click();
  await expect(s.getByText(/3개 남았어요/)).toBeVisible();
});

test('things not looked at are never counted as fine', async ({ page }) => {
  const s = await open(page, 'home-checklist');
  await expect(s.getByText('괜찮음 1개 · 문제 0개, 못 본 것 4개')).toBeVisible();
  await s.getByRole('group', { name: '물이 잘 빠지는지' }).getByText('문제 있음').click();
  await expect(s.getByText('괜찮음 1개 · 문제 1개, 못 본 것 3개')).toBeVisible();
  await expect(s.getByLabel('어떤 문제인가요?')).toBeVisible();
});

test('reporting offers help for self-harm and a next step after sending', async ({ page }) => {
  const s = await open(page, 'report-form');
  await expect(s.getByText('누가 신고했는지는 상대에게 알리지 않아요')).toBeVisible();
  await s.getByRole('radio', { name: /스스로를 해치려는/ }).check();
  await expect(s.getByRole('button', { name: '도움받을 곳 보기' })).toBeVisible();
  await s.getByRole('radio', { name: '다른 문제예요' }).check();
  await expect(s.getByRole('button', { name: '신고하기' })).toBeDisabled();
  await s.getByLabel(/한 줄만/).fill('다른 문제');
  await s.getByRole('button', { name: '신고하기' }).click();
  await expect(s.getByRole('heading', { name: '알려 줘서 고마워요' })).toBeFocused();
  await s.getByRole('button', { name: '노을 차단하기' }).click();
  await expect(s.getByRole('button', { name: '노을 차단 풀기' })).toBeVisible();
});

test('hard posts in the report queue stay covered until asked', async ({ page }) => {
  const s = await open(page, 'report-queue');
  await expect(s.getByText(/다 그만두고 싶다/)).toHaveCount(0);
  await s.getByRole('button', { name: '스스로를 해침 신고 내용 보기' }).click();
  await expect(s.getByText(/다 그만두고 싶다/)).toBeVisible();
  await s.getByRole('button', { name: '괴롭힘 신고 맡기' }).click();
  await expect(s.getByText(/내가 맡음 1개/)).toBeVisible();
});

test('no action without a rule, and the letter is shown first', async ({ page }) => {
  const s = await open(page, 'case-review');
  await expect(s.getByRole('radio', { name: /글 가리기/ })).toBeDisabled();
  await s.getByRole('radio', { name: '서로 깎아내리지 않기' }).check();
  await expect(s.getByRole('radio', { name: /그대로 두기/ })).toBeDisabled();
  await s.getByRole('radio', { name: /3일 쓰기 멈춤/ }).check();
  await expect(s.getByRole('heading', { name: '노을이 받을 글' })).toBeVisible();
  await s.getByRole('button', { name: '이대로 정하기' }).click();
  await expect(s.getByText('글 가리고 3일 쓰기 멈춤으로 정했어요.')).toBeVisible();
  await s.getByRole('button', { name: '되돌리기' }).click();
  await expect(s.getByRole('button', { name: '이대로 정하기' })).toBeEnabled();
});

test('a sanction notice leads with what is blocked and until when', async ({ page }) => {
  const s = await open(page, 'sanction-notice');
  await expect(s.getByRole('heading').first()).toHaveText('12월 26일 오후 3시까지 글을 쓸 수 없어요');
  await expect(s.getByRole('button', { name: '다시 봐 달라고 하기' })).toBeVisible();
  await s.getByRole('button', { name: /되돌린 뒤/ }).click();
  await expect(s.getByText('조치를 되돌렸어요')).toBeVisible();
});

test('an appeal needs one reason and shows its stages', async ({ page }) => {
  const s = await open(page, 'appeal-form');
  await s.getByRole('button', { name: '보내기' }).click();
  await expect(s.getByText('까닭을 하나 골라 주세요.')).toBeVisible();
  await s.getByRole('radio', { name: /내가 쓴 글이 아니에요/ }).check();
  await expect(s.getByText(/비밀번호를 먼저 바꾸고/)).toBeVisible();
  await s.getByRole('button', { name: '보내기' }).click();
  await expect(s.locator('[aria-current=step]')).toContainText('다른 운영자가 보는 중');
});

test('community rules can be searched by their examples', async ({ page }) => {
  const s = await open(page, 'community-rules');
  await s.getByLabel('규칙 찾기').fill('전화번호');
  await expect(s.locator('ol > li')).toHaveCount(1);
  await s.getByLabel('규칙 찾기').fill('없는말');
  await expect(s.getByText(/맞는 규칙이 없어요/)).toBeVisible();
});

test('unblocking can be undone right away', async ({ page }) => {
  const s = await open(page, 'blocked-users');
  await s.getByRole('button', { name: '노을 차단 풀기' }).click();
  await expect(s.getByRole('button', { name: '되돌리기' })).toBeFocused();
  await s.getByRole('button', { name: '되돌리기' }).click();
  await expect(s.getByText('노을', { exact: true })).toBeVisible();
  await s.getByRole('button', { name: '낱말 1' }).click();
  await s.getByLabel('가릴 낱말').fill('결말');
  await s.getByRole('button', { name: '더하기' }).click();
  await expect(s.getByText('결말은 이미 있어요.')).toBeVisible();
});

test('covered content is absent until opened and locked content has no button', async ({ page }) => {
  const s = await open(page, 'content-cover');
  await expect(s.getByText(/편지를 쓴 사람/)).toHaveCount(0);
  await expect(s.getByRole('article', { name: '18살부터 볼 수 있어요' }).getByRole('button')).toHaveCount(0);
  await s.getByLabel(/결말은 가리지 않기/).check();
  await expect(s.getByText(/편지를 쓴 사람/)).toBeVisible();
});

test('the thirty-two fit a small phone', async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 360, height: 780 });
  for (const id of ['stay-search', 'stay-card', 'room-options', 'fare-calendar', 'flight-results', 'trip-itinerary', 'booking-detail', 'packing-list', 'restaurant-card', 'food-menu', 'menu-options', 'order-basket', 'group-order', 'allergy-filter', 'kitchen-queue', 'order-problem', 'listing-card', 'floor-plan', 'loan-calculator', 'moving-cost', 'viewing-booking', 'area-info', 'lease-steps', 'home-checklist', 'report-form', 'report-queue', 'case-review', 'sanction-notice', 'appeal-form', 'community-rules', 'blocked-users', 'content-cover']) {
    const s = await open(page, id, 'mobile');
    const wide = await s.evaluate((el) => [...el.querySelectorAll('*')].filter((n) => !n.closest('.op-scroll') && n.scrollWidth > n.clientWidth + 1 && getComputedStyle(n).overflowX !== 'visible' && n.clientWidth > 1).map((n) => n.className));
    expect(wide, id).toEqual([]);
  }
});

test('every sample state opens and comes back to normal', async ({ page }) => {
  test.setTimeout(120_000);
  let seen = 0;
  for (const id of ['stay-search', 'stay-card', 'room-options', 'fare-calendar', 'flight-results', 'trip-itinerary', 'booking-detail', 'packing-list', 'restaurant-card', 'food-menu', 'menu-options', 'order-basket', 'group-order', 'allergy-filter', 'kitchen-queue', 'order-problem', 'listing-card', 'floor-plan', 'viewing-booking', 'area-info', 'lease-steps', 'home-checklist', 'report-form', 'report-queue', 'case-review', 'sanction-notice', 'appeal-form', 'community-rules', 'blocked-users', 'content-cover']) {
    const s = await open(page, id);
    const pick = s.getByLabel('상태', { exact: true });
    const body = s.locator('.ex-body');
    const usual = await body.innerText();
    for (const name of (await pick.locator('option').allInnerTexts()).filter((n) => n !== '정상')) {
      await pick.selectOption({ label: name });
      await expect.poll(() => body.innerText(), { message: `${id} ${name}` }).not.toBe(usual);
      seen += 1;
    }
    await pick.selectOption({ label: '정상' });
    await expect.poll(() => body.innerText(), { message: id }).toBe(usual);
  }
  expect(seen).toBeGreaterThan(50);
});
