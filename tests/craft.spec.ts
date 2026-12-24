import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** WSDS 1.13.0 병원·육아·제작·개발자 도구 32종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const IDS = 'clinic-finder doctor-picker symptom-intake visit-checkin visit-summary prescription test-results vaccine-record baby-log growth-chart milestone-list pickup-plan chore-board allowance-jar screen-time school-notice track-editor waveform-trimmer mixer-strip step-sequencer piano-roll subtitle-editor color-grade export-queue log-viewer diff-review pipeline-run deploy-panel api-tester json-viewer error-group feature-flag'.split(' ');

test('the clinic finder keeps only places open now and says when nothing is', async ({ page }) => {
  const s = await open(page, 'clinic-finder');
  await s.getByRole('button', { name: '지금 갈 수 있는 곳만' }).click();
  await expect(s.getByRole('article')).toHaveCount(2);
  await s.getByRole('button', { name: '치과', exact: true }).click();
  await expect(s.getByText('지금 갈 수 있는 치과가 없어요')).toBeVisible();
  await s.getByRole('button', { name: '닫힌 곳도 보기' }).click();
  await expect(s.getByRole('article')).toHaveCount(1);
});

test('changing the doctor drops a time that no longer works, and a taken time is explained', async ({ page }) => {
  const s = await open(page, 'doctor-picker');
  await expect(s.getByRole('radio', { name: /박구름/ })).toBeDisabled();
  await s.getByRole('radio', { name: '내일 오전 11시' }).check({ force: true });
  await s.getByRole('radio', { name: /이바다/ }).check();
  await expect(s.getByText('이바다 의사는 내일 오전 11시에 볼 수 없어요. 때를 다시 골라 주세요.')).toBeVisible();
  await s.getByRole('radio', { name: /김하늘/ }).check();
  await s.getByRole('radio', { name: '내일 오전 11시' }).check({ force: true });
  await s.getByRole('button', { name: '내일 오전 11시, 김하늘 의사로 예약' }).click();
  await expect(s.getByText(/방금 다른 분이/)).toBeVisible();
  await s.getByRole('radio', { name: '내일 오전 10시', exact: true }).check({ force: true });
  await s.getByRole('button', { name: /로 예약$/ }).click();
  await expect(s.getByRole('heading', { name: '내일 오전 10시에 만나요' })).toBeFocused();
});

test('an urgent symptom stops the form and shows what to do now', async ({ page }) => {
  const s = await open(page, 'symptom-intake');
  await s.getByLabel('목', { exact: true }).check();
  await s.getByRole('button', { name: '다음' }).click();
  await expect(s.getByRole('heading', { name: '언제부터 아팠나요?' })).toBeFocused();
  await s.getByRole('button', { name: '건너뛰기' }).click();
  await expect(s.getByRole('slider')).toHaveAttribute('aria-valuetext', '아직 고르지 않음');
  await s.getByRole('slider').press('ArrowRight');
  await s.getByRole('button', { name: '다음' }).click();
  await s.getByLabel('숨쉬기 어려워요').check();
  await expect(s.getByRole('alert')).toContainText('지금 바로 도움을 받으세요');
  await expect(s.getByRole('button', { name: '다음' })).toBeDisabled();
  await s.getByLabel('숨쉬기 어려워요').uncheck();
  await s.getByRole('button', { name: '건너뛰기' }).click();
  await s.getByRole('button', { name: '건너뛰기' }).click();
  await expect(s.getByText('답하지 않음')).toHaveCount(3);
  await s.getByRole('button', { name: '의사에게 보내기' }).click();
  await expect(s.getByRole('heading', { name: '보냈어요' })).toBeFocused();
});

test('arrival is told only by the person and the call shows where to go', async ({ page }) => {
  const s = await open(page, 'visit-checkin');
  await s.getByRole('button', { name: '도착했어요' }).click();
  await expect(s.getByRole('heading', { name: '앞에 3명 있어요' })).toBeFocused();
  await s.getByRole('button', { name: /한 명 들어갔다고/ }).click();
  await s.getByRole('button', { name: /한 명 들어갔다고/ }).click();
  await s.getByRole('button', { name: /내 차례라고/ }).click();
  await expect(s.getByRole('heading', { name: '2층 3번 진료실로 오세요' })).toBeFocused();
});

test('the visit summary marks simplified words and lists what will be shared', async ({ page }) => {
  const s = await open(page, 'visit-summary');
  await expect(s.getByText('앱이 쉽게 고친 글')).toBeVisible();
  await expect(s.getByText(/소금과 설탕이 든 물/)).toBeHidden();
  await s.getByRole('button', { name: '경구 수액' }).click();
  await expect(s.getByText(/소금과 설탕이 든 물/)).toBeVisible();
  await s.getByRole('button', { name: '의사가 쓴 글 보기' }).click();
  await expect(s.getByText('의사가 쓴 글', { exact: true })).toBeVisible();
  await s.getByRole('button', { name: '가족과 나누기' }).click();
  await expect(s.getByText(/들은 내용과 물어볼 것은 빼요/)).toBeVisible();
});

test('a prescription leads with its last day and stops when it has passed', async ({ page }) => {
  const s = await open(page, 'prescription');
  await expect(s.getByText('12월 26일까지 약국에 가세요')).toBeVisible();
  await s.getByLabel(/날이 지났다고/).check();
  await expect(s.getByRole('button', { name: '약국 찾기' })).toHaveCount(0);
  await expect(s.getByRole('button', { name: '병원에 전화' })).toBeVisible();
});

test('test results say how far from the range and work as a table', async ({ page }) => {
  const s = await open(page, 'test-results');
  await expect(s.getByRole('img', { name: '혈색소 11.2, 기준 12에서 16, 기준보다 0.8 낮아요' })).toBeVisible();
  await expect(s.getByText('목표 안이에요')).toBeVisible();
  await s.getByRole('button', { name: '표로 보기' }).click();
  await expect(s.getByRole('row')).toHaveCount(5);
});

test('a vaccine written by hand is marked and can be undone', async ({ page }) => {
  const s = await open(page, 'vaccine-record');
  await s.getByRole('button', { name: '맞았다고 적기' }).click();
  await expect(s.getByText(/직접 적음/)).toBeVisible();
  await s.getByRole('button', { name: '되돌리기' }).click();
  await expect(s.getByText(/직접 적음/)).toHaveCount(0);
});

test('the baby log writes in one press, undoes, and changes the amount', async ({ page }) => {
  const s = await open(page, 'baby-log');
  await s.getByRole('button', { name: /^먹기 적기/ }).click();
  await expect(s.getByRole('listitem')).toHaveCount(4);
  await s.getByRole('button', { name: '되돌리기' }).click();
  await expect(s.getByRole('listitem')).toHaveCount(3);
  await s.getByRole('button', { name: '10ml 늘리기' }).click();
  await expect(s.getByText('먹기 · 130ml')).toBeVisible();
  await s.getByRole('button', { name: /^잠 적기/ }).click();
  await expect(s.getByRole('button', { name: /^잠 끝내기/ })).toBeVisible();
});

test('the growth chart moves by arrow keys and has a table', async ({ page }) => {
  const s = await open(page, 'growth-chart');
  await s.getByRole('button', { name: '18달, 81.2cm' }).focus();
  await page.keyboard.press('ArrowLeft');
  await expect(s.getByRole('button', { name: '15달, 78.6cm' })).toBeFocused();
  await expect(s.getByText(/작은 쪽부터 44번째쯤/)).toBeVisible();
  await s.getByRole('button', { name: '몸무게' }).click();
  await s.getByRole('button', { name: '표로 보기' }).click();
  await expect(s.getByRole('cell', { name: '10.8kg' })).toBeVisible();
});

test('milestones never score and collect questions', async ({ page }) => {
  const s = await open(page, 'milestone-list');
  await expect(s.getByText(/%|점수/)).toHaveCount(0);
  await s.getByRole('group', { name: /손으로 가리켜요/ }).getByLabel('아직이에요').check();
  await s.getByRole('button', { name: '진료 때 물어보기' }).click();
  await expect(s.getByText(/2개는 아직 답하지 않았어요.*물어볼 것 1개/)).toBeVisible();
});

test('a pickup swap stays mine until the other person accepts', async ({ page }) => {
  const s = await open(page, 'pickup-plan');
  await s.getByRole('button', { name: '할머니' }).click();
  await expect(s.getByText(/갈 사람이 없어요/)).toHaveCount(0);
  await s.getByRole('button', { name: '금요일 바꿔 달라고 하기' }).click();
  await expect(s.getByText('바다에게 부탁했어요. 받을 때까지는 내가 가요.')).toBeVisible();
  await s.getByRole('button', { name: /받았다고 치기/ }).click();
  await expect(s.getByText('바다가 받음')).toBeVisible();
});

test('chores move with their minutes and a child task waits for a check', async ({ page }) => {
  const s = await open(page, 'chore-board');
  await s.getByRole('button', { name: '설거지를 바다에게 넘기기' }).click();
  await expect(s.getByText('모두 35분', { exact: true })).toBeVisible();
  await s.getByLabel(/장난감 치우기/).check();
  await expect(s.getByText(/어른이 볼 차례예요/)).toBeVisible();
  await s.getByRole('button', { name: '봤어요' }).click();
  await expect(s.getByText(/어른이 확인했어요/)).toBeVisible();
});

test('the allowance cannot move more than there is and says what is missing', async ({ page }) => {
  const s = await open(page, 'allowance-jar');
  await s.getByLabel(/모을 돈으로 옮기기/).fill('9000');
  await s.getByRole('button', { name: '옮기기' }).click();
  await expect(s.getByRole('alert')).toHaveText('5,000원이 모자라요. 쓸 돈은 4,000원이에요.');
  await s.getByLabel(/모을 돈으로 옮기기/).fill('3500');
  await s.getByRole('button', { name: '옮기기' }).click();
  await expect(s.getByText('다 모았어요!')).toBeVisible();
  await s.getByRole('button', { name: '사도 되는지 물어보기' }).click();
  await expect(s.getByText('답을 기다려요. 돈은 그대로 있어요.')).toBeVisible();
});

test('screen time warns first, keeps calls, and gives a reason for no', async ({ page }) => {
  const s = await open(page, 'screen-time');
  await s.getByRole('button', { name: /5분 남았다고/ }).click();
  await expect(s.getByRole('alert')).toContainText('곧 끝나요');
  await s.getByRole('button', { name: /다 썼다고/ }).click();
  await expect(s.getByRole('button', { name: '전화' })).toBeEnabled();
  await s.getByRole('button', { name: /15분 더/ }).click();
  await s.getByLabel('숙제를 하고 있어요').check();
  await s.getByRole('button', { name: '물어보기' }).click();
  await s.getByRole('button', { name: /안 된다고/ }).click();
  await expect(s.getByText(/까닭: 잘 시간이/)).toBeVisible();
});

test('a school notice puts the answer and its last day first', async ({ page }) => {
  const s = await open(page, 'school-notice');
  await expect(s.getByText(/비가 오면 1월 15일/)).toBeHidden();
  await s.getByLabel('참가해요').check();
  await s.getByRole('button', { name: '답 보내기' }).click();
  await expect(s.getByText('참가로 답했어요')).toBeVisible();
  await s.getByRole('button', { name: '원래 글 보기' }).click();
  await expect(s.getByText(/비가 오면 1월 15일/)).toBeVisible();
});

test('clips move by key, button and drag, refuse to overlap, and undo', async ({ page }) => {
  const s = await open(page, 'track-editor');
  const clip = s.getByRole('button', { name: /^설명, / });
  await clip.focus();
  await page.keyboard.press('Shift+ArrowRight');
  await expect(clip).toHaveAccessibleName('설명, 9.0초에서 18.0초까지');
  await s.getByRole('button', { name: '되돌리기' }).click();
  await expect(clip).toHaveAccessibleName('설명, 8.0초에서 17.0초까지');
  for (let i = 0; i < 5; i += 1) await s.getByRole('button', { name: '0.5초 이르게' }).click();
  await expect(s.getByText('인사와 겹쳐서 옮기지 않았어요.')).toBeVisible();
  const box = (await clip.boundingBox())!;
  await page.mouse.move(box.x + 40, box.y + 20);
  await page.mouse.down();
  await page.mouse.move(box.x + 110, box.y + 20, { steps: 5 });
  await page.mouse.up();
  await expect(clip).not.toHaveAccessibleName(/^설명, 6\.0초/);
  await s.getByRole('slider', { name: '재생 머리' }).fill('12');
  await s.getByRole('button', { name: '자르기' }).click();
  await expect(s.getByRole('button', { name: /^설명 뒤, 12\.0초/ })).toBeVisible();
});

test('trimming never crosses and takes typed seconds', async ({ page }) => {
  const s = await open(page, 'waveform-trimmer');
  await s.getByRole('button', { name: '소리 없는 앞뒤 찾기' }).click();
  await expect(s.getByText('9.8초 남아요')).toBeVisible();
  await s.getByLabel('처음 (초)').fill('11.9');
  await s.getByLabel('처음 (초)').press('Enter');
  await expect(s.getByText('1.0초 남아요')).toBeVisible();
  await expect(s.getByText('1초보다 짧게 자를 수 없어요.')).toBeVisible();
});

test('clipping stays written until handled and solo explains silence', async ({ page }) => {
  const s = await open(page, 'mixer-strip');
  await s.getByRole('slider', { name: '목소리 크기' }).fill('8');
  await s.getByRole('slider', { name: '목소리 크기' }).fill('0');
  await expect(s.getByRole('alert')).toContainText('소리가 넘쳤어요');
  await s.getByRole('button', { name: '넘치지 않게 줄이기' }).click();
  await expect(s.getByRole('alert')).toHaveCount(0);
  await s.getByRole('button', { name: '배경 음악만 듣기' }).click();
  await expect(s.getByText('배경 음악만 듣는 중이라 안 들려요')).toHaveCount(2);
});

test('the sequencer is one tab stop per grid and moves by arrows', async ({ page }) => {
  const s = await open(page, 'step-sequencer');
  await s.getByRole('button', { name: '큰북, 1번째 칸' }).focus();
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowRight');
  const cell = s.getByRole('button', { name: '작은북, 2번째 칸' });
  await expect(cell).toBeFocused();
  await page.keyboard.press('Space');
  await expect(cell).toHaveAttribute('aria-pressed', 'true');
  await s.getByRole('button', { name: '작은북 줄 비우기' }).click();
  await expect(cell).toHaveAttribute('aria-pressed', 'false');
  await s.getByRole('button', { name: '되돌리기' }).click();
  await expect(cell).toHaveAttribute('aria-pressed', 'true');
});

test('a note moves by keys and is written in words', async ({ page }) => {
  const s = await open(page, 'piano-roll');
  await s.getByRole('button', { name: '솔 4, 3번째 박, 두 박' }).focus();
  await page.keyboard.press('ArrowUp');
  await expect(s.getByRole('button', { name: '라 4, 3번째 박, 두 박' })).toBeFocused();
  await s.getByRole('button', { name: '길게' }).click();
  await expect(s.getByText('그 자리에 같은 음이 있어서 옮기지 않았어요.')).toBeVisible();
  await s.getByRole('button', { name: '솔 음 넣기' }).click();
  await expect(s.getByRole('button', { name: '솔 4, 1번째 박, 한 박' })).toBeFocused();
});

test('a fast subtitle gets a fix and dictated lines must be checked', async ({ page }) => {
  const s = await open(page, 'subtitle-editor');
  await expect(s.getByText(/1초에 15.4자라 빨라요/)).toBeVisible();
  await s.getByRole('button', { name: '4.6초까지 늘리기' }).click();
  await s.getByRole('button', { name: '두 줄로 나누기' }).click();
  await expect(s.getByText('모든 줄이 읽기 좋아요')).toBeVisible();
  await expect(s.getByRole('button', { name: '자막 내보내기' })).toBeDisabled();
  await expect(s.getByText('받아쓴 2줄을 확인해 주세요.')).toBeVisible();
  await s.getByRole('button', { name: '2번째 줄 확인함' }).click();
  await s.getByRole('button', { name: '3번째 줄 확인함' }).click();
  await expect(s.getByRole('button', { name: '자막 내보내기' })).toBeEnabled();
});

test('a look moves the sliders and each value goes back alone', async ({ page }) => {
  const s = await open(page, 'color-grade');
  await s.getByRole('button', { name: '해 질 녘' }).click();
  await expect(s.getByRole('slider', { name: '따뜻함' })).toHaveValue('40');
  await s.getByRole('button', { name: '따뜻함 처음 값으로' }).click();
  await expect(s.getByRole('slider', { name: '따뜻함' })).toHaveValue('0');
  await expect(s.getByRole('slider', { name: '또렷함' })).toHaveValue('10');
  await s.getByRole('button', { name: '처음과 견주기' }).click();
  await expect(s.getByRole('img', { name: /처음 색/ })).toBeVisible();
});

test('exports wait in line and a failed one can go on', async ({ page }) => {
  const s = await open(page, 'export-queue');
  await s.getByRole('button', { name: '내보내기', exact: true }).click();
  await expect(s.getByRole('progressbar', { name: '바다 이야기 · 긴 영상' })).toBeVisible();
  await s.getByRole('button', { name: /파일 이어 주고/ }).click();
  await expect(s.getByText('기다리는 중')).toBeVisible();
  await s.getByRole('button', { name: '바다 이야기 · 긴 영상 멈추기' }).click();
  await expect(s.getByRole('progressbar', { name: '바다 이야기 · 소리만' })).toBeVisible();
});

test('the log hides secrets, stops following when read, and counts new lines', async ({ page }) => {
  const s = await open(page, 'log-viewer');
  await s.getByRole('button', { name: /결제 서버에 물어봐요/ }).click();
  await expect(s.getByText(/token=•••••• \(가린 값\)/)).toBeVisible();
  await expect(s.getByRole('button', { name: '따라가기' })).toHaveAttribute('aria-pressed', 'false');
  await expect(s.getByRole('button', { name: /새 기록 \d+개 보기/ })).toBeVisible({ timeout: 8000 });
  await s.getByRole('button', { name: /^오류 1/ }).click();
  await expect(s.getByRole('region', { name: '기록' }).getByRole('listitem')).toHaveCount(1);
  await s.getByLabel('상태', { exact: true }).selectOption({ label: '오프라인' });
  await expect(s.getByText(/연결이 끊겼어요/)).toBeVisible();
});

test('a review names added lines and warns about open comments', async ({ page }) => {
  const s = await open(page, 'diff-review');
  await s.getByRole('button', { name: '13번째 줄에 말 남기기' }).click();
  await expect(s.getByLabel('13번째 줄에 남길 말')).toBeFocused();
  await page.keyboard.type('이름을 바꿔 주세요');
  await s.getByRole('button', { name: '남기기', exact: true }).click();
  await s.getByRole('button', { name: '통과', exact: true }).click();
  await expect(s.getByRole('alert')).toContainText('풀지 않은 말이 2개');
  await expect(s.getByRole('row', { name: /더한 줄/ })).toHaveCount(2);
});

test('a failed run says why, and a second pass is not hidden', async ({ page }) => {
  const s = await open(page, 'pipeline-run');
  await expect(s.getByRole('heading', { name: '시험에서 실패했어요' })).toBeVisible();
  await expect(s.getByText(/4개 가운데 2개 통과/)).toBeVisible();
  await s.getByRole('button', { name: '실패한 것부터 다시' }).click();
  await expect(s.getByRole('heading', { name: '모두 통과했어요' })).toBeVisible({ timeout: 8000 });
  await expect(s.getByText('두 번째에 통과했어요')).toBeVisible();
});

test('going live asks once, grows in steps, and can go back by name', async ({ page }) => {
  const s = await open(page, 'deploy-panel');
  await s.getByRole('button', { name: '2.5.0판 올리기' }).click();
  await expect(s.getByRole('heading', { name: /올릴까요/ })).toBeFocused();
  await s.getByRole('button', { name: '실제 서비스 10%에 올리기' }).click();
  await expect(s.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '10');
  await s.getByRole('button', { name: '50%로 늘리기' }).click();
  await s.getByRole('button', { name: '2.4.1판으로 되돌리기' }).click();
  await expect(s.getByRole('progressbar')).toHaveCount(0);
});

test('a request explains its answer and asks before changing the live service', async ({ page }) => {
  const s = await open(page, 'api-tester');
  await s.getByLabel('주소').fill('orders');
  await s.getByRole('button', { name: '보내기' }).click();
  await expect(s.getByLabel('주소')).toBeFocused();
  await s.getByLabel('주소').fill('/orders/7');
  await s.getByRole('button', { name: '보내기' }).click();
  await expect(s.getByText('404 찾는 것이 없어요', { exact: true })).toBeVisible();
  await s.getByLabel('방법').selectOption('DELETE');
  await s.getByLabel('곳', { exact: true }).selectOption('실제 서비스');
  await s.getByRole('button', { name: '보내기' }).click();
  await expect(s.getByText('실제 서비스의 자료를 바꿔요')).toBeVisible();
});

test('the JSON tree opens by keys, finds hidden values and tells text from numbers', async ({ page }) => {
  const s = await open(page, 'json-viewer');
  await expect(s.getByRole('treeitem', { name: 'id, 숫자 1042' })).toBeVisible();
  await expect(s.getByRole('treeitem', { name: 'code, 글 1042' })).toContainText('"1042"');
  await s.getByLabel('이름이나 값 찾기').fill('price');
  await s.getByRole('button', { name: '다음' }).click();
  await expect(s.getByText('지금 자리: items[0].price')).toBeVisible();
  await s.getByRole('treeitem', { name: /^items/ }).click();
  await page.keyboard.press('ArrowUp');
  await expect(s.getByRole('treeitem', { name: /^city/ })).toBeFocused();
});

test('errors are ordered by people, with returned ones first', async ({ page }) => {
  const s = await open(page, 'error-group');
  await expect(s.getByRole('article').first()).toContainText('다시 나타남');
  await expect(s.getByRole('article').nth(1)).toContainText('128명');
  await s.getByRole('button', { name: '장바구니 값이 비어 있어요 풀었어요' }).click();
  await expect(s.getByRole('article')).toHaveCount(2);
  await s.getByRole('button', { name: '되돌리기' }).click();
  await expect(s.getByRole('article')).toHaveCount(3);
});

test('a flag asks with a head count to grow and turns off at once', async ({ page }) => {
  const s = await open(page, 'feature-flag');
  await s.getByRole('slider').fill('50');
  await expect(s.getByText('약 4,800명이 달라져요')).toBeVisible();
  await s.getByRole('button', { name: '실제 서비스를 50%로 바꾸기' }).click();
  await expect(s.getByText('50%, 약 6,000명에게 켜짐')).toBeVisible();
  await s.getByRole('button', { name: '바로 끄기' }).click();
  await expect(s.getByText('실제 서비스에서 바로 껐어요.')).toBeVisible();
  await s.getByRole('button', { name: '50%로 되돌리기' }).click();
  await expect(s.getByText('50%, 약 6,000명에게 켜짐')).toBeVisible();
});

test('the thirty-two fit a small phone', async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 360, height: 780 });
  for (const id of IDS) {
    const s = await open(page, id, 'mobile');
    const wide = await s.evaluate((el) => [...el.querySelectorAll('*')].filter((n) => !n.closest('.cr-scroll') && !n.classList.contains('wc-visually-hidden') && n.scrollWidth > n.clientWidth + 1 && getComputedStyle(n).overflowX !== 'visible' && n.clientWidth > 1).map((n) => n.className));
    expect(wide, id).toEqual([]);
  }
});

test('every sample state opens and comes back to normal', async ({ page }) => {
  test.setTimeout(120_000);
  let seen = 0;
  for (const id of IDS.filter((i) => i !== 'log-viewer')) {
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
