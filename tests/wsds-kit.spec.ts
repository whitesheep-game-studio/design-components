import { test, expect } from '@playwright/test';

// WSDS 0.1.3 명세로 추가한 공통 컴포넌트의 핵심 상호작용. 예제는 .stage 안에서만 찾는다.
test('switch toggles immediately and disabled switch stays put', async ({ page }) => {
  await page.goto('#/windows/toggle-switch');
  const stage = page.locator('.stage');
  const dark = stage.getByRole('switch', { name: '어두운 화면' });
  await expect(dark).toHaveAttribute('aria-checked', 'false');
  await dark.click();
  await expect(dark).toHaveAttribute('aria-checked', 'true');
  await expect(stage.getByRole('switch', { name: '자동 동기화' })).toBeDisabled();
});

test('menu opens on first item, moves with arrows and Esc returns focus', async ({ page }) => {
  await page.goto('#/web/menu');
  const stage = page.locator('.stage');
  const trigger = stage.getByRole('button', { name: '파일 동작 더보기' });
  await trigger.click();
  await expect(stage.getByRole('menuitem', { name: /이름 바꾸기/ })).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(stage.getByRole('menuitem', { name: /복제/ })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(stage.getByRole('menu')).toHaveCount(0);
  await expect(trigger).toBeFocused();
});

test('picker selects with keyboard and shows the value', async ({ page }) => {
  await page.goto('#/mobile/picker');
  const stage = page.locator('.stage');
  await stage.getByRole('button', { name: /배송 국가/ }).click();
  const list = stage.getByRole('listbox');
  await list.focus();
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Enter');
  await expect(list).toHaveCount(0);
  await expect(stage.getByRole('button', { name: /배송 국가 일본/ })).toBeFocused();
});

test('date picker moves by arrow keys and blocks past dates', async ({ page }) => {
  await page.goto('#/macos/date-picker');
  const stage = page.locator('.stage');
  await stage.getByRole('button', { name: '달력에서 고르기' }).click();
  await expect(stage.getByRole('button', { name: '2026년 12월 24일' })).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('Enter');
  await expect(stage.getByLabel('방문 예약일')).toHaveValue('2026-12-25');
  await stage.getByLabel('방문 예약일').fill('2026-12-01');
  await expect(stage.getByText('오늘부터 2027-03-31까지 고를 수 있어요.')).toBeVisible();
});

test('wizard validates the current step before moving on', async ({ page }) => {
  await page.goto('#/web/wizard');
  const stage = page.locator('.stage');
  await stage.getByRole('button', { name: '다음' }).click();
  await expect(stage.getByText('이메일 형식을 확인해 주세요.')).toBeVisible();
  await stage.getByLabel('이메일').fill('sky@example.com');
  await stage.getByRole('button', { name: '다음' }).click();
  await expect(stage.getByRole('heading', { name: '프로필' })).toBeFocused();
  await expect(stage.locator('[aria-current="step"]')).toContainText('프로필');
});

test('search reports result count and offers a way out of no results', async ({ page }) => {
  await page.goto('#/macos/search-field');
  const stage = page.locator('.stage');
  const box = stage.getByRole('combobox', { name: '주문 검색' });
  await box.fill('키보드');
  await page.keyboard.press('Enter');
  await expect(stage.getByText('결과 1건')).toBeVisible();
  await box.fill('없는상품');
  await page.keyboard.press('Enter');
  await expect(stage.getByText(/맞는 주문이 없어요/)).toBeVisible();
});

test('dynamic island expands from compact and collapses from outside', async ({ page }) => {
  await page.goto('#/mobile/island-compact');
  const stage = page.locator('.stage');
  await stage.getByRole('button', { name: '집중 학습 펼치기' }).click();
  const group = stage.getByRole('group', { name: /집중 학습 타이머/ });
  await expect(group).toBeVisible();
  await stage.getByRole('button', { name: '확장 닫기' }).click();
  await expect(stage.getByRole('button', { name: '집중 학습 펼치기' })).toBeVisible();
});

test('iPhone Duo keeps the selected kanji when the device opens', async ({ page }) => {
  await page.goto('#/mobile/iphone-duo');
  const stage = page.locator('.stage');
  await stage.getByRole('option', { name: /빌 공/ }).click();
  await expect(stage.getByRole('heading', { name: '빌 공' })).toBeVisible();
  await stage.getByRole('radio', { name: '펼침', exact: true }).click();
  await expect(stage.getByRole('option', { name: /빌 공/ })).toHaveAttribute('aria-selected', 'true');
  await expect(stage.getByRole('heading', { name: '빌 공' })).toBeVisible();
});

test('snackbar undo restores the archived item in place', async ({ page }) => {
  await page.goto('#/web/snackbar');
  const stage = page.locator('.stage');
  await stage.getByRole('button', { name: '보관' }).first().click();
  await expect(stage.getByText('‘12월 정산 보고서’을 보관했어요.')).toBeVisible();
  await stage.getByRole('button', { name: '실행 취소' }).click();
  await expect(stage.getByRole('listitem').first()).toContainText('12월 정산 보고서');
});

test('filter chips narrow results and clear all', async ({ page }) => {
  await page.goto('#/windows/filter-chips');
  const stage = page.locator('.stage');
  await expect(stage.getByText('상품 3개')).toBeVisible();
  await stage.getByRole('button', { name: '할인 중' }).click();
  await expect(stage.getByText('상품 2개')).toBeVisible();
  await stage.getByRole('button', { name: '모두 지우기' }).click();
  await expect(stage.getByText('상품 5개')).toBeVisible();
});

test('data grid sorts by header and reports selection', async ({ page }) => {
  await page.goto('#/windows/data-grid');
  const stage = page.locator('.stage');
  await stage.getByRole('button', { name: '이름' }).click();
  await expect(stage.locator('tbody th').first()).toHaveText('김하늘');
  await expect(stage.getByRole('columnheader', { name: /이름/ })).toHaveAttribute('aria-sort', 'ascending');
  await stage.getByRole('checkbox', { name: '모두 선택' }).check();
  await expect(stage.getByText('5명 선택됨')).toBeVisible();
});

test('terminal style: changelog year rail and narrow menu', async ({ page }) => {
  await page.goto('#/web/terminal-changelog');
  const stage = page.locator('.stage');
  await expect(stage.getByRole('button', { name: '2026 — current' })).toHaveAttribute('aria-pressed', 'true');
  await stage.getByRole('button', { name: '2025 — archive' }).click();
  await expect(stage.getByText('no entries for 2025 yet.')).toBeVisible();
  await page.setViewportSize({ width: 420, height: 900 });
  await page.goto('#/web/terminal-landing');
  await stage.getByRole('button', { name: 'menu' }).click();
  await expect(stage.locator('#wt-menu')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(stage.locator('#wt-menu')).toHaveCount(0);
});

test('text field shows inline error on blur and clears it once fixed', async ({ page }) => {
  await page.goto('#/windows/text-box');
  const stage = page.locator('.stage');
  const name = stage.getByLabel('이름 (필수)');
  await name.focus();
  await name.blur();
  await expect(name).toHaveAttribute('aria-invalid', 'true');
  await expect(stage.getByText('이름을 입력해 주세요.')).toBeVisible();
  await name.fill('민아');
  await expect(name).toHaveAttribute('aria-invalid', 'false');
  const email = stage.getByLabel('이메일 (필수)');
  await email.fill('mina@example.com');
  await stage.getByRole('button', { name: '보내기' }).click();
  await expect(stage.getByRole('status')).toHaveText('보냈어요.');
});

test('pagination moves focus to the list heading and disables ends', async ({ page }) => {
  await page.goto('#/windows/pagination');
  const stage = page.locator('.stage');
  await stage.getByRole('button', { name: '13페이지' }).click();
  await expect(stage.getByRole('heading', { name: /241–248 \/ 248/ })).toBeFocused();
  await expect(stage.getByRole('button', { name: '다음 페이지' })).toBeDisabled();
});

test('breadcrumb expands collapsed steps and badge clears on open', async ({ page }) => {
  await page.goto('#/windows/breadcrumb-bar');
  const stage = page.locator('.stage');
  await expect(stage.locator('[aria-current="page"]')).toHaveText('설정 화면');
  await stage.getByRole('button', { name: /숨긴 단계/ }).click();
  await expect(stage.getByRole('button', { name: '디자인' })).toBeVisible();
  await page.goto('#/windows/info-badge');
  await stage.getByRole('button', { name: '메일, 읽지 않음 5개' }).click();
  await expect(stage.getByRole('button', { name: '메일', exact: true })).toBeVisible();
});

test('tag input adds with Enter and removes with Backspace', async ({ page }) => {
  await page.goto('#/macos/token-field');
  const stage = page.locator('.stage');
  const input = stage.getByLabel('태그', { exact: true });
  await input.fill('리뷰');
  await input.press('Enter');
  await expect(stage.getByRole('button', { name: '리뷰 태그 지우기' })).toBeVisible();
  await input.press('Backspace');
  await expect(stage.getByRole('button', { name: '리뷰 태그 지우기' })).toHaveCount(0);
});

test('settings template switches language control by count and keeps font fallback', async ({ page }) => {
  await page.goto('#/mobile/settings-template');
  const stage = page.locator('.stage');
  await expect(stage.getByRole('radio', { name: '日本語' })).toBeVisible();
  await stage.getByRole('radio', { name: '日本語' }).check();
  await expect(stage.getByText('Pretendard JP 사용 중')).toBeVisible();
  await stage.getByLabel(/지원 언어 6개/).check();
  await expect(stage.getByRole('combobox')).toHaveValue('ja');
  await stage.getByRole('radio', { name: '시스템 서체' }).check();
  await expect(stage.locator('.wc-setpage')).toHaveCSS('font-family', /system-ui/);
  await stage.getByRole('button', { name: '옵션 더보기' }).click();
  const dialog = stage.locator('dialog[open]');
  await dialog.getByRole('switch', { name: 'e-ink' }).check();
  await expect(dialog.getByText('라이트 모드에만 적용됩니다.', { exact: false })).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(stage.getByRole('radio', { name: '라이트' })).toBeChecked();
});

test('context menu opens from keyboard, runs an action and returns focus', async ({ page }) => {
  await page.goto('#/macos/context-menu');
  const stage = page.locator('.stage');
  const row = stage.getByRole('listitem').filter({ hasText: '회의록.docx' });
  await row.focus();
  await row.press('Shift+F10');
  await expect(stage.getByRole('menuitem', { name: '열기' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(row).toBeFocused();
  await stage.getByRole('button', { name: '회의록.docx 더 보기' }).click();
  await stage.getByRole('menuitem', { name: '삭제' }).click();
  await expect(stage.getByText('회의록.docx', { exact: true })).toHaveCount(0);
});

test('otp autoverifies, clears on error and tree moves by arrow keys', async ({ page }) => {
  await page.goto('#/web/otp-input');
  const stage = page.locator('.stage');
  const code = stage.getByLabel('인증번호 6자리');
  await code.fill('111111');
  await expect(stage.getByText('번호가 맞지 않아요.', { exact: false })).toBeVisible();
  await expect(code).toHaveValue('');
  await code.fill('123456');
  await expect(stage.getByText('인증됐어요.')).toBeVisible();
  await page.goto('#/web/tree-view');
  const selected = stage.getByRole('treeitem', { name: '설정 화면' });
  await selected.focus();
  await selected.press('ArrowLeft');
  await expect(stage.getByRole('treeitem', { name: /앱 리뉴얼/ })).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await expect(stage.getByRole('treeitem', { name: '홈 화면' })).toHaveCount(0);
});

test('number field clamps by buttons and file upload flags bad files', async ({ page }) => {
  await page.goto('#/windows/number-box');
  const stage = page.locator('.stage');
  const field = stage.getByLabel('집중 시간', { exact: true });
  await field.fill('90');
  await field.blur();
  await expect(stage.getByText('5~60분 사이로 입력해 주세요.')).toBeVisible();
  await stage.getByRole('button', { name: '집중 시간 줄이기' }).click();
  await expect(field).toHaveValue('60');
  await expect(stage.getByRole('button', { name: '집중 시간 늘리기' })).toBeDisabled();
  await page.goto('#/windows/file-upload');
  await expect(stage.getByText('HEIC 형식은 올릴 수 없어요.', { exact: false })).toBeVisible();
  await stage.getByRole('button', { name: '예시 파일 추가' }).click();
  await expect(stage.getByText('견적서_3.pdf')).toBeVisible();
  await expect(stage.getByLabel('견적서_3.pdf 올리는 중')).toHaveCount(0, { timeout: 5000 });
});

// WSDS 0.3.2 (Apple HIG 빈 항목) 예제.
test('popover saves on Escape, returns focus and only one stays open', async ({ page }) => {
  await page.goto('#/web/popover');
  const stage = page.locator('.stage');
  const font = stage.getByRole('button', { name: '글꼴' });
  await font.click();
  await stage.getByRole('radio', { name: '크게' }).click();
  await page.keyboard.press('Escape');
  await expect(font).toBeFocused();
  await expect(stage.getByText('크기 크게')).toBeVisible();
  await font.click();
  await stage.getByRole('button', { name: '필터' }).click();
  await expect(stage.getByRole('dialog')).toHaveCount(1);
  await expect(stage.getByRole('dialog', { name: '필터' })).toBeVisible();
});

test('chart reads values by arrow keys and offers a table', async ({ page }) => {
  await page.goto('#/mobile/chart');
  const stage = page.locator('.stage');
  const plot = stage.getByRole('group', { name: /학습 시간/ });
  await plot.focus();
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowRight');
  await expect(stage.getByText('화요일, 40분, 목표 달성')).toBeAttached();
  await stage.getByRole('button', { name: '표로 보기' }).click();
  await expect(stage.getByRole('table')).toContainText('금');
});

test('color swatches move by arrow keys and notification actions work without opening the app', async ({ page }) => {
  await page.goto('#/windows/color-picker');
  let stage = page.locator('.stage');
  await stage.getByRole('radio', { name: '하늘' }).focus();
  await page.keyboard.press('ArrowRight');
  await expect(stage.getByRole('radio', { name: '바다' })).toBeFocused();
  await expect(stage.getByRole('radio', { name: '바다' })).toHaveAttribute('aria-checked', 'true');
  await page.goto('#/mobile/notification');
  stage = page.locator('.stage');
  await stage.getByRole('button', { name: /복습할 단어 12개/ }).click();
  await stage.getByRole('button', { name: '1시간 뒤 다시 알림' }).click();
  await expect(stage.getByRole('status').filter({ hasText: '1시간 뒤에' })).toBeVisible();
  await stage.getByRole('switch', { name: '미리보기 보이기' }).click();
  await stage.getByRole('button', { name: '알림 다시 받기' }).click();
  await expect(stage.getByText('새 알림', { exact: true })).toBeVisible();
});

// WSDS 0.3.3: 메뉴 막대 표준 순서, 패널, 검색 범위, 아이콘 RTL 미리보기.
test('menu bar keeps standard order, dims unavailable items and reflects view state', async ({ page }) => {
  await page.goto('#/macos/menu-bar');
  const stage = page.locator('.stage');
  const tops = stage.getByRole('menubar').locator('.hg-mb-top');
  await expect(tops).toHaveText(['단어장', '파일', '편집', '보기', '윈도우', '도움말']);
  await stage.getByRole('menuitem', { name: '편집' }).click();
  await expect(stage.getByRole('menuitem', { name: /붙여넣기/ })).toBeDisabled();
  await page.keyboard.press('ArrowRight');
  await stage.getByRole('menuitem', { name: /사이드바 숨기기/ }).click();
  await stage.getByRole('menuitem', { name: '보기' }).click();
  await expect(stage.getByRole('menuitem', { name: /사이드바 보기/ })).toBeVisible();
});

test('search scope narrows results, tokens clear and empty state widens scope', async ({ page }) => {
  await page.goto('#/web/search-scope');
  const stage = page.locator('.stage');
  await stage.getByRole('radio', { name: '한자' }).click();
  await expect(stage.getByRole('status')).toHaveText('한자에서 2개');
  await stage.getByRole('textbox', { name: '검색' }).fill('桜');
  await expect(stage.getByText('철자를 확인하거나 범위를 넓혀 보세요.')).toBeVisible();
  await stage.getByRole('button', { name: '전체에서 찾기' }).click();
  await expect(stage.getByRole('status')).toHaveText('전체에서 2개');
});

test('panel applies changes live and icon set flips only directional icons in RTL', async ({ page }) => {
  await page.goto('#/macos/panel');
  const stage = page.locator('.stage');
  await stage.getByRole('option', { name: '咲く' }).click();
  await expect(stage.getByRole('dialog', { name: '속성' })).toContainText('咲く 선택됨');
  await stage.getByRole('button', { name: '속성 닫기' }).click();
  await expect(stage.getByRole('dialog', { name: '속성' })).toHaveCount(0);
  await page.goto('#/macos/icon-set');
  const set = page.locator('.stage .wc-ic').first();
  await set.getByRole('checkbox', { name: 'RTL 미리보기' }).check();
  await expect(set.locator('.wc-ic-cell.is-flip')).toHaveCount(16);
  await expect(set.locator('.wc-ic-cell.is-flip', { hasText: 'home' })).toHaveCount(0);
});

// WSDS 0.3.5: 컬렉션, 분할 보기, 토큰 입력, 페이지 점.
test('collection selects several cells and reorders with menu instead of drag', async ({ page }) => {
  await page.goto('#/web/collection');
  const stage = page.locator('.stage');
  await stage.getByRole('button', { name: '선택', exact: true }).click();
  await stage.getByRole('gridcell', { name: /계절 단어/ }).click();
  await expect(stage.getByRole('gridcell', { name: /계절 단어/ })).toHaveAttribute('aria-selected', 'true');
  await stage.getByRole('button', { name: '앞으로 이동' }).click();
  await expect(stage.getByRole('status')).toHaveText('계절 단어을(를) 2번째로 옮겼어요.');
  await stage.getByRole('gridcell', { name: /N5/ }).click();
  await expect(stage.getByText('2개 선택')).toBeVisible();
  await expect(stage.getByRole('button', { name: '앞으로 이동' })).toBeDisabled();
});

test('split view hides sidebar, resizes with keyboard and stacks when narrow', async ({ page }) => {
  await page.goto('#/macos/split-view');
  const stage = page.locator('.stage');
  await stage.getByRole('button', { name: '사이드바 숨기기' }).click();
  await expect(stage.getByRole('navigation', { name: '폴더' })).toHaveCount(0);
  const sep = stage.getByRole('separator', { name: '목록 폭' });
  await sep.focus();
  await page.keyboard.press('ArrowRight');
  await expect(sep).toHaveAttribute('aria-valuenow', '42');
  await stage.getByLabel('좁은 폭').check();
  await expect(stage.getByRole('heading', { name: '이번 주 N3 범위' })).toBeVisible();
  await stage.getByRole('button', { name: /받은 편지함/ }).click();
  await stage.getByRole('button', { name: /하루 한 자/ }).click();
  await expect(stage.getByRole('heading', { name: '오늘의 한자: 咲' })).toBeVisible();
});

test('token field adds on Enter, splits pasted commas and removes with two Backspaces', async ({ page }) => {
  await page.goto('#/web/token-field');
  const stage = page.locator('.stage');
  const input = stage.getByRole('textbox', { name: '함께 공부할 사람' });
  await input.fill('서준');
  await input.press('Enter');
  await expect(stage.getByRole('button', { name: '서준 지우기' })).toBeVisible();
  await input.press('Backspace');
  await expect(stage.getByRole('button', { name: '서준 지우기' })).toBeVisible();
  await input.press('Backspace');
  await expect(stage.getByRole('button', { name: '서준 지우기' })).toHaveCount(0);
  await input.fill('bad-mail');
  await input.press(',');
  await expect(stage.locator('.h2-tok.is-invalid')).toHaveText(/bad-mail/);
});

test('page control moves one page at a time with keys and dots', async ({ page }) => {
  await page.goto('#/mobile/page-control');
  const stage = page.locator('.stage');
  const dots = stage.getByRole('slider', { name: '쪽' });
  await expect(dots).toHaveAttribute('aria-valuetext', '1쪽, 전체 4쪽');
  await dots.focus();
  await page.keyboard.press('ArrowRight');
  await expect(dots).toHaveAttribute('aria-valuetext', '2쪽, 전체 4쪽');
  await expect(stage.getByRole('heading', { name: '복습 시간을 알려요' })).toBeVisible();
  await stage.getByRole('button', { name: '다음' }).click();
  await stage.getByRole('button', { name: '다음' }).click();
  await expect(stage.getByRole('button', { name: '시작하기' })).toBeDisabled();
});
