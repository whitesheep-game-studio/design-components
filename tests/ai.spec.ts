import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** WSDS 1.6.0 AI 기능 16종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};

test('example request fills the box, sending turns into stopping', async ({ page }) => {
  const s = await open(page, 'prompt-input');
  await expect(s.getByRole('button', { name: '보내기' })).toBeDisabled();
  await s.getByRole('button', { name: '이 글을 세 줄로 줄여 줘' }).click();
  const box = s.getByLabel('AI에게 요청');
  await expect(box).toBeFocused();
  await expect(box).toHaveValue('이 글을 세 줄로 줄여 줘');
  await page.keyboard.press('Shift+Enter');
  await expect(box).toHaveValue('이 글을 세 줄로 줄여 줘\n');
  await page.keyboard.press('Enter');
  await expect(box).toHaveValue('');
  await s.getByRole('button', { name: '멈추기' }).click();
  await expect(s.getByRole('status')).toHaveText('멈췄어요. 나온 데까지 남겨 두었어요.');
});

test('enter while composing Hangul does not send, too long is explained', async ({ page }) => {
  const s = await open(page, 'prompt-input');
  const box = s.getByLabel('AI에게 요청');
  await box.fill('안녕');
  await box.dispatchEvent('keydown', { key: 'Enter', isComposing: true, bubbles: true });
  await expect(box).toHaveValue('안녕');
  await box.fill('가'.repeat(203));
  await expect(s.getByText('3자 줄여 주세요.')).toBeVisible();
  await expect(s.getByRole('button', { name: '보내기' })).toBeDisabled();
});

test('stopping keeps the text, making again keeps the first answer', async ({ page }) => {
  const s = await open(page, 'ai-response');
  await s.getByRole('button', { name: '다시 만들기' }).click();
  await expect(s.getByText('1월 12일에')).toBeVisible();
  await s.getByRole('button', { name: '멈추기' }).click();
  await expect(s.getByText('여기까지 만들었어요.')).toBeVisible();
  await expect(s.getByText('1월 12일에')).toBeVisible();
  await s.getByRole('button', { name: '이어 쓰기' }).click();
  await expect(s.getByRole('status')).toHaveText('답이 끝났어요.');
  await s.getByRole('button', { name: '앞 답' }).click();
  await expect(s.getByText('회의에서 정한 것은 세 가지예요.')).toBeVisible();
});

test('citation number opens the quote and Escape returns to it', async ({ page }) => {
  const s = await open(page, 'source-citation');
  const two = s.getByRole('button', { name: '출처 2, 경비 처리 안내' });
  await two.click();
  await expect(s.getByText('영수증은 돌아온 날부터 7일 안에 올려 주세요.')).toBeVisible();
  await s.getByRole('button', { name: '출처 닫기' }).focus();
  await page.keyboard.press('Escape');
  await expect(two).toBeFocused();
  await expect(two).toHaveAttribute('aria-expanded', 'false');
  await expect(s.getByText('근거 없음')).toBeVisible();
});

test('thinking can be skipped to the answer', async ({ page }) => {
  const s = await open(page, 'reasoning-trace');
  await s.getByRole('button', { name: '다시 생각하기' }).click();
  await s.getByRole('button', { name: '바로 답 받기' }).click();
  await expect(s.getByText('과정을 줄이고 답했어요')).toBeVisible();
  await expect(s.getByRole('status')).toHaveText('답이 준비됐어요.');
});

test('feedback says what is sent and the reason can be skipped', async ({ page }) => {
  const s = await open(page, 'answer-feedback');
  const down = s.getByRole('button', { name: '아쉬워요' });
  await down.click();
  await expect(s.getByText('대화는 보내지 않아요.')).toBeVisible();
  await s.getByLabel('이 대화도 함께 보내기').check();
  await expect(s.getByText('이 답과 바로 앞 요청 하나를 보내요.')).toBeVisible();
  await s.getByRole('button', { name: '건너뛰기' }).click();
  await expect(down).toBeFocused();
  await expect(down).toHaveAttribute('aria-pressed', 'true');
});

test('label changes when a person edits and can go back', async ({ page }) => {
  const s = await open(page, 'ai-label');
  await s.getByRole('button', { name: 'AI 생성, 설명 보기' }).click();
  await expect(s.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(s.getByRole('button', { name: 'AI 생성, 설명 보기' })).toBeFocused();
  await s.getByLabel('소개 글').fill('내가 쓴 글');
  await expect(s.getByText('사람이 고침')).toBeVisible();
  await s.getByRole('button', { name: 'AI 글로' }).click();
  await expect(s.getByLabel('소개 글')).toHaveValue(/겨울 바다/);
});

test('rewriting leaves the original until accepted and undoes in one step', async ({ page }) => {
  const s = await open(page, 'inline-rewrite');
  await s.getByRole('button', { name: '정중하게' }).click();
  await expect(s.getByText(/3시에서 오후 3시로/)).toBeVisible();
  await expect(s.locator('mark')).toHaveText(/옮겨야 할 것 같습니다/);
  await s.getByRole('button', { name: '받기' }).click();
  await expect(s.getByText(/양해 부탁드립니다/)).toBeVisible();
  await s.getByRole('button', { name: '되돌리기' }).click();
  await expect(s.locator('mark')).toHaveText(/옮겨야 할 것 같습니다/);
});

test('stopping image making keeps finished pictures', async ({ page }) => {
  const s = await open(page, 'image-generator');
  await s.getByRole('button', { name: '만들기', exact: true }).click();
  await expect(s.getByRole('button', { name: '그림 1, 눈 오는 마을' })).toBeVisible();
  await s.getByRole('button', { name: '멈추기' }).click();
  await expect(s.getByRole('status')).toHaveText(/만든 \d장은 남겨 두었어요/);
  await s.getByRole('button', { name: '저장' }).click();
  await expect(s.getByRole('status')).toHaveText(/AI 생성 표시도 함께/);
});

test('a model is downloaded only after asking, then chosen', async ({ page }) => {
  const s = await open(page, 'model-picker');
  await expect(s.getByRole('radio', { name: /자동/ })).toBeChecked();
  await expect(s.getByRole('radio', { name: /그림 읽는/ })).toBeDisabled();
  await s.getByRole('button', { name: '꼼꼼한 모델 받기, 2.1GB' }).click();
  await expect(s.getByRole('radio', { name: /꼼꼼한/ })).toBeChecked();
});

test('nothing is sent until allowed and declining keeps talking', async ({ page }) => {
  const s = await open(page, 'tool-approval');
  await expect(s.getByText('minji@example.com')).toBeVisible();
  await s.getByRole('button', { name: '내용 고치기' }).click();
  await s.getByLabel('메일 내용').fill('금요일이에요.');
  await s.getByRole('button', { name: '메일 보내기 허락' }).click();
  await expect(s.getByRole('status')).toHaveText('민지에게 메일을 보냈어요.');
  await expect(s.getByText('금요일이에요.')).toBeVisible();
  await page.reload();
  await s.getByRole('button', { name: '거절' }).click();
  await expect(s.getByText('보내지 않았어요', { exact: true })).toBeVisible();
});

test('usage tells when it fills again and what still works', async ({ page }) => {
  const s = await open(page, 'usage-meter');
  const make = s.getByRole('button', { name: /그림 4장/ });
  await make.click();
  await make.click();
  await expect(make).toBeDisabled();
  await expect(s.getByRole('meter', { name: '오늘 쓴 양' })).toHaveAttribute('aria-valuetext', '오늘 40번 가운데 40번');
  await expect(s.getByText(/계속할 수 있어요/)).toBeVisible();
});

test('agent stops to ask, can skip, and undoes everything', async ({ page }) => {
  const s = await open(page, 'agent-tasks');
  await s.getByRole('button', { name: '건너뛰기' }).click();
  await expect(s.getByText('건너뜀')).toBeVisible();
  await expect(s.getByText('폴더 4개로 나눴어요. 지운 파일은 없어요.')).toBeVisible();
  await s.getByRole('button', { name: '모두 되돌리기' }).click();
  await expect(s.getByRole('region', { name: '한 일' }).getByText('모두 되돌렸어요')).toBeVisible();
});

test('conversations are renamed, deleted and brought back', async ({ page }) => {
  const s = await open(page, 'conversation-history');
  await s.getByRole('button', { name: '영어 메일 다듬기 메뉴' }).click();
  await s.getByRole('button', { name: '이름 바꾸기' }).click();
  await s.getByLabel('대화 이름').fill('감사 메일');
  await page.keyboard.press('Enter');
  await s.getByRole('button', { name: '감사 메일 메뉴' }).click();
  await s.getByRole('button', { name: '지우기' }).click();
  await expect(s.getByRole('button', { name: '되돌리기' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(s.getByRole('button', { name: '감사 메일', exact: true })).toBeVisible();
});

test('voice mode writes its state and can be interrupted', async ({ page }) => {
  const s = await open(page, 'voice-mode');
  await s.getByRole('button', { name: '마이크 켜고 시작' }).click();
  await s.getByRole('button', { name: '음소거' }).click();
  await expect(s.getByRole('status')).toHaveText('음소거, 듣지 않아요');
  await s.getByRole('button', { name: '음소거' }).click();
  await expect(s.getByRole('status')).toHaveText('말하고 있어요');
  await expect(s.getByText(/과학관이나 도서관/)).toBeVisible();
  await s.getByRole('button', { name: '끼어들기' }).click();
  await expect(s.getByRole('status')).toHaveText('듣고 있어요');
});

test('context starts empty and explains when it is too big', async ({ page }) => {
  const s = await open(page, 'context-picker');
  await expect(s.getByRole('button', { name: '이 자료로 묻기' })).toBeDisabled();
  await expect(s.getByRole('checkbox', { name: /연봉표/ })).toBeDisabled();
  await s.getByRole('checkbox', { name: /지난해 보고서/ }).check();
  await s.getByRole('checkbox', { name: /행사 예산/ }).check();
  await s.getByRole('checkbox', { name: /12월 회의록/ }).check();
  await expect(s.getByText('12쪽 줄여 주세요', { exact: true })).toBeVisible();
  await s.getByRole('button', { name: '12월 회의록 빼기' }).click();
  await expect(s.getByRole('button', { name: '이 자료로 묻기' })).toBeEnabled();
});

test('one memory undoes, clearing all asks once', async ({ page }) => {
  const s = await open(page, 'ai-memory');
  await s.getByRole('button', { name: '일본어를 배우고 있어요 지우기' }).click();
  await s.getByRole('button', { name: '되돌리기' }).click();
  await expect(s.getByRole('listitem')).toHaveCount(3);
  await s.getByRole('button', { name: '모두 지우기' }).click();
  await expect(s.getByRole('button', { name: '그대로 두기' })).toBeFocused();
  await s.getByRole('button', { name: '모두 지우기' }).click();
  await expect(s.getByText('기억한 것이 없어요.')).toBeVisible();
});
