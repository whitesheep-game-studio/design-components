import { expect, test, type Page } from '@playwright/test';

/** WSDS 1.20.0 기본 동작과 값 6종, 함께 쓰는 규칙 4가지. */
const IDS = ['split-button', 'button-group', 'multi-select', 'key-value-list', 'inline-edit', 'selection-bar', 'deleting', 'unsaved-changes', 'partial-outage', 'work-floorplans'];
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto('about:blank');
  await page.goto(`#/${platform}/${id}`);
  const s = page.locator('.stage .kit-view');
  await expect(s).toBeVisible();
  return s;
};
const state = (s: Awaited<ReturnType<typeof open>>, label: string) => s.getByLabel('상태', { exact: true }).selectOption({ label });

test('a split button keeps its main action and gives focus back', async ({ page }) => {
  const s = await open(page, 'split-button');
  const more = s.getByRole('button', { name: '보내는 다른 방법' });
  await more.focus();
  await page.keyboard.press('ArrowDown');
  await expect(s.getByRole('menuitem').first()).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(more).toBeFocused();
  await more.click();
  await s.getByRole('menuitem', { name: '내일 아침 9시에 보내기' }).click();
  await expect(s.getByText(/했어요/)).toHaveCount(0);
  await expect(s.locator('.co-done')).toHaveText(/보내기로 했어요/);
  await expect(s.getByRole('button', { name: '보내기', exact: true })).toBeVisible();
  await state(s, '할 수 없음');
  await expect(s.getByRole('button', { name: '보내기', exact: true })).toBeDisabled();
  await expect(s.getByText('받는 사람을 먼저 정해 주세요.')).toBeVisible();
});

test('a button group stacks with the main one on top and follows the platform order', async ({ page }) => {
  const names = (s: Awaited<ReturnType<typeof open>>) => s.locator('.co-group button').allInnerTexts();
  const web = await open(page, 'button-group');
  expect((await names(web))[0]).toBe('배송 시작하기');
  const mac = await open(page, 'button-group', 'macos');
  expect((await names(mac)).at(-1)).toBe('배송 시작하기');
  await state(mac, '좁을 때');
  await expect(mac.locator('.co-group')).toHaveAttribute('data-stack', 'true');
  expect((await names(mac))[0]).toBe('배송 시작하기');
  await state(mac, '버튼이 많을 때');
  await mac.getByRole('button', { name: '주문 2024번 동작 더보기' }).click();
  await mac.getByRole('menuitem', { name: '주문 취소' }).click();
  await expect(mac.getByRole('button', { name: '그대로 두기' })).toBeFocused();
});

test('picking many keeps the list open and its order', async ({ page }) => {
  const s = await open(page, 'multi-select');
  await s.getByRole('button', { name: /지역 서울 외 2개/ }).click();
  await expect(s.getByRole('listbox').getByRole('option').nth(2)).toHaveText('제주');
  await s.getByRole('option', { name: '울산' }).click();
  await expect(s.getByText('4개 골랐어요', { exact: true })).toBeVisible();
  await expect(s.getByRole('listbox').getByRole('option').nth(2)).toHaveText('제주');
  await s.getByLabel('지역 찾기').fill('경');
  await s.getByRole('button', { name: '찾은 3개 고르기' }).click();
  await expect(s.getByText('6개 골랐어요', { exact: true })).toBeVisible();
  await page.keyboard.press('Tab');
  await s.getByRole('listbox').focus();
  await page.keyboard.press('Space');
  await expect(s.getByText('5개 골랐어요', { exact: true })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(s.locator('.co-shut')).toBeFocused();
});

test('on the phone nothing changes until it is applied', async ({ page }) => {
  const s = await open(page, 'multi-select', 'mobile');
  await s.locator('.co-shut').click();
  await s.getByRole('option', { name: '부산' }).click();
  await s.getByRole('button', { name: '취소' }).click();
  await expect(s.locator('.co-shut')).toContainText('서울 외 2개');
  await s.locator('.co-shut').click();
  await s.getByRole('option', { name: '부산' }).click();
  await s.getByRole('button', { name: '4개 적용하기' }).click();
  await expect(s.locator('.co-shut')).toContainText('서울 외 3개');
});

test('an empty value and a lost value read differently', async ({ page }) => {
  const s = await open(page, 'key-value-list');
  await expect(s.getByText('아직 안 정함')).toBeVisible();
  await state(s, '값 하나를 못 불러옴');
  await expect(s.getByText('못 불러왔어요')).toBeVisible();
  await s.getByRole('button', { name: '적립금 다시 불러오기' }).click();
  await expect(s.getByText('320원')).toBeVisible();
  await state(s, '복사가 막힘');
  await s.getByRole('button', { name: '주문 번호 복사' }).click();
  expect(await page.evaluate(() => getSelection()?.toString())).toBe('WS-2026-1224-0381');
});

test('an inline edit changes only after the answer and can be undone', async ({ page }) => {
  const s = await open(page, 'inline-edit');
  await s.getByRole('button', { name: '걸리는 시간 고치기' }).click();
  await s.getByLabel('걸리는 시간', { exact: true }).fill('0');
  await page.keyboard.press('Enter');
  await expect(s.getByText(/0보다 큰 수/)).toBeVisible();
  await s.getByLabel('걸리는 시간', { exact: true }).fill('1.25');
  await s.getByRole('heading', { name: '할 일' }).click();
  await expect(s.getByLabel('걸리는 시간', { exact: true })).toHaveValue('1.25');
  await s.getByRole('button', { name: '저장', exact: true }).click();
  await expect(s.getByRole('button', { name: '저장하는 중' })).toBeVisible();
  await expect(s.getByText('1.25시간')).toBeVisible();
  await expect(s.getByRole('button', { name: '걸리는 시간 고치기' })).toBeFocused();
  await s.getByRole('button', { name: '되돌리기' }).click();
  await expect(s.getByText('2.5시간')).toBeVisible();
  await state(s, '다른 사람이 먼저 고침');
  await s.getByRole('button', { name: '최바다 것 남기기' }).click();
  await expect(s.getByText('봄 신메뉴 영상 찍기')).toBeVisible();
});

test('the selection bar tells how many can be moved and undoes it', async ({ page }) => {
  const s = await open(page, 'selection-bar');
  await s.getByRole('checkbox', { name: /이 쪽 5개/ }).check();
  await s.getByRole('button', { name: '모두 12개 고르기' }).click();
  await expect(s.getByText(/12개 가운데 11개만 옮길 수 있어요/)).toBeVisible();
  await s.getByRole('button', { name: '보관하기' }).click();
  await expect(s.getByRole('heading', { name: '문서 1개' })).toBeFocused();
  await expect(s.getByRole('toolbar')).toContainText('1개 골랐어요');
  await s.getByRole('button', { name: '되돌리기' }).click();
  await expect(s.getByRole('heading', { name: '문서 12개' })).toBeVisible();
  await s.getByRole('checkbox', { name: /새 메뉴 원가/ }).check();
  await page.keyboard.press('Escape');
  await expect(s.getByRole('toolbar')).toHaveCount(0);
});

test('deleting asks more when more is lost', async ({ page }) => {
  const s = await open(page, 'deleting');
  await s.getByRole('button', { name: '장보기 메모 지우기' }).click();
  await s.getByRole('button', { name: '되돌리기' }).click();
  await expect(s.getByText('장보기 메모', { exact: true })).toBeVisible();
  await s.getByRole('button', { name: '별빛 카페 지우기' }).click();
  const yes = s.getByRole('alertdialog').getByRole('button', { name: '별빛 카페 지우기' });
  await yes.click();
  await expect(s.getByText(/이름이 달라요/)).toBeVisible();
  await s.getByRole('textbox').fill(' 별빛 카페 ');
  await yes.click();
  await expect(s.getByText('별빛 카페를 지웠어요. (예시)')).toBeVisible();
});

test('leaving asks only when something changed and stays when saving fails', async ({ page }) => {
  const s = await open(page, 'unsaved-changes');
  const name = s.getByLabel('가게 이름');
  await name.fill('다른 이름');
  await name.fill('별빛 카페');
  await s.getByRole('button', { name: '가게 목록으로' }).click();
  await expect(s.getByRole('heading', { name: '가게 목록' })).toBeVisible();
  await state(s, '실패');
  await s.getByRole('button', { name: '가게 목록으로' }).click();
  await expect(s.getByRole('button', { name: '계속 고치기' })).toBeFocused();
  await s.getByRole('button', { name: '저장하고 나가기' }).click();
  await expect(s.getByText('저장하지 못해 나가지 않았어요')).toBeVisible();
  await expect(name).toHaveValue('별빛 카페 새벽점');
  await s.getByRole('button', { name: '다시 저장하기' }).click();
  await expect(s.getByText('저장했어요. (예시)')).toBeVisible();
  await expect(s.getByText('모두 저장되어 있어요')).toBeVisible();
  await expect(name).toHaveValue('별빛 카페 새벽점');
});

test('one shared reason is told once and the rest keeps working', async ({ page }) => {
  const s = await open(page, 'partial-outage');
  await expect(s.getByText(/지워진 것은 아니에요/)).toHaveCount(1);
  await state(s, '여러 곳이 안 됨');
  await expect(s.getByRole('button', { name: '다시 불러오기' })).toHaveCount(1);
  await expect(s.getByText('새벽 원두 2봉')).toBeVisible();
  await s.getByRole('button', { name: '배송 조회하기' }).click();
  await expect(s.getByText(/지금은 조회할 수 없어요/)).toBeVisible();
});

test('the ten fit a small phone and are easy to press', async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 360, height: 780 });
  for (const id of IDS) {
    const s = await open(page, id, 'mobile');
    const wide = await s.evaluate((el) => [...el.querySelectorAll('*')].filter((n) => !n.closest('.co-ghost') && !n.classList.contains('wc-visually-hidden') && n.scrollWidth > n.clientWidth + 1 && getComputedStyle(n).overflowX !== 'visible' && n.clientWidth > 1).map((n) => n.className));
    expect(wide, id).toEqual([]);
    const small = await s.evaluate((el) => [...el.querySelectorAll('.wc button')].filter((n) => { const b = n.getBoundingClientRect(); return b.height > 0 && (b.height < 47.5 || b.width < 47.5); }).map((n) => n.textContent));
    expect(small, id).toEqual([]);
  }
});

test('every sample state opens and comes back to normal', async ({ page }) => {
  test.setTimeout(120_000);
  for (const id of IDS.filter((i) => i !== 'work-floorplans')) {
    const s = await open(page, id);
    const pick = s.getByLabel('상태', { exact: true });
    const body = s.locator('.ex-body');
    const look = () => body.evaluate((el) => `${(el as HTMLElement).innerText}|${[...el.querySelectorAll('input')].map((i) => i.value).join()}|${el.querySelector('[data-shape]')?.getAttribute('data-shape')}|${!!el.querySelector('[data-narrow]')}|${el.querySelectorAll(':checked').length}`);
    const usual = await look();
    for (const name of (await pick.locator('option').allInnerTexts()).filter((n) => n !== '정상')) {
      await pick.selectOption({ label: name });
      if (name !== '복사가 막힘') await expect.poll(look, { message: `${id} ${name}` }).not.toBe(usual);
    }
    await pick.selectOption({ label: '정상' });
    await expect.poll(look, { message: id }).toBe(usual);
  }
});

test('modern desktop still shows the button that deletes', async ({ page }) => {
  for (const platform of ['windows', 'macos']) {
    const s = await open(page, 'deleting', platform);
    await page.locator('#skin').selectOption('modern');
    await state(s, '한 번 묻기');
    const b = s.getByRole('button', { name: '사진 3장 지우기', exact: true });
    const [bg, want] = await b.evaluate((el) => { const p = document.createElement('i'); p.style.background = 'var(--ws-danger)'; el.parentElement?.append(p); const c = getComputedStyle(p).backgroundColor; p.remove(); return [getComputedStyle(el).backgroundColor, c]; });
    expect(bg, platform).toBe(want);
  }
});
