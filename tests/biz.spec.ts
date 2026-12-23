import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** WSDS 1.5.0 업무 시스템 16종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};

test('approval passes to the next person and rejecting needs a reason', async ({ page }) => {
  const s = await open(page, 'approval-line');
  await s.getByRole('button', { name: '승인' }).click();
  await expect(s.getByRole('status')).toHaveText('승인했어요. 다음은 이민지 재무팀 차례예요.');
  await s.getByRole('button', { name: '반려' }).click();
  await expect(s.getByLabel('반려하는 까닭')).toBeFocused();
  await s.getByRole('button', { name: '반려하기' }).click();
  await expect(s.getByRole('alert')).toHaveText('까닭을 써 주세요.');
  await s.getByLabel('반려하는 까닭').fill('견적이 없어요');
  await s.getByRole('button', { name: '반려하기' }).click();
  await expect(s.getByText('이민지 재무팀, 반려')).toBeVisible();
  await expect(s.getByText('견적이 없어요')).toBeVisible();
});

test('people who already approved cannot be moved', async ({ page }) => {
  const s = await open(page, 'approval-line');
  await s.getByRole('button', { name: '결재선 고치기' }).click();
  await expect(s.getByRole('button', { name: '김하루 위로' })).toHaveCount(0);
  await expect(s.getByRole('button', { name: '박도윤 위로' })).toBeDisabled();
  await s.getByRole('button', { name: '이민지 위로' }).click();
  await expect(s.getByText('이민지 재무팀 차례')).toBeVisible();
});

test('org chart search opens the way to the person, arrows walk the tree', async ({ page }) => {
  const s = await open(page, 'org-chart');
  await s.getByRole('searchbox').fill('윤도하');
  await expect(s.getByText('한걸음 › 경영지원실 › 재무팀')).toBeVisible();
  await expect(s.getByRole('treeitem', { name: /재무팀/, selected: true })).toBeVisible();
  await s.locator('[data-dept="fin"]').focus();
  await page.keyboard.press('ArrowLeft');
  await expect(s.locator('[data-dept="biz"]')).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await expect(s.locator('[data-dept="fin"]')).toHaveCount(0);
});

test('files move into a folder and deleting can be undone', async ({ page }) => {
  const s = await open(page, 'file-browser');
  await s.getByRole('checkbox', { name: '회사 소개.pdf 고르기' }).check();
  await s.getByRole('button', { name: '계약으로 옮기기' }).click();
  await s.getByRole('button', { name: /^계약, 폴더/ }).click();
  await expect(s.getByRole('button', { name: /^회사 소개.pdf/ })).toBeVisible();
  await s.getByRole('checkbox', { name: '회사 소개.pdf 고르기' }).check();
  await s.getByRole('button', { name: '지우기' }).click();
  await expect(s.getByRole('button', { name: /^회사 소개.pdf/ })).toHaveCount(0);
  await s.getByRole('button', { name: '되돌리기' }).click();
  await expect(s.getByRole('button', { name: /^회사 소개.pdf/ })).toBeVisible();
});

test('a permission brings what it needs and waits for save', async ({ page }) => {
  const s = await open(page, 'permission-matrix');
  await expect(s.getByRole('checkbox', { name: '관리자, 보기' })).toBeDisabled();
  await s.getByRole('checkbox', { name: '보는 사람, 지우기' }).check();
  await expect(s.getByText('보는 사람: 고치기도 함께 켰어요.')).toBeVisible();
  await expect(s.getByText('2개 바뀜')).toBeVisible();
  await s.getByRole('checkbox', { name: /보는 사람, 보기/ }).uncheck();
  await expect(s.getByRole('checkbox', { name: /보는 사람, 지우기/ })).not.toBeChecked();
  await s.getByRole('button', { name: '저장' }).click();
  await expect(s.getByText('바뀐 것 없음')).toBeVisible();
});

test('query is read back and unfinished rules do not count', async ({ page }) => {
  const s = await open(page, 'query-builder');
  await expect(s.getByRole('status')).toHaveText('5건 가운데 2건');
  await s.getByRole('button', { name: '조건 넣기' }).click();
  await expect(s.getByText('값을 채우면 걸려요.')).toBeVisible();
  await expect(s.getByRole('status')).toHaveText('5건 가운데 2건');
  await s.getByRole('group', { name: '조건 3' }).getByLabel('값').selectOption('부산');
  await expect(s.getByRole('status')).toHaveText('5건 가운데 1건');
  await s.getByRole('button', { name: '하나라도 맞음' }).click();
  await expect(s.getByText(/또는 지역이 부산/)).toBeVisible();
});

test('grid moves by arrows, keeps a wrong value and explains it', async ({ page }) => {
  const s = await open(page, 'editable-grid');
  await s.getByRole('gridcell', { name: '2행, 수량, 30' }).focus();
  await page.keyboard.press('ArrowDown');
  await expect(s.getByRole('gridcell', { name: '3행, 수량, 8' })).toBeFocused();
  await page.keyboard.press('Enter');
  await s.getByRole('textbox', { name: '3행, 수량' }).fill('여덟');
  await page.keyboard.press('Enter');
  await expect(s.getByText('3행 수량: 숫자로 써 주세요.')).toBeVisible();
  await expect(s.getByRole('button', { name: '저장' })).toBeDisabled();
  await s.getByRole('button', { name: '되돌리기' }).click();
  await s.getByRole('gridcell', { name: '3행, 수량, 8' }).focus();
  await page.keyboard.type('9');
  await page.keyboard.press('Enter');
  await expect(s.getByRole('gridcell', { name: '4행, 수량, 54' })).toBeFocused();
  await s.getByRole('button', { name: '저장' }).click();
  await expect(s.getByText('1칸을 저장했어요.')).toBeVisible();
});

test('escape leaves the cell as it was', async ({ page }) => {
  const s = await open(page, 'editable-grid');
  await s.getByRole('gridcell', { name: '1행, 단가, 9,000' }).dblclick();
  await s.getByRole('textbox', { name: '1행, 단가' }).fill('1');
  await page.keyboard.press('Escape');
  await expect(s.getByRole('gridcell', { name: '1행, 단가, 9,000' })).toBeFocused();
});

test('audit log filters and shows before and after', async ({ page }) => {
  const s = await open(page, 'audit-log');
  await expect(s.getByText('1,300,000원')).toBeVisible();
  await s.getByRole('button', { name: '권한' }).click();
  await expect(s.getByRole('listitem')).toHaveCount(1);
});

test('import names the missing item and says how many rows work', async ({ page }) => {
  const s = await open(page, 'import-mapper');
  await expect(s.getByRole('button', { name: '다음' })).toBeDisabled();
  await expect(s.getByRole('status')).toHaveText('꼭 있어야 하는 단가가 비었어요.');
  await s.getByLabel('판매가 열을 넣을 항목').selectOption('단가');
  await s.getByRole('button', { name: '다음' }).click();
  await expect(s.getByText('120줄 가운데 118줄을 가져올 수 있어요.')).toBeVisible();
  await s.getByRole('button', { name: '맞는 118줄만 가져오기' }).click();
  await expect(s.getByText('118줄을 가져왔어요.')).toBeVisible();
});

test('pivot swaps axes and shows what a number is made of', async ({ page }) => {
  const s = await open(page, 'pivot-table');
  await s.getByRole('button', { name: '서울, 12월, 790만원' }).click();
  await expect(s.getByText('서울 · 문제집 · 12월')).toBeVisible();
  await s.getByRole('combobox', { name: '줄' }).selectOption('달');
  await expect(s.getByRole('combobox', { name: '열' })).toHaveValue('지역');
  await expect(s.getByRole('row', { name: /^합계/ })).toContainText('3,850');
});

test('journal is posted only when both sides match', async ({ page }) => {
  const s = await open(page, 'journal-entry');
  await expect(s.getByRole('status')).toHaveText('대변이 30,000원 모자라요.');
  await expect(s.getByRole('button', { name: '확정' })).toBeDisabled();
  await s.getByRole('button', { name: '모자란 30,000원으로 줄 넣기' }).click();
  await expect(s.getByRole('status')).toHaveText('차변과 대변이 맞아요.');
  await s.getByRole('button', { name: '확정' }).click();
  await expect(s.getByLabel('1번째 줄 차변')).toHaveAttribute('readonly');
  await s.getByRole('button', { name: '반대 전표 만들기' }).click();
  await expect(s.getByLabel('1번째 줄 대변')).toHaveValue('1,300,000');
});

test('invoice adds tax and asks once before sending', async ({ page }) => {
  const s = await open(page, 'invoice-form');
  await expect(s.getByText('3,025,000원')).toBeVisible();
  await s.getByRole('group', { name: '1번째 품목 수량' }).getByRole('button', { name: '하나 빼기' }).click();
  await expect(s.getByText('1,595,000원')).toBeVisible();
  await s.getByRole('button', { name: '보내기' }).click();
  const ask = s.getByRole('group', { name: '보내기 전 확인' });
  await expect(ask).toContainText('한걸음 상사에 1,595,000원');
  await ask.getByRole('button', { name: '보내기' }).click();
  await expect(s.getByRole('button', { name: '새 판 만들기' })).toBeVisible();
});

test('workflow cannot be turned on with an empty step', async ({ page }) => {
  const s = await open(page, 'workflow-builder');
  await s.getByRole('button', { name: '3단계 뒤에 할 일 넣기' }).click();
  await expect(s.getByRole('button', { name: '켜기' })).toBeDisabled();
  await s.getByRole('combobox', { name: /4단계/ }).selectOption('전표를 만든다');
  await s.getByRole('button', { name: '시험 실행' }).click();
  await expect(s.getByText('시험 실행을 마쳤어요. 실제로 보낸 것은 없어요.')).toBeVisible();
  await s.getByRole('button', { name: '켜기' }).click();
  await expect(s.getByRole('button', { name: '끄기' })).toBeVisible();
});

test('booking takes a span and refuses taken hours', async ({ page }) => {
  const s = await open(page, 'room-booking');
  await s.getByRole('button', { name: '큰 회의실, 12시, 비어 있음' }).click();
  await expect(s.getByRole('status')).toHaveText('큰 회의실, 11시부터 13시까지 골랐어요.');
  await s.getByRole('button', { name: '큰 회의실, 13시, 제품 회의' }).click({ force: true });
  await expect(s.getByRole('status')).toHaveText('13시부터 15시까지 잡혀 있어요.');
  await s.getByRole('button', { name: '예약', exact: true }).click();
  await expect(s.getByRole('button', { name: '큰 회의실, 12시, 내 예약' })).toBeVisible();
});

test('timesheet reads 1:30 and warns about a long day', async ({ page }) => {
  const s = await open(page, 'timesheet');
  await expect(s.getByRole('status')).toHaveText('수요일이 1시간 넘었어요.');
  await s.getByLabel('고객 문의, 수요일').fill('2');
  await expect(s.getByRole('status')).toHaveText('적은 시간은 바로 저장돼요.');
  await s.getByLabel('회의, 목요일').fill('1.3');
  await expect(s.getByRole('button', { name: '이번 주 내기' })).toBeDisabled();
});

test('compare steps through changes', async ({ page }) => {
  const s = await open(page, 'version-compare');
  await s.getByRole('button', { name: '다음 바뀐 곳' }).click();
  await expect(s.getByRole('status')).toHaveText('3곳 가운데 2번째');
  await s.getByRole('checkbox', { name: '바뀐 곳만 보기' }).check();
  await expect(s.getByRole('listitem')).toHaveCount(3);
});

test('command palette finds by initials, asks before deleting, returns focus', async ({ page }) => {
  const s = await open(page, 'command-palette');
  const opener = s.getByRole('button', { name: /화면이나 명령 찾기/ });
  await opener.focus();
  await page.keyboard.press('Control+k');
  const box = s.getByRole('combobox', { name: '화면이나 명령' });
  await expect(box).toBeFocused();
  await box.fill('ㅎㅇㅅ');
  await expect(s.getByRole('listbox').getByRole('option')).toHaveCount(1);
  await page.keyboard.press('Enter');
  await expect(s.getByText('회의실 예약을 열었어요.')).toBeVisible();
  await expect(opener).toBeFocused();
  await page.keyboard.press('Control+k');
  await box.fill('임시');
  await page.keyboard.press('Enter');
  await expect(s.getByRole('button', { name: '취소' })).toBeFocused();
});

for (const id of ['permission-matrix', 'journal-entry', 'timesheet', 'room-booking', 'invoice-form', 'org-chart']) {
  test(`${id} fits a phone`, async ({ page }) => {
    const s = await open(page, id, 'mobile');
    const wide = await s.evaluate((el) => [...el.querySelectorAll('.wc.bz, .wc.bz > *')].filter((n) => n.scrollWidth > n.clientWidth + 1 && getComputedStyle(n).overflowX === 'visible' && !n.classList.contains('wc-visually-hidden')).map((n) => n.className));
    expect(wide).toEqual([]);
  });
}
