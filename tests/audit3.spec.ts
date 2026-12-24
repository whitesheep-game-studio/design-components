import { expect, test, type Page } from '@playwright/test';

/** 세 번째 검수에서 나온 문제가 되돌아오지 않게 지킨다. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto('about:blank');
  await page.goto(`#/${platform}/${id}`);
  const s = page.locator('.stage .kit-view');
  await expect(s).toBeVisible();
  return s;
};
const state = (s: Awaited<ReturnType<typeof open>>, label: string) => s.getByLabel('상태', { exact: true }).selectOption({ label });

test('closing a story keeps the page and opens again', async ({ page }) => {
  const s = await open(page, 'story-viewer');
  await s.getByRole('button', { name: '닫기' }).click();
  await s.getByRole('button', { name: '새 소식 3장 보기' }).click();
  await expect(s.getByText('1 / 3')).toBeVisible();
});

test('only what a person typed counts as a resident number', async ({ page }) => {
  const s = await open(page, 'resume-builder');
  await s.getByRole('button', { name: '일 더하기' }).click();
  await s.getByLabel('일한 곳').fill('은하 서점');
  await s.getByLabel('맡은 일').fill('책 정리');
  await s.getByLabel('시작한 달').fill('2025-01');
  await s.getByRole('button', { name: '저장', exact: true }).click();
  await expect(s.getByText(/이 기기에 저장했어요/)).toBeVisible();
  await s.getByRole('button', { name: '은하 서점 고치기' }).click();
  await s.getByLabel('한 일과 달라진 점').fill('900101-1234567');
  await expect(s.getByText('주민등록번호는 지워 주세요')).toBeVisible();
});

test('what was already told is not told again after a cut', async ({ page }) => {
  const s = await open(page, 'disaster-alert');
  await s.getByRole('button', { name: 'English' }).click();
  await s.getByRole('button', { name: 'Tell others I am safe' }).click();
  await state(s, '오프라인');
  await state(s, '정상');
  await expect(s.getByText(/Back online/)).toHaveCount(0);
});

test('taking the offered days sends the request', async ({ page }) => {
  const s = await open(page, 'leave-request');
  await state(s, '다른 날을 권함');
  await s.getByRole('button', { name: '30일~31일로 바꾸기' }).click();
  await expect(s.getByRole('heading', { name: /일을 신청했어요/ })).toBeVisible();
  await expect(s.getByText(/12월 30일~31일 ·/)).toBeVisible();
});

test('a filled button that cannot be pressed looks so, also under the mouse', async ({ page }) => {
  for (const platform of ['web', 'windows', 'macos']) {
    const s = await open(page, 'bank-reconciliation', platform);
    const b = s.getByRole('button', { name: '12월 끝내기' });
    const look = () => b.evaluate((el) => getComputedStyle(el).backgroundColor);
    const primary = await s.locator('.wc').first().evaluate((el) => { const p = document.createElement('i'); p.style.background = 'var(--ws-primary)'; el.append(p); const c = getComputedStyle(p).backgroundColor; p.remove(); return c; });
    await expect.poll(look).not.toBe(primary);
    const before = await look();
    await b.hover();
    await page.waitForTimeout(250);
    expect(await look()).toBe(before);
  }
});

test('a pressed button looks pressed on the desktop platforms', async ({ page }) => {
  for (const platform of ['windows', 'macos']) {
    const s = await open(page, 'trial-balance', platform);
    const b = s.getByRole('button', { name: '천 원으로 보기' });
    const look = () => b.evaluate((el) => getComputedStyle(el).backgroundColor);
    const before = await look();
    await b.click();
    await expect.poll(look).not.toBe(before);
  }
});

test('a joined game never shows fewer than no places', async ({ page }) => {
  const s = await open(page, 'match-join');
  await s.getByRole('button', { name: /같이 하기/ }).first().click();
  await state(s, '실패');
  await expect(s.getByText(/-\d+자리/)).toHaveCount(0);
});

test('a pair is offered only while both rows are left and equal', async ({ page }) => {
  const s = await open(page, 'bank-reconciliation');
  await expect(s.getByText(/짝으로 보여요/)).toBeVisible();
  await s.getByRole('button', { name: /새벽 택배/ }).click();
  await s.getByRole('button', { name: /은하 학원 외상값/ }).click();
  await s.getByRole('button', { name: /으로 고치기/ }).click();
  await expect(s.getByText(/짝으로 보여요/)).toHaveCount(0);
});

test('an unknown transfer result never offers to send again', async ({ page }) => {
  const s = await open(page, 'money-transfer');
  await state(s, '결과를 모름');
  await expect(s.getByText('다시 보내지 마세요')).toBeVisible();
  await expect(s.getByRole('button', { name: '거래 내역 보기' })).toBeVisible();
  await expect(s.getByRole('button', { name: /보내기$/ })).toHaveCount(0);
});

test('undoing a cancellation says so', async ({ page }) => {
  const s = await open(page, 'cancel-flow');
  await s.getByRole('button', { name: '해지하기' }).click();
  await s.getByRole('button', { name: '해지 되돌리기' }).click();
  await expect(s.getByRole('heading', { name: '다시 쓰고 있어요' })).toBeFocused();
});

test('a mock exam can stop, and offline answers are only kept', async ({ page }) => {
  const s = await open(page, 'mock-exam');
  await s.getByRole('button', { name: '시작하기' }).click();
  await s.getByRole('button', { name: '멈추기' }).click();
  await expect(s.getByRole('heading', { name: '시험을 멈췄어요' })).toBeFocused();
  const left = await s.getByRole('timer').textContent();
  await page.waitForTimeout(1500);
  expect(await s.getByRole('timer').textContent()).toBe(left);
  await s.getByRole('button', { name: '이어 풀기' }).click();
  await s.getByRole('radio').first().focus();
  await page.keyboard.press('2');
  await expect(s.getByRole('radio').nth(1)).toBeChecked();
  await state(s, '오프라인');
  for (let i = 0; i < 3; i++) await s.getByRole('button', { name: '다음 문제' }).click();
  await s.getByRole('button', { name: '끝내기' }).click();
  await s.getByRole('button', { name: '답 내기' }).click();
  await expect(s.getByRole('heading', { name: '답을 이 기기에 저장했어요' })).toBeVisible();
  await s.getByRole('button', { name: '다시 연결' }).click();
  await expect(s.getByRole('heading', { name: '답을 냈어요' })).toBeVisible();
  await expect(s.getByText('답을 모두 보냈어요', { exact: false })).toBeVisible();
});

test('the new share is used only after splitting again', async ({ page }) => {
  const s = await open(page, 'study-plan');
  const day = s.locator('.st-total strong');
  await expect(day).toHaveText('하루 17쪽');
  await s.getByRole('button', { name: '다시 나누기' }).click();
  await expect(day).toHaveText('하루 18쪽');
});

test('closed panels open again and give the focus back', async ({ page }) => {
  let s = await open(page, 'thread-panel');
  await s.getByRole('button', { name: '스레드 닫기' }).click();
  await expect(s.getByRole('button', { name: /답글 2개 보기/ })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(s.getByRole('heading', { name: '스레드' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(s.getByRole('button', { name: /답글 2개 보기/ })).toBeFocused();
  s = await open(page, 'dialogue-log');
  await s.getByRole('button', { name: '닫기', exact: true }).click();
  await expect(s.getByRole('button', { name: '지난 대사 보기' })).toBeFocused();
});

test('arrow keys move between seats and skip sold ones', async ({ page }) => {
  const s = await open(page, 'seat-picker');
  await s.getByRole('button', { name: 'A줄 2번' }).focus();
  await page.keyboard.press('ArrowRight');
  await expect(s.getByRole('button', { name: 'A줄 5번' })).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(s.getByRole('button', { name: 'B줄 5번' })).toBeFocused();
});

test('the combo box takes keys at once and closes from outside', async ({ page }) => {
  const s = await open(page, 'combo-box', 'windows');
  const box = s.locator('.wc-picker-trigger');
  await box.click();
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await expect(box).toContainText('일본');
  await box.click();
  await s.getByText('배송 국가').click();
  await expect(s.getByRole('listbox')).toHaveCount(0);
});

test('shown shortcuts work on the file row', async ({ page }) => {
  const s = await open(page, 'context-menu', 'windows');
  await s.locator('[data-file="회의록.docx"]').focus();
  await page.keyboard.press('F2');
  await expect(s.getByText('‘회의록.docx’ 이름 바꾸기')).toBeVisible();
  await page.keyboard.press('Delete');
  await expect(s.locator('[data-file]')).toHaveCount(2);
  const mac = await open(page, 'context-menu', 'macos');
  await mac.getByRole('button', { name: /더 보기/ }).first().click();
  await expect(mac.locator('.wc-ctx kbd')).toHaveCount(0);
});

test('the menu bar is reached and walked with keys', async ({ page }) => {
  const s = await open(page, 'menu-bar', 'windows');
  await page.keyboard.press('F10');
  await expect(s.getByRole('menuitem', { name: '파일' })).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(s.getByRole('menuitem', { name: /새 단어장/ })).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(s.getByRole('menuitem', { name: /열기/ })).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(s.getByRole('menuitem', { name: '편집' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(s.getByRole('menu')).toHaveCount(0);
});

test('the split view line can be dragged', async ({ page }) => {
  const s = await open(page, 'split-view');
  const line = s.getByRole('separator');
  const before = Number(await line.getAttribute('aria-valuenow'));
  const r = (await line.boundingBox())!;
  await page.mouse.move(r.x + r.width / 2, r.y + 40);
  await page.mouse.down();
  await page.mouse.move(r.x + 60, r.y + 40, { steps: 4 });
  await page.mouse.up();
  expect(Number(await line.getAttribute('aria-valuenow'))).toBeGreaterThan(before);
});

test('a calendar keeps the picked day when the month changes', async ({ page }) => {
  const s = await open(page, 'calendar');
  await s.getByRole('button', { name: '다음 달' }).click();
  await expect(s.getByRole('heading', { name: '2027년 1월' })).toBeVisible();
  await expect(s.getByText(/12월 22일/).first()).toBeVisible();
});

test('a review that only sounds private can still be sent', async ({ page }) => {
  const s = await open(page, 'candidate-review');
  await s.getByRole('button', { name: '평가 내기' }).click();
  await expect(s.getByRole('radio').first()).toBeFocused();
  for (const g of ['화면 만들기', '함께 일하기']) await s.getByRole('group', { name: new RegExp(g) }).getByText('할 수 있어요').click();
  const why = s.getByLabel('보고 들은 것');
  await why.nth(0).fill('어려운 말이 나이스하게 풀렸고 스키가 취미라고 했어요');
  await why.nth(1).fill('나이가 많아 보여요');
  await s.getByRole('button', { name: '평가 내기' }).click();
  await expect(s.getByText('일과 상관없는 내용이 있는 것 같아요')).toBeVisible();
  await s.getByRole('button', { name: /그대로 내기/ }).click();
  await expect(s.getByRole('heading', { name: /평가를 냈어요/ })).toBeFocused();
});

test('desktop chips and icon buttons follow the platform height', async ({ page }) => {
  const s = await open(page, 'api-tester', 'windows');
  const tall = await s.locator('.ai-chip, .wc-icon-btn').evaluateAll((l) => l.map((x) => x.getBoundingClientRect().height).filter((h) => h > 40));
  expect(tall).toEqual([]);
});

test('food names match whole one-letter words only', async ({ page }) => {
  const s = await open(page, 'food-safety');
  const box = s.getByLabel('먹이 이름');
  await box.fill('파인애플');
  await expect(s.getByText(/목록에 없어요/)).toBeVisible();
  await box.fill('대파');
  await expect(s.getByRole('heading', { name: '양파·마늘·부추' })).toBeVisible();
});
