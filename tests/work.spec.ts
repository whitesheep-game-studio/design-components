import { test, expect } from '@playwright/test';

// WSDS 1.3.0 명세 20종의 핵심 동작. 모바일 틀에서 확인한다.
const open = async (page: import('@playwright/test').Page, id: string, platform = 'mobile') => {
  await page.goto(`#/${platform}/${id}`);
  return page.locator('.stage .kit-view');
};

test('kanban moves a card without dragging, warns over the limit and undoes', async ({ page }) => {
  const v = await open(page, 'kanban-board');
  await v.getByLabel('문제 50개 검수 옮기기').selectOption({ label: '하는 중' });
  await expect(v.getByRole('status')).toHaveText('문제 50개 검수, 하는 중(으)로 이동');
  await expect(v.getByLabel('문제 50개 검수 옮기기')).toBeFocused();
  await expect(v.getByText('정한 개수를 넘었어요.')).toBeVisible();
  await v.getByRole('button', { name: '되돌리기' }).click();
  await v.getByRole('button', { name: /할 일 2/ }).click();
  await expect(v.getByText('문제 50개 검수', { exact: true })).toBeVisible();
});

test('timeline loads older days', async ({ page }) => {
  const v = await open(page, 'timeline');
  await expect(v.getByText('중요')).toBeVisible();
  await v.getByRole('button', { name: '이전 기록 더 보기' }).click();
  await expect(v.getByRole('heading', { name: '12월 18일' })).toBeVisible();
});

test('gantt rows read dates and move by keys', async ({ page }) => {
  const v = await open(page, 'gantt-chart');
  await v.getByRole('option', { name: '문제 쓰기, 12월 3일부터 9일까지, 60%, 2일 늦음' }).focus();
  await page.keyboard.press('ArrowDown');
  await expect(v.getByRole('option', { name: /그림/ })).toHaveAttribute('aria-selected', 'true');
  await expect(v.getByText('12월 6일 ~ 12일 · 20%')).toBeVisible();
});

test('comment replies name the target and stay one level deep', async ({ page }) => {
  const v = await open(page, 'comment-thread');
  await v.getByRole('button', { name: '하루에게 답글' }).click();
  await v.getByLabel('하루에게 답글 쓰기').fill('고쳤어요.');
  await page.keyboard.press('Enter');
  await expect(v.getByRole('status')).toHaveText('하루에게 답글을 남겼어요.');
  await expect(v.locator('.wk-replies').first().getByText('고쳤어요.')).toBeVisible();
  await expect(v.getByLabel('의견 쓰기')).toBeFocused();
});

test('cart keeps stock limits, skips sold out items and undoes removal', async ({ page }) => {
  const v = await open(page, 'cart-item');
  await expect(v.getByRole('status')).toHaveText('합계20,500원');
  await v.getByRole('button', { name: '단어장 수량 늘리기' }).click();
  await expect(v.getByRole('button', { name: '단어장 수량 늘리기' })).toBeDisabled();
  await expect(v.getByRole('status')).toHaveText('합계29,000원');
  await v.getByRole('button', { name: '연필 세트 빼기' }).click();
  await expect(v.getByRole('status')).toHaveText('합계17,000원');
  await v.getByRole('button', { name: '되돌리기' }).click();
  await expect(v.getByRole('status')).toHaveText('합계29,000원');
});

test('receipt adds up and hides the card number', async ({ page }) => {
  const v = await open(page, 'receipt');
  await expect(v.getByRole('row', { name: '쿠폰 할인 −2,000원' })).toBeVisible();
  await expect(v.getByRole('row', { name: '합계 18,500원' })).toBeVisible();
  await expect(v.getByText(/카드 끝 네 자리 1234/)).toBeVisible();
});

test('order tracker explains a delay in words', async ({ page }) => {
  const v = await open(page, 'order-tracker');
  await expect(v.locator('[aria-current="step"]')).toContainText('배송 중 지금');
  await v.getByRole('button', { name: '늦어짐 보기' }).click();
  await expect(v.getByRole('status')).toContainText('새 도착 예정은');
  await v.getByRole('button', { name: '다음 상태' }).click();
  await expect(v.getByRole('heading', { name: '도착했어요' })).toBeVisible();
});

test('coupon shows why it cannot be used and the new price', async ({ page }) => {
  const v = await open(page, 'coupon');
  await expect(v.getByText('9,500원 더 담으면 쓸 수 있어요.')).toBeVisible();
  await expect(v.getByRole('radio', { name: /5,000원 할인/ })).toBeDisabled();
  await v.getByRole('radio', { name: /2,000원 할인/ }).check();
  await expect(v.getByRole('status')).toContainText('18,500원');
  await v.getByRole('button', { name: '12,000원 더 담기' }).click();
  await v.getByRole('radio', { name: /5,000원 할인/ }).check();
  await expect(v.getByRole('status')).toContainText('27,500원');
});

test('signature can be drawn or typed, and empty explains itself', async ({ page }) => {
  const v = await open(page, 'signature-pad');
  await v.getByRole('button', { name: '확인' }).click();
  await expect(v.getByRole('status')).toHaveText('서명을 쓰거나 이름을 입력해 주세요.');
  const pad = v.getByRole('img', { name: /서명 칸/ });
  const b = (await pad.boundingBox())!;
  await page.mouse.move(b.x + 30, b.y + 60);
  await page.mouse.down();
  await page.mouse.move(b.x + 120, b.y + 90, { steps: 4 });
  await page.mouse.up();
  await expect(pad).toHaveAccessibleName('서명 칸, 1획 씀');
  await v.getByRole('button', { name: '모두 지우기' }).click();
  await v.getByRole('button', { name: '이름 입력' }).click();
  await v.getByLabel('서명할 이름').fill('하루');
  await v.getByRole('button', { name: '확인' }).click();
  await expect(v.getByRole('status')).toHaveText('서명을 받았어요.');
});

test('comparison can show only the differences', async ({ page }) => {
  const v = await open(page, 'comparison-table');
  await v.getByLabel('다른 점만 보기').check();
  await expect(v.getByRole('rowheader')).toHaveCount(3);
  await expect(v.getByRole('cell', { name: '– 없음' })).toBeVisible();
  await v.getByRole('button', { name: '프리미엄 고르기' }).click();
  await expect(v.getByRole('button', { name: '프리미엄 고르기' })).toHaveAttribute('aria-pressed', 'true');
});

test('quiz grades only after confirm and moves to the explanation', async ({ page }) => {
  const v = await open(page, 'quiz-question');
  await v.getByRole('button', { name: '확인' }).click();
  await expect(v.getByRole('status')).toHaveText('답을 먼저 골라 주세요.');
  await v.getByRole('radio').first().focus();
  await page.keyboard.press('2');
  await expect(v.getByText('정답', { exact: true })).toHaveCount(0);
  await v.getByRole('button', { name: '확인' }).click();
  await expect(v.getByText('내가 고른 답')).toBeVisible();
  await expect(v.locator('.ln-why')).toBeFocused();
  await expect(v.getByRole('radio').first()).toBeDisabled();
});

test('cloze fills in order, gives words back and shows the answer', async ({ page }) => {
  const v = await open(page, 'cloze');
  await v.getByRole('button', { name: '먹는다' }).click();
  await v.getByRole('button', { name: '빈칸 1, 먹는다' }).click();
  await v.getByRole('button', { name: '따뜻한' }).click();
  await v.getByRole('button', { name: '확인' }).click();
  await expect(v.getByRole('status')).toHaveText('빈칸 2이 남았어요.');
  await v.getByRole('button', { name: '먹는다' }).click();
  await v.getByRole('button', { name: '확인' }).click();
  await expect(v.getByRole('button', { name: '빈칸 2, 먹는다, 틀림, 정답 마신다' })).toBeVisible();
  await expect(v.getByRole('status')).toHaveText('2개 가운데 1개 맞았어요.');
});

test('match pairs numbers each pair and forgives a miss', async ({ page }) => {
  const v = await open(page, 'match-pairs');
  await v.getByRole('button', { name: '도서관' }).click();
  await v.getByRole('button', { name: '약을 받는 곳' }).click();
  await expect(v.getByRole('status')).toHaveText('도서관의 짝이 아니에요. 다시 골라 보세요.');
  await v.getByRole('button', { name: '책을 빌리는 곳' }).click();
  await v.getByRole('button', { name: '도서관' }).click();
  await expect(v.getByRole('button', { name: '도서관, 짝 1' })).toBeDisabled();
  await v.getByRole('button', { name: '시장' }).click();
  await v.getByRole('button', { name: '물건을 사는 곳' }).click();
  await v.getByRole('button', { name: '병원' }).click();
  await v.getByRole('button', { name: '약을 받는 곳' }).click();
  await expect(v.getByRole('status')).toHaveText('모두 맞췄어요!');
});

test('dictation tells missing from wrong letters and ignores spaces', async ({ page }) => {
  const v = await open(page, 'dictation');
  await v.getByRole('button', { name: '듣기' }).click();
  await v.getByLabel('들은 문장').fill('내일은비 와여');
  await v.getByRole('button', { name: '확인' }).click();
  await expect(v.getByText('7자 가운데 5자 맞음')).toBeVisible();
  await expect(v.locator('.ln-diff del')).toHaveText(['여']);
  await expect(v.locator('.ln-diff ins')).toHaveText(['가', '요']);
});

test('strokes step by button and check start and direction when traced', async ({ page }) => {
  const v = await open(page, 'stroke-writer');
  await v.getByRole('button', { name: '다음 획' }).click();
  await expect(v.getByRole('status')).toHaveText('4획 가운데 1획, 가로, 왼쪽에서 오른쪽');
  await v.getByRole('button', { name: '따라 쓰기' }).click();
  const pad = v.getByRole('img');
  await pad.scrollIntoViewIfNeeded();
  const b = (await pad.boundingBox())!;
  const drag = async (x1: number, y1: number, x2: number, y2: number) => {
    await page.mouse.move(b.x + b.width * x1, b.y + b.height * y1);
    await page.mouse.down();
    await page.mouse.move(b.x + b.width * x2, b.y + b.height * y2, { steps: 5 });
    await page.mouse.up();
  };
  await drag(0.82, 0.36, 0.18, 0.36);
  await expect(v.getByRole('status')).toHaveText('1획은 가로, 왼쪽에서 오른쪽예요.');
  await drag(0.2, 0.34, 0.8, 0.38);
  await expect(pad).toHaveAccessibleName('木, 4획 가운데 1획까지');
});

test('skill tree explains locks and spends points only on learn', async ({ page }) => {
  const v = await open(page, 'skill-tree');
  await v.getByRole('button', { name: '불기둥, 1단계 중 0단계, 잠김, 화염구 필요' }).click();
  await expect(v.getByRole('button', { name: /배우기/ })).toBeDisabled();
  await page.keyboard.press('ArrowUp');
  await expect(v.getByRole('button', { name: /^화염구/ })).toBeFocused();
  await v.getByRole('button', { name: /배우기/ }).click();
  await expect(v.getByText('남은 점수 1')).toBeVisible();
  await expect(v.getByRole('button', { name: /^불기둥.*배울 수 있음/ })).toBeVisible();
  await v.getByRole('button', { name: '되돌리기' }).click();
  await expect(v.getByText('남은 점수 2')).toBeVisible();
});

test('minimap says direction and distance', async ({ page }) => {
  const v = await open(page, 'minimap');
  await expect(v.getByRole('img', { name: /등대, 북동쪽, 206미터\. 상인, 남서쪽, 39미터/ })).toBeVisible();
  await v.getByRole('button', { name: '등대 쪽으로 걷기' }).click();
  await expect(v.getByText('북동쪽 155m')).toBeVisible();
});

test('crafting shows what is missing and uses materials once', async ({ page }) => {
  const v = await open(page, 'crafting-panel');
  await v.getByRole('button', { name: '개수 늘리기' }).click();
  await expect(v.getByRole('button', { name: '개수 늘리기' })).toBeDisabled();
  await v.getByRole('button', { name: '만들기' }).click();
  await expect(v.getByRole('status')).toHaveText('등불 2개를 만들었어요.');
  await v.getByRole('button', { name: '다리' }).click();
  await expect(v.getByRole('listitem', { name: '나무, 8개 필요, 1개 있음, 7개 모자람' })).toBeVisible();
  await v.getByRole('button', { name: '만들기' }).click();
  await expect(v.getByRole('status')).toHaveText('나무 7개가 모자라요.');
});

test('achievement reward is claimed inside its card', async ({ page }) => {
  const v = await open(page, 'achievement-card');
  await v.getByRole('button', { name: '첫 등대 보상 받기, 보석 30개' }).click();
  await expect(v.getByRole('status')).toHaveText('보석 30개를 받았어요.');
  await expect(v.getByText('12월 22일 이룸')).toBeVisible();
});

test('attendance has one claim and keeps the place', async ({ page }) => {
  const v = await open(page, 'attendance-reward');
  await expect(v.getByRole('listitem', { name: '3일째, 보석 20개, 오늘 받을 수 있음' })).toBeVisible();
  await v.getByRole('button', { name: '보석 20개 받기' }).click();
  await expect(v.getByText(/보석 20개를 받았어요/)).toBeFocused();
  await expect(v.getByRole('listitem', { name: '3일째, 보석 20개, 받음' })).toBeVisible();
});
