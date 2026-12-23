import { expect, test, type Page } from '@playwright/test';

/** 명세에 있는 로딩·빈 상태·오류·실패·오프라인을 예제에서 골라 볼 수 있는지 본다. */
test.use({ actionTimeout: 4000 });
const open = async (page: Page, id: string) => {
  await page.goto(`#/${id}`);
  const stage = page.locator('.stage');
  await expect(stage.locator('.ex-tools')).toBeVisible();
  return { stage, pick: (name: string) => stage.getByLabel('상태', { exact: true }).selectOption({ label: name }) };
};

const LOADING = ['audit-log', 'billing-history', 'board-list', 'board-post', 'chart', 'context-picker', 'file-browser', 'filter-bar', 'funnel-chart', 'image-view', 'leaderboard', 'mail-view', 'map-view', 'pivot-table', 'stat-tile', 'story-viewer', 'transaction-list', 'trial-balance', 'version-compare', 'video-player', 'audio-player'];
test('loading is announced once and goes back to normal', async ({ page }) => {
  for (const id of LOADING) {
    const { stage, pick } = await open(page, `web/${id}`);
    await pick('로딩');
    await expect(stage.locator('[role=status][aria-busy=true]'), id).toHaveCount(1);
    await expect(stage.locator('[role=status][aria-busy=true]'), id).toContainText('불러오는 중');
    await pick('정상');
    await expect(stage.locator('.ex-bones'), id).toHaveCount(0);
  }
});

test('load errors offer a retry that restores the content and keeps focus in the example', async ({ page }) => {
  for (const [id, name] of [['file-browser', '오류'], ['chart', '오류'], ['image-view', '오류'], ['video-player', '오류'], ['audio-player', '오류'], ['transaction-list', '실패']]) {
    const { stage, pick } = await open(page, `web/${id}`);
    await pick(name);
    await expect(stage.locator('.ex-message'), id).toContainText('불러오지 못했어요');
    await stage.getByRole('button', { name: '다시 시도' }).click();
    await expect(stage.locator('.ex-message'), id).toHaveCount(0);
    await expect(stage.locator('.ex-body'), id).toBeFocused();
  }
});

test('failures say what is kept and can be retried', async ({ page }) => {
  for (const [id, name, text, again] of [
    ['payment-method', '실패', '돈은 나가지 않았어요', '다시 결제'], ['notification-settings', '실패', '앞에 저장한 설정', '다시 저장'],
    ['device-sessions', '실패', '아직 로그인되어 있어요', '다시 로그아웃'], ['agent-tasks', '실패', '그대로 있어요', '이 단계 다시 하기'],
    ['reasoning-trace', '실패', '질문은 그대로', '다시 생각하기'], ['inline-rewrite', '실패', '원래 글은 그대로', '다시 고치기'],
    ['image-generator', '실패', '그대로 있어요', '다시 만들기'], ['voice-mode', '실패', '자막에 남아', '다시 연결'],
    ['share-sheet', '실패', '그대로 있어요', '다시 보내기'], ['transit-arrivals', '실패', '시간표로 어림한', '다시 시도'],
    ['poll', '오류', '고른 것은 그대로', '다시 투표하기'], ['rich-text-editor', '오류', '그대로 있어요', '다시 저장'],
    ['comment-thread', '실패', '남기지 못했어요', '다시 남기기'], ['channel-message', '실패', '보내지 못했어요', '다시 보내기'],
  ]) {
    const { stage, pick } = await open(page, `web/${id}`);
    await pick(name);
    await expect(stage.getByRole('alert'), id).toContainText(text);
    await stage.getByRole('button', { name: again, exact: true }).click();
    await expect(stage.getByRole('alert'), id).toHaveCount(0);
  }
});

test('failed message is sent once on retry', async ({ page }) => {
  const { stage, pick } = await open(page, 'mobile/channel-message');
  await pick('실패');
  await stage.getByRole('button', { name: '다시 보내기' }).click();
  await expect(stage.getByText('글자를 조금 키워서 다시 올릴게요.')).toHaveCount(1);
});

test('empty states say what will appear', async ({ page }) => {
  for (const [id, text] of [['billing-history', '아직 낸 돈이 없어요'], ['dialogue-log', '아직 나눈 대사가 없어요'], ['review-schedule', '오늘 볼 것이 없어요'], ['avatar-group', '아직 아무도 없어요'], ['chart', '이번 주 기록이 없어요'], ['thread-panel', '아직 답글이 없어요']]) {
    const { stage, pick } = await open(page, `web/${id}`);
    await pick('빈 상태');
    await expect(stage.locator('.ex-body'), id).toContainText(text);
  }
});

test('offline composer keeps messages until the connection returns', async ({ page }) => {
  const { stage, pick } = await open(page, 'web/message-composer');
  await pick('오프라인');
  await stage.getByLabel('메시지, 단어장-제작').fill('곧 갈게요');
  await stage.getByRole('button', { name: '보내기', exact: true }).click();
  await expect(stage.getByText('연결되면 보내요', { exact: true })).toBeVisible();
  await stage.getByRole('button', { name: '다시 연결' }).click();
  await expect(stage.getByText('연결되면 보내요', { exact: true })).toHaveCount(0);
  await expect(stage.getByText('곧 갈게요')).toBeVisible();
});

test('offline exam keeps the answers and the pass stays usable', async ({ page }) => {
  let { stage, pick } = await open(page, 'web/mock-exam');
  await pick('오프라인');
  await stage.getByRole('radio').first().check();
  await stage.getByRole('button', { name: '다시 연결' }).click();
  await expect(stage.getByRole('radio').first()).toBeChecked();
  ({ stage, pick } = await open(page, 'web/map-view'));
  await pick('오프라인');
  await expect(stage.getByRole('button', { name: /길찾기/ })).toBeDisabled();
  ({ stage, pick } = await open(page, 'mobile/ticket-pass'));
  await pick('오프라인');
  await expect(stage.locator('.sv-stub')).toBeVisible();
  await expect(stage.locator('.ex-notice')).toContainText('이 기기에 저장돼');
});

test('read-only editors cannot be changed', async ({ page }) => {
  let { stage, pick } = await open(page, 'web/block-editor');
  await pick('읽기 전용');
  for (const box of await stage.locator('textarea').all()) await expect(box).not.toBeEditable();
  await expect(stage.getByRole('button', { name: /블록/ })).toHaveCount(0);
  ({ stage, pick } = await open(page, 'web/rich-text-editor'));
  await pick('읽기 전용');
  await expect(stage.getByRole('textbox', { name: '내용' })).toHaveAttribute('contenteditable', 'false');
  await expect(stage.getByRole('toolbar')).toHaveCount(0);
  await page.goto('#/macos/text-field');
  await expect(page.locator('.stage').getByLabel('회원 번호')).toHaveAttribute('readonly', '');
});

test('search, folders, avatars and quests show their own state', async ({ page }) => {
  let { stage, pick } = await open(page, 'web/search-field');
  await pick('로딩');
  await expect(stage.getByText('찾는 중…')).toBeVisible();
  ({ stage, pick } = await open(page, 'web/tree-view'));
  await pick('로딩');
  await expect(stage.getByRole('treeitem', { name: /개발/ })).toHaveAttribute('aria-busy', 'true');
  await expect(stage.getByText('API 문서')).toHaveCount(0);
  await pick('정상');
  await expect(stage.getByText('API 문서')).toBeVisible();
  ({ stage, pick } = await open(page, 'web/avatar'));
  await pick('로딩');
  await expect(stage.getByRole('img', { name: /사진 불러오는 중/ }).first()).toBeVisible();
  ({ stage, pick } = await open(page, 'web/quest-tracker'));
  await pick('실패');
  await stage.getByRole('button', { name: '다시 도전' }).click();
  await expect(stage.getByText('0/5')).toBeVisible();
  ({ stage, pick } = await open(page, 'web/command-palette'));
  await pick('로딩');
  await expect(stage.getByRole('dialog').locator('.ex-bones')).toBeVisible();
});

test('token field rejects duplicates and keeps the text', async ({ page }) => {
  await page.goto('#/macos/token-field');
  const box = page.locator('.stage').getByLabel('태그', { exact: true });
  await box.fill('모바일');
  await box.press('Enter');
  await expect(box).toHaveValue('모바일');
  await expect(box).toHaveAttribute('aria-invalid', 'true');
  await expect(page.locator('.stage').getByText('"모바일" 태그는 이미 있어요.')).toBeVisible();
});
