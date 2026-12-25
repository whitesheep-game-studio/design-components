import { expect, test, type Page } from '@playwright/test';

/** WSDS 1.22.0 읽기와 고르기 도움 12종. */
const IDS = ['floating-toolbar', 'toggletip', 'view-preferences', 'tree-table', 'timestamp', 'copy-button', 'truncated-text', 'cascader', 'transfer-list', 'help-panel', 'keybinding-hint', 'ai-confidence'];
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto('about:blank');
  await page.goto(`#/${platform}/${id}`);
  const s = page.locator('.stage .kit-view');
  await expect(s).toBeVisible();
  return s;
};
const state = (s: Awaited<ReturnType<typeof open>>, label: string) => s.getByLabel('상태', { exact: true }).selectOption({ label });

test('the floating toolbar is one tab stop, folds and gives focus back', async ({ page }) => {
  const s = await open(page, 'floating-toolbar');
  const bar = s.getByRole('toolbar', { name: '배치도 도구' });
  await expect(bar.locator('button[tabindex="0"]')).toHaveCount(1);
  await bar.getByRole('button', { name: '작게 보기' }).focus();
  await page.keyboard.press('ArrowRight');
  await expect(bar.getByRole('button', { name: '크게 보기' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(s.getByText('125%로 보고 있어요.')).toBeVisible();
  await page.keyboard.press('End');
  await page.keyboard.press('Enter');
  await expect(s.getByRole('button', { name: '배치도 도구 펴기' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(bar).toBeVisible();
  await bar.getByRole('button', { name: '배치도 도구 더보기' }).click();
  await s.getByRole('menuitem', { name: '막대를 오른쪽으로 옮기기' }).click();
  await expect(bar).toHaveAttribute('aria-orientation', 'vertical');
});

test('the drawing ends above the floating toolbar at 360px', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  const s = await open(page, 'floating-toolbar', 'mobile');
  const scroll = s.locator('.as-scroll');
  await scroll.evaluate((el) => { el.scrollTop = el.scrollHeight; });
  const pic = (await scroll.locator('svg').boundingBox())!;
  const bar = (await s.getByRole('toolbar').boundingBox())!;
  const stage = (await s.locator('.as-stage').boundingBox())!;
  expect(pic.y + pic.height).toBeLessThanOrEqual(bar.y);
  expect(bar.x).toBeGreaterThanOrEqual(stage.x);
  expect(bar.x + bar.width).toBeLessThanOrEqual(stage.x + stage.width);
});

test('a toggletip opens on press, one at a time, and Escape returns to its button', async ({ page }) => {
  const s = await open(page, 'toggletip');
  const deal = s.getByRole('button', { name: '약정 할인 설명' });
  await deal.hover();
  await expect(deal).toHaveAttribute('aria-expanded', 'false');
  await deal.click();
  await expect(deal).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(s.getByRole('button', { name: '돌려줄 금액 보기' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(deal).toBeFocused();
  await expect(deal).toHaveAttribute('aria-expanded', 'false');
  await deal.click();
  await s.getByRole('button', { name: '기본료 설명' }).click();
  await expect(s.locator('.as-tip-box')).toHaveCount(1);
  await expect(s.locator('.as-tip-box')).toContainText('한 달에 쓸 수 있는');
});

test('table view changes only after applying, and a hidden sorted column is told', async ({ page }) => {
  const s = await open(page, 'view-preferences');
  const heads = () => s.locator('thead th').allInnerTexts();
  await s.getByRole('button', { name: '표 보기 설정' }).click();
  const box = s.getByRole('dialog', { name: '표 보기 설정' });
  await expect(box.getByRole('checkbox', { name: /주문 번호/ })).toBeDisabled();
  await box.getByRole('checkbox', { name: '금액' }).uncheck();
  await box.getByRole('button', { name: '손님 아래로' }).click();
  expect((await heads()).join()).toContain('금액');
  await box.getByRole('button', { name: '취소' }).click();
  expect((await heads()).join()).toContain('금액');
  await expect(s.getByRole('button', { name: '표 보기 설정' })).toBeFocused();
  await s.getByRole('button', { name: '표 보기 설정' }).click();
  await box.getByRole('checkbox', { name: '금액' }).uncheck();
  await box.getByRole('button', { name: '손님 아래로' }).click();
  await expect(box.getByRole('button', { name: '손님 아래로' })).toBeFocused();
  await box.getByRole('button', { name: '적용하기' }).click();
  expect((await heads()).map((h) => h.trim())).toEqual(['주문 번호', '상품', '손님', '진행']);
  await expect(s.getByText('금액 열은 숨겨 두었어요', { exact: false })).toBeVisible();
});

test('the tree table walks with arrows and a search keeps the parents', async ({ page }) => {
  const s = await open(page, 'tree-table');
  const row = (n: string) => s.getByRole('row', { name: new RegExp(`^${n}`) });
  await s.locator('tbody tr[tabindex="0"]').focus();
  await page.keyboard.press('ArrowDown');
  await expect(s.locator('tr[data-id="drink"]')).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(s.locator('tr[data-id="coffee"]')).toHaveAttribute('aria-level', '3');
  await page.keyboard.press('ArrowRight');
  await expect(s.locator('tr[data-id="coffee"]')).toBeFocused();
  await page.keyboard.press('Space');
  await page.keyboard.press('ArrowLeft');
  await page.keyboard.press('ArrowLeft');
  await expect(s.getByText('안에서 1개 고름')).toBeVisible();
  await expect(row('음료').or(s.locator('tr[data-id="drink"]')).first()).toHaveAttribute('aria-expanded', 'false');
  await s.getByRole('searchbox', { name: '계정과목 찾기' }).fill('우유');
  await expect(s.locator('tbody tr')).toHaveCount(3);
  await expect(s.getByText('1개를 찾았어요', { exact: false })).toBeVisible();
  await state(s, '안의 항목을 못 불러옴');
  await s.getByRole('button', { name: '그 밖의 수입 안의 항목 다시 불러오기' }).click();
  await expect(s.locator('tr[data-id="interest"]')).toBeVisible();
});

test('times read short, open to the exact time and never invent one', async ({ page }) => {
  const s = await open(page, 'timestamp');
  await s.getByRole('button', { name: '고침 5분 전, 정확한 시각' }).click();
  await expect(s.locator('.as-tip-box')).toContainText(/\d{4}년 \d+월 \d+일 \(.\) (오전|오후) \d+:\d{2}/);
  await expect(s.locator('.as-lines')).toContainText('어제');
  await expect(s.locator('.as-lines li').last()).toContainText(/고침 (\d{4}년 )?\d+월 \d+일/);
  await expect(s.locator('.as-due')).toContainText('오후 6:00');
  await state(s, '모름, 앞날, 다른 시간대');
  await expect(s.getByText('만듦 · 시각 모름')).toBeVisible();
  await expect(s.getByRole('button', { name: '올림 방금, 정확한 시각' })).toBeVisible();
});

test('copying says so only when it worked and otherwise selects the value', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const s = await open(page, 'copy-button');
  const link = s.getByRole('button', { name: '초대 링크 복사' });
  const before = (await link.boundingBox())!.width;
  await link.click();
  await expect(s.getByText('초대 링크를 복사했어요.')).toBeVisible();
  expect((await link.boundingBox())!.width).toBe(before);
  await s.getByRole('button', { name: '계좌 번호 복사' }).click();
  await expect(s.getByText('계좌 번호를 복사했어요.')).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe('110222333444');
  await expect(s.getByRole('button', { name: '문 비밀번호 복사' })).toHaveCount(0);
  await s.getByRole('button', { name: '문 비밀번호 보기' }).click();
  await expect(s.getByRole('button', { name: '문 비밀번호 복사' })).toBeFocused();
  await state(s, '복사가 막힘');
  await s.getByRole('button', { name: '주문 번호 복사' }).click();
  await expect(s.getByText('복사하지 못했어요', { exact: false })).toBeVisible();
  expect(await page.evaluate(() => getSelection()?.toString())).toBe('WS-2026-1224-0381');
});

test('shortened text keeps the ending and only offers more when it is cut', async ({ page }) => {
  const s = await open(page, 'truncated-text');
  const first = s.locator('.as-lines li').first();
  await expect(first.locator('.as-clip-text > span').last()).toContainText('1.xlsx');
  await expect(s.locator('.as-lines li').last().getByRole('button')).toHaveCount(0);
  await first.getByRole('button', { name: /전체 보기/ }).click();
  await expect(first.locator('.as-clip-text')).toHaveText('2026년 12월 별빛 카페 매출 정리와 새해 계획 최종 수정본 1.xlsx');
  await expect(first.getByRole('button', { name: /줄여 보기/ })).toBeFocused();
  await state(s, '다 들어갈 때');
  await expect(s.locator('.as-clip button')).toHaveCount(0);
});

test('the cascader empties later steps when an earlier one changes', async ({ page }) => {
  const s = await open(page, 'cascader');
  await s.getByRole('button', { name: /활동 지역/ }).click();
  await expect(s.getByRole('option', { name: '경기' })).toBeFocused();
  await s.getByRole('option', { name: '강원' }).click();
  await expect(s.getByText('수원시, 영통구 고른 것은 비웠어요', { exact: false }).first()).toBeVisible();
  await expect(s.getByRole('option', { name: '강릉시' })).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(s.getByRole('option', { name: '교동' })).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await expect(s.getByRole('option', { name: '강릉시' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(s.getByRole('button', { name: /활동 지역/ })).toContainText('경기 > 수원시 > 영통구');
  await s.getByRole('button', { name: /활동 지역/ }).click();
  await s.getByRole('searchbox').fill('애월');
  await expect(s.getByText('들어간 곳이 없어요', { exact: false }).last()).toBeVisible();
  await s.getByRole('searchbox').fill('성수');
  await s.getByRole('button', { name: '서울 > 성동구 > 성수동' }).click();
  await expect(s.getByRole('button', { name: /활동 지역/ })).toContainText('서울 > 성동구 > 성수동');
});

test('the cascader goes step by step on a phone and loads the next step', async ({ page }) => {
  const s = await open(page, 'cascader', 'mobile');
  await s.getByRole('button', { name: /활동 지역/ }).click();
  await expect(s.getByRole('listbox')).toHaveCount(1);
  await s.getByRole('button', { name: '경기 > 수원시' }).click();
  await s.getByRole('button', { name: '경기', exact: true }).click();
  await s.getByRole('option', { name: '제주' }).click();
  await expect(s.getByText('제주를 불러오고 있어요.')).toBeVisible();
  await s.getByRole('option', { name: '서귀포시' }).click();
  await s.getByRole('option', { name: '중문동' }).click();
  await expect(s.getByRole('button', { name: /활동 지역/ })).toContainText('제주 > 서귀포시 > 중문동');
});

test('moving across says how many, keeps the locked one and saves on apply', async ({ page }) => {
  const s = await open(page, 'transfer-list');
  await s.getByRole('option', { name: /김솔/ }).click();
  await s.getByRole('option', { name: /박바다/ }).click();
  await s.getByRole('button', { name: '2명 담기' }).click();
  await expect(s.getByText('더한 사람 2명')).toBeVisible();
  await expect(s.getByRole('listbox', { name: /남은 사람/ })).toBeFocused();
  await s.getByRole('option', { name: /이하늘/ }).click({ force: true });
  await expect(s.getByRole('button', { name: '빼기', exact: true })).toBeDisabled();
  await s.getByRole('option', { name: /정유나/ }).click();
  await s.getByRole('button', { name: '1명 빼기' }).click();
  await expect(s.getByText('더한 사람 2명, 뺀 사람 1명')).toBeVisible();
  await s.getByRole('button', { name: '적용하기' }).click();
  await expect(s.getByText('저장했어요', { exact: false })).toHaveCount(0);
  await expect(s.getByText('이제 3명이 열 수 있어요', { exact: false })).toBeVisible();
  const phone = await open(page, 'transfer-list', 'mobile');
  await expect(phone.getByRole('listbox')).toHaveCount(0);
  await phone.getByRole('checkbox', { name: /김솔/ }).check();
  await expect(phone.getByText('더한 사람 1명')).toBeVisible();
});

test('the help sheet on a phone returns to the link that opened it', async ({ page }) => {
  const s = await open(page, 'help-panel', 'mobile');
  await s.getByRole('button', { name: '저장할 곳 설명' }).click();
  await expect(s.getByRole('dialog', { name: '저장할 곳' })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(s.getByRole('button', { name: '저장할 곳 설명' })).toBeFocused();
});

test('shortcut hints follow the platform and refuse one already used', async ({ page }) => {
  const mac = await open(page, 'keybinding-hint', 'macos');
  await expect(mac.locator('kbd').first()).toHaveText('⌘');
  await expect(mac.getByRole('button', { name: /저장/ })).toHaveAttribute('aria-keyshortcuts', 'Meta+S');
  const phone = await open(page, 'keybinding-hint', 'mobile');
  await expect(phone.locator('kbd')).toHaveCount(0);
  const win = await open(page, 'keybinding-hint', 'windows');
  await expect(win.locator('kbd').first()).toHaveText('Ctrl');
  await win.getByRole('button', { name: '문서 찾기 단축키 바꾸기' }).click();
  await page.keyboard.press('Control+s');
  await expect(win.getByText('저장에 쓰고 있는 단축키예요', { exact: false })).toBeVisible();
  await page.keyboard.press('Control+Shift+f');
  await expect(win.getByText('문서 찾기의 단축키를 바꿨어요.')).toBeVisible();
  await expect(win.getByRole('button', { name: '문서 찾기 단축키 바꾸기' })).toBeFocused();
});

test('AI confidence uses three words, no numbers, and nothing when it is sure', async ({ page }) => {
  const s = await open(page, 'ai-confidence');
  await s.getByRole('button', { name: '늦은 까닭 확신 보통, 까닭' }).click();
  await expect(s.getByText('택배사 기록은 아직 확인하지 못했어요', { exact: false })).toBeVisible();
  await s.getByRole('button', { name: '맞는지 확인했어요' }).click();
  await expect(s.locator('.as-sure')).toHaveText('내가 확인했어요');
  for (const [label, text] of [['확신 낮음', '확신 낮음'], ['확신 모름', '확신 모름']]) {
    await state(s, label);
    await expect(s.locator('.as-sure b')).toHaveText(text);
    await expect(s.locator('.ai-answer')).not.toContainText('%');
  }
  await state(s, '확실함 (붙이지 않음)');
  await expect(s.locator('.as-sure')).toHaveCount(0);
});

for (const platform of ['web', 'mobile', 'windows', 'macos']) {
  test(`${platform}: every state fits and small text stays readable`, async ({ page }) => {
    if (platform === 'mobile') await page.setViewportSize({ width: 360, height: 800 });
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    for (const id of IDS) {
      const s = await open(page, id, platform);
      const pick = s.getByLabel('상태', { exact: true });
      for (const label of await pick.locator('option').allInnerTexts()) {
        await pick.selectOption({ label });
        const bad = await s.locator('.ex-body').evaluate((root) => {
          const out: string[] = [];
          if (root.scrollWidth > root.clientWidth + 1) out.push('wide');
          for (const el of root.querySelectorAll<HTMLElement>('*')) {
            if (!el.textContent?.trim() || el.children.length || el.closest('svg, .wc-visually-hidden')) continue;
            if (parseFloat(getComputedStyle(el).fontSize) < 12) out.push(el.textContent);
          }
          return out;
        });
        expect(bad, `${id} ${label}`).toEqual([]);
      }
    }
    expect(errors).toEqual([]);
  });
}
