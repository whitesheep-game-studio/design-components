import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 법률·이사·경조사·언어 32종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'contract-reader clause-check contract-fill sign-order legal-deadline evidence-log demand-letter legal-help moving-planner box-labels address-change room-condition repair-request quote-compare work-schedule material-calculator invitation-card guest-list table-plan gift-ledger obituary-notice wedding-budget ceremony-order thanks-notes word-entry say-along sentence-builder role-play grammar-note listen-lines course-map phrasebook'.split(' ');

test('the contract keeps the original beside the plain words', async ({ page }) => {
  const s = await open(page, 'contract-reader');
  await s.getByRole('button', { name: '물어볼 것만' }).click();
  await expect(s.getByRole('heading', { level: 4 })).toHaveCount(2);
  await s.getByRole('button', { name: '고치는 돈 원문' }).click();
  await expect(s.getByText('제3조 임대차 기간 중')).toBeVisible();
  await s.getByRole('button', { name: '고치는 돈 질문에 담기' }).click();
  await expect(s.getByText('서명하기 전에 물어볼 것 1개')).toBeVisible();
});

test('missing clauses come first and a full contract is not called good', async ({ page }) => {
  const s = await open(page, 'clause-check');
  await expect(s.getByRole('listitem').first()).toContainText('언제까지');
  await s.getByRole('button', { name: '집 빌리기' }).click();
  await expect(s.getByRole('heading', { name: '서명 전에 물어볼 것 1개' })).toBeVisible();
  await state(page, '다 있음');
  await expect(s.getByText('적힌 내용이 괜찮은지는 직접 읽어 보세요')).toBeVisible();
});

test('the promise fills in, writes money in words and stops at an empty box', async ({ page }) => {
  const s = await open(page, 'contract-fill');
  await s.getByRole('button', { name: '다 썼어요' }).click();
  await expect(s.getByLabel('무엇을 빌려주나요?')).toBeFocused();
  await s.getByLabel('무엇을 빌려주나요?').fill('카메라');
  await s.getByLabel('맡기는 돈').fill('1050000');
  await expect(s.getByText('금 일백오만원(1,050,000원)')).toBeVisible();
  await expect(s.getByText('카메라를 빌려준다')).toBeVisible();
  await s.getByLabel('돌려줄 날').fill('2026-12-20');
  await s.getByRole('button', { name: '다 썼어요' }).click();
  await expect(s.getByText('오늘보다 뒤의 날을 골라 주세요')).toBeVisible();
  await s.getByLabel('돌려줄 날').fill('2027-01-10');
  await s.getByRole('button', { name: '다 썼어요' }).click();
  await expect(s.getByRole('heading', { name: '이 글로 약속할까요?' })).toBeFocused();
});

test('signing needs reading, and a changed text throws old signatures away', async ({ page }) => {
  const s = await open(page, 'sign-order');
  await expect(s.getByRole('button', { name: '서명하기' })).toBeDisabled();
  await s.getByLabel('끝까지 읽었어요').check();
  await s.getByRole('button', { name: '서명하기' }).click();
  await expect(s.getByRole('heading', { name: '노을 서명을 기다려요' })).toBeFocused();
  await state(page, '글이 바뀜');
  await expect(s.getByText('0/3명 서명')).toBeVisible();
});

test('refusing to sign asks first', async ({ page }) => {
  const s = await open(page, 'sign-order');
  await s.getByRole('button', { name: '서명하지 않기' }).click();
  await expect(s.getByText('계약은 이루어지지 않아요', { exact: false })).toBeVisible();
  await s.getByRole('group', { name: '서명하지 않기' }).getByRole('button', { name: '서명하지 않기' }).click();
  await expect(s.getByRole('heading', { name: '서명하지 않는다고 알렸어요' })).toBeFocused();
});

test('a deadline on a holiday moves to the next working day', async ({ page }) => {
  const s = await open(page, 'legal-deadline');
  await expect(s.getByRole('heading', { name: '1월 4일 월요일까지' })).toBeVisible();
  await s.getByLabel('받은 날').fill('2026-12-14');
  await expect(s.getByRole('heading', { name: '12월 28일 월요일까지' })).toBeVisible();
  await expect(s.getByText('그날이 쉬는 날이라')).toHaveCount(0);
  await state(page, '기한이 지남');
  await expect(s.getByRole('heading', { name: '기한이 지났을 수 있어요' })).toBeVisible();
});

test('proof lines up by the day it happened', async ({ page }) => {
  const s = await open(page, 'evidence-log');
  await s.getByRole('button', { name: '적기', exact: true }).click();
  await s.getByLabel('언제인가요?').fill('2026-09-30');
  await s.getByLabel('무엇을 알 수 있나요?').fill('빌려 달라고 함');
  await s.getByRole('button', { name: '적기', exact: true }).click();
  await expect(s.locator('.de-line > li').first()).toContainText('빌려 달라고 함');
  await s.getByRole('button', { name: '9월 30일 문자 지우기' }).click();
  await s.getByRole('button', { name: '되돌리기' }).click();
  await expect(s.locator('.de-line > li')).toHaveCount(4);
});

test('the letter carries the money and the day', async ({ page }) => {
  const s = await open(page, 'demand-letter');
  await s.getByLabel('받을 돈').fill('');
  await s.getByRole('button', { name: '글 만들기' }).click();
  await expect(s.getByLabel('받을 돈')).toBeFocused();
  await s.getByLabel('받을 돈').fill('1500000');
  await s.getByRole('button', { name: '글 만들기' }).click();
  await expect(s.getByRole('group', { name: '보낼 글' })).toContainText('2027년 1월 7일까지 1,500,000원');
});

test('help is found by what happened', async ({ page }) => {
  const s = await open(page, 'legal-help');
  await s.getByRole('button', { name: '일터에서' }).click();
  await expect(s.getByRole('button', { name: '고용노동부 고객상담센터 1350 전화하기' })).toBeVisible();
});

test('moving the day moves every task', async ({ page }) => {
  const s = await open(page, 'moving-planner');
  await s.getByLabel('이사하는 날').fill('2027-01-30');
  await expect(s.getByRole('heading', { name: '이사까지 37일' })).toBeVisible();
  await expect(s.getByText('2월 13일까지')).toBeVisible();
  await s.getByLabel(/인터넷 옮기기 신청/).check();
  await expect(s.getByRole('heading', { name: '끝낸 것' })).toBeVisible();
});

test('a box is found by what is inside and gets the next number', async ({ page }) => {
  const s = await open(page, 'box-labels');
  await s.getByLabel('어디에 넣었더라?').fill('충전기');
  await expect(s.locator('.de-boxes > li')).toHaveCount(1);
  await s.getByRole('button', { name: '상자 더하기' }).click();
  await s.getByLabel('무엇이 들었나요?').fill('컵');
  await s.getByRole('button', { name: '상자 만들기' }).click();
  await expect(s.getByRole('heading', { name: '6번 상자, 부엌' })).toBeVisible();
});

test('a changed address goes below', async ({ page }) => {
  const s = await open(page, 'address-change');
  await s.getByRole('checkbox', { name: /전입신고/ }).check();
  await expect(s.getByRole('heading', { name: '주소 바꿀 곳 4곳' })).toBeVisible();
  await expect(s.getByRole('listitem').last()).toContainText('전입신고');
});

test('a room not looked at is not called fine', async ({ page }) => {
  const s = await open(page, 'room-condition');
  const send = s.getByRole('button', { name: '집주인에게 보내기' });
  await expect(send).toBeDisabled();
  for (const k of ['거실 창문', '부엌 싱크대', '부엌 가스레인지', '욕실 물이 잘 빠지는지', '욕실 타일']) await s.getByRole('group', { name: k }).getByRole('button', { name: '괜찮아요' }).click();
  await send.click();
  await expect(s.getByRole('heading', { name: '집주인에게 보냈어요 (예시)' })).toBeFocused();
});

test('a leak shows what to do first and a time must be picked', async ({ page }) => {
  const s = await open(page, 'repair-request');
  await s.getByRole('button', { name: '물이 새요' }).click();
  await expect(s.getByText('지금 먼저 하세요')).toBeVisible();
  await s.getByRole('button', { name: '수리 부탁하기' }).click();
  await expect(s.getByRole('button', { name: '오전 9~12시' })).toBeFocused();
  await s.getByRole('button', { name: '오전 9~12시' }).click();
  await s.getByRole('button', { name: '수리 부탁하기' }).click();
  await expect(s.getByRole('heading', { name: '수리를 부탁했어요 (예시)' })).toBeFocused();
});

test('an unwritten price is not zero', async ({ page }) => {
  const s = await open(page, 'quote-compare');
  await expect(s.getByRole('button', { name: '한걸음이사 고르기' })).toHaveCount(0);
  await s.getByRole('button', { name: '사다리차' }).click();
  await s.getByRole('button', { name: '짐 풀기' }).click();
  await expect(s.getByRole('button', { name: '한걸음이사 고르기' })).toBeVisible();
  await expect(s.getByText('710,000원')).toBeVisible();
});

test('one late job pushes the end', async ({ page }) => {
  const s = await open(page, 'work-schedule');
  await s.getByRole('button', { name: '타일 하루 늦추기' }).click();
  await expect(s.getByRole('heading', { name: '1월 15일 금요일에 끝나요' })).toBeVisible();
  await s.getByRole('button', { name: '타일 하루 늦추기' }).click();
  await expect(s.getByText('1월 15일에 들어가기 어려워요')).toBeVisible();
  await s.getByRole('button', { name: '되돌리기' }).click();
  await expect(s.getByText('1월 15일에 들어가기 어려워요')).toHaveCount(0);
});

test('paint is counted up and shows how', async ({ page }) => {
  const s = await open(page, 'material-calculator');
  await expect(s.getByRole('heading', { name: '5리터 필요해요' })).toBeVisible();
  await s.getByRole('button', { name: '벽지' }).click();
  await expect(s.getByRole('heading', { name: '2롤 필요해요' })).toBeVisible();
});

test('the account stays folded and a moved hall is told first', async ({ page }) => {
  const s = await open(page, 'invitation-card');
  await expect(s.getByText('별빛은행 000-00-0001 (예시)')).toBeHidden();
  await s.getByRole('button', { name: '마음 전하실 곳' }).click();
  await expect(s.getByText('별빛은행 000-00-0001 (예시)')).toBeVisible();
  await state(page, '장소 바뀜');
  await expect(s.getByText('은하홀 5층 노을관')).toBeVisible();
});

test('guests without a reply make a range', async ({ page }) => {
  const s = await open(page, 'guest-list');
  await expect(s.getByRole('heading', { name: '밥은 5~10명분' })).toBeVisible();
  await s.getByLabel('파도네 답').selectOption('yes');
  await expect(s.getByRole('heading', { name: '밥은 9~10명분' })).toBeVisible();
});

test('a full table says how many seats are short', async ({ page }) => {
  const s = await open(page, 'table-plan');
  await s.getByRole('button', { name: '파도네 4명' }).click();
  await expect(s.getByRole('button', { name: '1번 식탁에 앉히기' })).toBeDisabled();
  await expect(s.getByText('4명이 앉기에 3자리가 모자라요')).toBeVisible();
  await s.getByRole('button', { name: '3번 식탁에 앉히기' }).click();
  await s.getByRole('button', { name: '모래 1명' }).click();
  await s.getByRole('button', { name: '2번 식탁에 앉히기' }).click();
  await expect(s.getByText('구름과 모래는 떨어져 앉기로 했어요')).toBeVisible();
  await s.getByRole('button', { name: '되돌리기' }).click();
  await expect(s.getByText('자리를 못 정한 손님 1집')).toBeVisible();
});

test('hidden money is hidden everywhere', async ({ page }) => {
  const s = await open(page, 'gift-ledger');
  await s.getByRole('button', { name: '금액 가리기' }).click();
  await expect(s.getByText(/100,000원|10만원|150,000원/)).toHaveCount(0);
  await s.getByRole('button', { name: '화환' }).click();
  await s.getByLabel('누가').fill('파도');
  await s.getByRole('button', { name: '적기', exact: true }).click();
  await expect(s.getByLabel('누가')).toBeFocused();
  await expect(s.getByText('4명 · 모두 가렸어요')).toBeVisible();
});

test('a word of comfort can be taken back and fixed', async ({ page }) => {
  const s = await open(page, 'obituary-notice');
  await s.getByRole('button', { name: '위로의 글 남기기' }).click();
  await s.getByRole('button', { name: '남기기', exact: true }).click();
  await expect(s.getByLabel('위로의 글', { exact: true }).last()).toBeFocused();
  await s.getByRole('button', { name: '마음 깊이 위로를 전합니다.' }).click();
  await s.getByRole('button', { name: '남기기', exact: true }).click();
  await expect(s.getByRole('heading', { name: '내가 남긴 글' })).toBeVisible();
  await state(page, '장례 끝남');
  await expect(s.getByText('장례를 잘 마쳤습니다')).toBeVisible();
});

test('the next payment moves on after one is marked paid', async ({ page }) => {
  const s = await open(page, 'wedding-budget');
  await s.getByRole('button', { name: '여행 남은 돈 냈어요' }).click();
  await s.getByRole('button', { name: '냈다고 적기' }).click();
  await expect(s.getByRole('heading', { name: '다음은 4월 10일에 10,800,000원' })).toBeFocused();
  await s.getByRole('button', { name: '되돌리기' }).click();
  await expect(s.getByRole('heading', { name: '다음은 2월 20일에 4,100,000원' })).toBeVisible();
});

test('the order recounts its times and focus follows', async ({ page }) => {
  const s = await open(page, 'ceremony-order');
  await s.getByRole('button', { name: '노래 앞으로' }).click();
  await expect(s.getByRole('button', { name: '노래 앞으로' })).toBeFocused();
  await expect(s.getByRole('listitem').filter({ hasText: '축하하는 말' })).toContainText('12시 15분');
  await s.getByRole('button', { name: '식 시작하기' }).click();
  await expect(s.getByText('다음은 서로 약속하기 (하늘, 바다)')).toBeVisible();
  for (let i = 0; i < 4; i++) await s.getByRole('button', { name: '다음으로' }).click();
  await s.getByRole('button', { name: '끝내기' }).click();
  await expect(s.getByRole('heading', { name: '식이 끝났어요' })).toBeFocused();
});

test('thanks go one by one and never name the money', async ({ page }) => {
  const s = await open(page, 'thanks-notes');
  await s.getByRole('button', { name: '친한 말' }).click();
  await expect(s.getByLabel('노을에게 보낼 글')).toHaveValue(/^노을아/);
  await s.getByRole('button', { name: '노을에게 보내기' }).click();
  await expect(s.getByRole('heading', { name: '인사할 사람 2명' })).toBeFocused();
  await expect(s.getByLabel('이슬에게 보낼 글')).toBeVisible();
});

test('foreign words carry their language', async ({ page }) => {
  for (const id of ['word-entry', 'say-along', 'role-play', 'grammar-note', 'phrasebook']) {
    const s = await open(page, id);
    await expect(s.locator('[lang="en"]').first()).toBeVisible();
  }
});

test('say along goes on without a microphone and gives no score', async ({ page }) => {
  const s = await open(page, 'say-along');
  await s.getByRole('button', { name: '말하기', exact: true }).click();
  await s.getByRole('button', { name: /그만 말하기/ }).click();
  await s.getByRole('button', { name: '나중에 다시' }).click();
  await expect(s.getByRole('heading', { name: '따라 말하기 2/3' })).toBeFocused();
  await state(page, '마이크 막힘');
  await s.getByRole('button', { name: '비슷해요, 다음' }).click();
  await s.getByRole('button', { name: '비슷해요, 다음' }).click();
  await expect(s.getByText('다시 하기로 한 문장이 1개 있어요.')).toBeVisible();
  await expect(s.getByText(/점/)).toHaveCount(0);
});

test('both right orders pass and a wrong one says where', async ({ page }) => {
  const s = await open(page, 'sentence-builder');
  for (const w of ['I', 'meet']) await s.getByRole('group', { name: '낱말', exact: true }).getByRole('button', { name: w, exact: true }).click();
  await s.getByRole('button', { name: '맞는지 보기' }).click();
  await expect(s.getByText('2번째 낱말 "meet"부터 달라요', { exact: false })).toBeVisible();
  await s.getByRole('button', { name: 'meet 빼기' }).click();
  await s.getByRole('button', { name: 'I 빼기' }).click();
  for (const w of ['yesterday', 'I', 'met', 'a friend']) await s.getByRole('group', { name: '낱말', exact: true }).getByRole('button', { name: w, exact: true }).click();
  await s.getByRole('button', { name: '맞는지 보기' }).click();
  await expect(s.getByText('Yesterday I met a friend.')).toBeVisible();
});

test('an odd answer still goes on and offers a better one', async ({ page }) => {
  const s = await open(page, 'role-play');
  await s.getByRole('button', { name: 'I want latte.' }).click();
  await expect(s.getByText('이렇게 말하면 더 좋아요.')).toBeVisible();
  await s.getByRole('button', { name: 'To go, please.' }).click();
  await expect(s.getByRole('heading', { name: '주문을 마쳤어요' })).toBeFocused();
});

test('a wrong grammar pick explains and lets you try again', async ({ page }) => {
  const s = await open(page, 'grammar-note');
  await s.getByRole('button', { name: 'since', exact: true }).click();
  await expect(s.getByText('since는 아니에요.', { exact: false })).toBeVisible();
  await s.getByRole('button', { name: 'for', exact: true }).click();
  await expect(s.getByText('She has worked here for three years.')).toBeVisible();
});

test('listening starts without the text', async ({ page }) => {
  const s = await open(page, 'listen-lines');
  await expect(s.getByText('글을 가렸어요')).toHaveCount(3);
  await s.getByRole('button', { name: '2번째 문장 글 보기' }).click();
  await expect(s.getByText('The train to Seoul will leave ten minutes late.')).toBeVisible();
});

test('known units can be skipped and brought back', async ({ page }) => {
  const s = await open(page, 'course-map');
  await s.getByRole('button', { name: '주문하기 아는 내용이에요' }).click();
  await s.getByRole('button', { name: '건너뛰기' }).click();
  await expect(s.getByRole('heading', { name: '이어서 길 묻기' })).toBeFocused();
  await s.getByRole('button', { name: '되돌리기' }).click();
  await expect(s.getByRole('heading', { name: '이어서 주문하기' })).toBeVisible();
});

test('a phrase can be changed, shown big and closed', async ({ page }) => {
  const s = await open(page, 'phrasebook');
  await s.getByRole('button', { name: '새우를' }).click();
  await s.getByRole('button', { name: '저는 새우를 못 먹어요. 크게 보여 주기' }).click();
  await expect(s.getByText("I can't eat shrimp.")).toBeVisible();
  await s.getByRole('button', { name: '닫기' }).click();
  await expect(s.getByRole('button', { name: '저는 새우를 못 먹어요. 크게 보여 주기' })).toBeFocused();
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

test('buttons on the phone are at least 48 tall', async ({ page }) => {
  test.setTimeout(120_000);
  for (const id of IDS) {
    const s = await open(page, id, 'mobile');
    const small = await s.evaluate((el) => [...el.querySelectorAll('.ex-body button')].filter((n) => { const b = n.getBoundingClientRect(); return b.height > 0 && b.height < 47.5; }).map((n) => n.textContent));
    expect(small, id).toEqual([]);
  }
});

// 페인트·벽지 셈은 상태 고르기가 없다.
for (const at of [0, 8, 16, 24]) test(`every sample state opens and comes back to normal: ${IDS[at]} and the next seven`, async ({ page }) => {
  test.setTimeout(120_000);
  let seen = 0;
  for (const id of IDS.slice(at, at + 8).filter((i) => i !== 'material-calculator')) {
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
  expect(seen).toBeGreaterThan(14);
});

test('modern keeps an edge only on what waits for an answer', async ({ page }) => {
  const s = await open(page, 'legal-deadline');
  await page.locator('#skin').selectOption('modern');
  await expect(s.locator(".ai-answer[data-kind='wait']")).not.toHaveCSS('box-shadow', 'none');
  const t = await open(page, 'gift-ledger');
  await page.locator('#skin').selectOption('modern');
  await expect(t.locator('.ai-answer').first()).toHaveCSS('box-shadow', 'none');
});
