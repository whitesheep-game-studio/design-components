import { test, expect } from '@playwright/test';

// WSDS 1.2.0 명세 24종의 핵심 동작. 모바일 틀에서 확인한다.
const open = async (page: import('@playwright/test').Page, id: string) => {
  await page.goto(`#/mobile/${id}`);
  return page.locator('.stage .kit-view');
};

test('calendar moves by keys, keeps focus and lists the day', async ({ page }) => {
  const v = await open(page, 'calendar');
  await v.getByRole('gridcell', { name: /12월 22일 화요일, 오늘, 일정 2개/ }).focus();
  await page.keyboard.press('ArrowRight');
  await expect(v.getByRole('gridcell', { name: /12월 23일/ })).toBeFocused();
  await expect(v.getByText('일정이 없어요.')).toBeVisible();
  await page.keyboard.press('PageDown');
  await expect(v.getByRole('heading', { name: '2027년 1월' })).toBeVisible();
  await expect(v.getByRole('gridcell', { name: /1월 23일/ })).toBeFocused();
  // 31일에서 짧은 달로 가면 그 달의 마지막 날에 멈춘다.
  await v.getByRole('gridcell', { name: /1월 31일/ }).click();
  await v.getByRole('button', { name: '다음 달' }).click();
  await expect(v.getByRole('gridcell', { name: /2월 28일/ })).toHaveAttribute('tabindex', '0');
  // 달만 넘기면 고른 날은 그대로다.
  await expect(v.getByRole('gridcell', { name: /2월 28일/ })).toHaveAttribute('aria-selected', 'false');
  await v.getByRole('button', { name: '이전 달' }).click();
  await expect(v.getByRole('gridcell', { name: /1월 31일/ })).toHaveAttribute('aria-selected', 'true');
});

test('range slider thumbs never cross', async ({ page }) => {
  const v = await open(page, 'range-slider');
  const low = v.getByLabel('최소 난이도');
  await low.press('End');
  await expect(low).toHaveValue('7');
  await v.getByLabel('최대 난이도').press('Home');
  await expect(v.getByText('7~7단계')).toBeVisible();
});

test('timer counts from the end time, pauses and finishes', async ({ page }) => {
  await page.clock.install({ time: new Date('2026-12-22T09:00:00') });
  const v = await open(page, 'timer');
  await v.getByRole('button', { name: '시작' }).click();
  await page.clock.runFor(30000);
  await expect(v.getByText('01:00')).toBeVisible();
  await v.getByRole('button', { name: '일시정지' }).click();
  await page.clock.runFor(5000);
  await expect(v.getByText('01:00')).toBeVisible();
  await v.getByRole('button', { name: '시작' }).click();
  await page.clock.runFor(61000);
  await expect(v.getByRole('status')).toHaveText('시간이 끝났어요.');
  await expect(v.getByRole('button', { name: '다시 시작' })).toBeVisible();
});

test('heatmap reads the day and stops at today', async ({ page }) => {
  const v = await open(page, 'heatmap');
  const map = v.getByRole('slider');
  await expect(map).toHaveAttribute('aria-valuetext', /^12월 22일/);
  await map.press('ArrowRight');
  await expect(map).toHaveAttribute('aria-valuetext', /^12월 22일/);
  await map.press('ArrowLeft');
  await expect(map).toHaveAttribute('aria-valuetext', /^12월 15일/);
});

test('audio player toggles, seeks and shows the script', async ({ page }) => {
  const v = await open(page, 'audio-player');
  await v.getByRole('button', { name: '재생' }).click();
  await expect(v.getByRole('button', { name: '일시정지' })).toBeVisible();
  await v.getByRole('button', { name: '일시정지' }).click();
  await v.getByRole('button', { name: '10초 앞으로' }).click();
  await expect(v.getByLabel('재생 위치')).toHaveAttribute('aria-valuetext', /1\d초 \/ 48초/);
  await v.getByRole('button', { name: '대본 보기' }).click();
  await expect(v.getByText(/すみません/)).toBeVisible();
});

test('chat resends a failed message and sends a new one', async ({ page }) => {
  const v = await open(page, 'chat-bubble');
  await v.getByRole('button', { name: /다시 보내기/ }).click();
  await expect(v.getByRole('button', { name: /다시 보내기/ })).toHaveCount(0);
  await v.getByLabel('메시지').fill('좋아요!');
  await v.getByLabel('메시지').press('Enter');
  await expect(v.getByRole('listitem').last()).toContainText('좋아요!');
});

test('flash card grades only after flipping', async ({ page }) => {
  const v = await open(page, 'flash-card');
  await expect(v.getByRole('button', { name: '알아요' })).toBeDisabled();
  await v.getByRole('button', { name: /咲く/ }).click();
  await expect(v.getByText('꽃이 피다', { exact: true })).toBeVisible();
  await v.getByRole('button', { name: '알아요' }).click();
  await expect(v.getByRole('status')).toHaveText('2 / 3 · 외운 단어 1개');
  await expect(v.getByRole('button', { name: /迷う/ })).toBeFocused();
});

test('plan picker does not preselect and repeats the price', async ({ page }) => {
  const v = await open(page, 'plan-picker');
  await expect(v.getByRole('radio', { checked: true })).toHaveCount(0);
  await v.getByRole('radio', { name: /연간/ }).check();
  await expect(v.getByRole('button', { name: '연간 19,000원 결제하기' })).toBeEnabled();
});

test('reorder list moves with buttons, keeps focus and undoes', async ({ page }) => {
  const v = await open(page, 'reorder-list');
  await v.getByRole('button', { name: 'N4 동사 위로 이동' }).click();
  await expect(v.getByRole('listitem').first()).toContainText('N4 동사');
  await expect(v.getByRole('status')).toContainText('4개 중 1번째');
  await expect(v.getByRole('button', { name: 'N4 동사 아래로 이동' })).toBeFocused();
  await v.getByRole('button', { name: '되돌리기' }).click();
  await expect(v.getByRole('listitem').first()).toContainText('N5 기초 한자');
});

test('speed dial moves focus in, closes on Escape and returns it', async ({ page }) => {
  const v = await open(page, 'speed-dial');
  await v.getByRole('button', { name: '단어 추가' }).click();
  await expect(v.getByRole('menuitem', { name: '직접 입력' })).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(v.getByRole('menuitem', { name: '사진으로 추가' })).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(v.getByRole('button', { name: '단어 추가' })).toBeFocused();
});

test('avatar group, password rules and reactions speak their state', async ({ page }) => {
  let v = await open(page, 'avatar-group');
  await v.getByRole('button', { name: '참여자 7명: 민지, 준호, 유나, 서준 외 3명' }).click();
  await expect(v.getByRole('listitem')).toHaveCount(7);
  v = await open(page, 'password-field');
  await v.getByLabel('새 비밀번호').fill('spring-123456');
  await expect(v.getByText(', 충족')).toHaveCount(3);
  await v.getByRole('button', { name: '비밀번호 보기' }).click();
  await expect(v.getByLabel('새 비밀번호')).toHaveAttribute('type', 'text');
  v = await open(page, 'reaction-bar');
  await v.getByRole('button', { name: '좋아요 12개' }).click();
  await expect(v.getByRole('button', { name: '좋아요 13개' })).toHaveAttribute('aria-pressed', 'true');
  await v.getByRole('button', { name: '반응 추가' }).click();
  await v.getByRole('button', { name: '보고 있어요' }).click();
  await expect(v.getByRole('button', { name: '보고 있어요 1개' })).toBeVisible();
});

test('dialogue shows the whole line first, then moves on', async ({ page }) => {
  const v = await open(page, 'dialogue-box');
  await expect(v.getByRole('status')).toHaveText('촌장: 어서 오게. 숲 너머 등대의 불이 사흘째 꺼져 있네.');
  await v.getByRole('button', { name: '모두 보기' }).click();
  await v.getByRole('button', { name: '다음' }).click();
  await v.getByRole('button', { name: '모두 보기' }).click();
  await v.getByRole('button', { name: '제가 가 볼게요.' }).click();
  await expect(v.getByRole('status')).toHaveText('촌장이 낡은 등불을 건넸다.');
});

test('inventory moves an item without dragging', async ({ page }) => {
  const v = await open(page, 'inventory-grid');
  await v.getByRole('gridcell', { name: '등불, 1개, 희귀' }).focus();
  await page.keyboard.press('ArrowRight');
  await expect(v.getByRole('gridcell', { name: '열쇠, 1개' })).toBeFocused();
  await v.getByRole('button', { name: '옮기기' }).click();
  await v.getByRole('gridcell', { name: '빈 칸 8' }).click();
  await expect(v.getByRole('gridcell').nth(7)).toHaveAccessibleName('열쇠, 1개');
});

test('resource bar says low and skill slot explains the wait', async ({ page }) => {
  let v = await open(page, 'resource-bar');
  await v.getByRole('button', { name: '피해 25' }).click();
  await v.getByRole('button', { name: '피해 25' }).click();
  await expect(v.getByRole('meter', { name: '체력' })).toHaveAttribute('aria-valuetext', '20 / 100, 낮음');
  await expect(v.getByRole('status')).toHaveText('체력이 낮아요.');
  v = await open(page, 'skill-slot');
  // aria-disabled 여도 누를 수 있고 이유를 알린다. Playwright 는 활성화를 기다리므로 force 로 누른다.
  await v.getByRole('button', { name: /^방패/ }).click();
  await v.getByRole('button', { name: /^방패/ }).click({ force: true });
  await expect(v.getByRole('status')).toContainText('초 남았어요');
  await v.getByRole('button', { name: /^회복, 4번 키, 기력 부족/ }).click({ force: true });
  await expect(v.getByRole('status')).toHaveText('회복: 기력이 모자라요.');
});

test('quest finishes, locked stage explains itself, reward focuses claim', async ({ page }) => {
  let v = await open(page, 'quest-tracker');
  for (let i = 0; i < 2; i++) await v.getByRole('button', { name: '버섯 하나 줍기' }).click();
  await expect(v.getByRole('button', { name: /꺼진 등대 완료/ })).toBeVisible();
  v = await open(page, 'stage-map');
  await v.getByRole('button', { name: '4단계 등대 앞, 잠김' }).click({ force: true });
  await expect(v.getByRole('status')).toHaveText('낡은 다리를 끝내면 열려요.');
  v = await open(page, 'reward-popup');
  await v.getByRole('button', { name: '보상 보기' }).click();
  await expect(v.getByRole('button', { name: '받기' })).toBeFocused();
  await v.getByRole('button', { name: '받기' }).click();
  await expect(v.getByRole('status')).toContainText('보석 30개');
  await expect(v.getByRole('button', { name: '보상 보기' })).toBeFocused();
});

test('leaderboard keeps my rank, joystick follows keys, wallet shows full numbers', async ({ page }) => {
  let v = await open(page, 'leaderboard');
  await expect(v.getByText('내 순위 4위')).toBeVisible();
  await v.getByRole('button', { name: '전체' }).click();
  await expect(v.getByText('내 순위 6위')).toBeVisible();
  v = await open(page, 'virtual-joystick');
  await v.getByRole('application').focus();
  await page.keyboard.down('ArrowLeft');
  await expect(v.getByText('왼쪽')).toBeVisible();
  await page.keyboard.up('ArrowLeft');
  await expect(v.getByText('멈춤')).toBeVisible();
  v = await open(page, 'currency-bar');
  await v.getByRole('button', { name: '코인 123,400개' }).click();
  await expect(v.getByText('123,400', { exact: true })).toBeVisible();
  await v.getByRole('button', { name: '강화하기' }).click();
  await expect(v.getByRole('status')).toHaveText('코인 5,000개를 썼어요.');
});
