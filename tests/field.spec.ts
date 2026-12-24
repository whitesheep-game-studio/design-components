import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 농사·도서관·음악·기부 32종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'planting-calendar bed-planner watering-schedule plant-diagnosis spray-log harvest-log field-weather market-price book-availability loan-list hold-list reading-log book-shelf highlight-notes reader-settings reading-club instrument-tuner metronome chord-diagram song-sheet lyrics-view section-loop practice-log play-queue donation-form campaign-progress donation-use donation-receipt recurring-gift volunteer-finder volunteer-hours blood-donation'.split(' ');

test('watering asks for the soil first and rain delays only outside', async ({ page }) => {
  const s = await open(page, 'watering-schedule');
  await expect(s.getByRole('heading', { name: '오늘 물 볼 곳 2곳' })).toBeVisible();
  await s.getByRole('button', { name: '토마토 줄 아직 축축해요' }).click();
  await expect(s.getByText('토마토 줄은 내일 다시 볼게요.')).toBeVisible();
  await s.getByRole('button', { name: '되돌리기' }).click();
  await state(page, '비 오는 날');
  await expect(s.getByRole('heading', { name: '오늘 물 볼 곳 1곳' })).toBeVisible();
  await expect(s.getByRole('button', { name: '베란다 상추 화분 물 줬어요' })).toBeVisible();
});

test('the calendar follows the month and the region', async ({ page }) => {
  const s = await open(page, 'planting-calendar');
  await s.getByLabel('달', { exact: true }).selectOption('2');
  await expect(s.getByRole('heading', { name: '2월에는 심을 것이 없어요' })).toBeVisible();
  await s.getByRole('button', { name: '남부' }).click();
  await expect(s.getByRole('heading', { name: '2월에는 감자' })).toBeVisible();
});

test('the bed warns without stopping and can go back', async ({ page }) => {
  const s = await open(page, 'bed-planner');
  await s.getByRole('button', { name: '1째 줄 4째 칸, 빈 칸' }).click();
  await s.getByRole('button', { name: '고추', exact: true }).click();
  await expect(s.getByText('작년에도 가지과를 심은 자리예요')).toBeVisible();
  await expect(s.getByRole('button', { name: '1째 줄 4째 칸, 고추, 볼 것 있음' })).toBeFocused();
  await s.getByRole('button', { name: '되돌리기' }).click();
  await expect(s.getByText('작년에도 가지과를 심은 자리예요')).toHaveCount(0);
});

test('a leaf is never given one sure name', async ({ page }) => {
  const s = await open(page, 'plant-diagnosis');
  await s.getByRole('button', { name: '잎이 노래요' }).click();
  await expect(s.getByText('3가지 가운데 하나일 수 있어요')).toBeVisible();
  await s.getByRole('button', { name: '거름이 모자람, 맞아요' }).click();
  await expect(s.getByText('먼저 할 일')).toBeVisible();
});

test('the last spray decides the harvest day and wrong ones cannot be picked', async ({ page }) => {
  const s = await open(page, 'spray-log');
  await expect(s.getByRole('heading', { name: '12월 29일부터 거두세요' })).toBeVisible();
  await s.getByRole('button', { name: '오늘 뿌린 약 적기' }).click();
  await expect(s.getByRole('radio', { name: /든든 가루약/ })).toBeDisabled();
  await expect(s.getByText('상추에 쓰는 약이 아니에요')).toBeVisible();
  await expect(s.getByText('올해 2번을 다 썼어요')).toBeVisible();
  await s.getByRole('radio', { name: /푸른잎 물약/ }).check({ force: true });
  await s.getByRole('button', { name: '적기', exact: true }).click();
  await expect(s.getByRole('heading', { name: '12월 31일부터 거두세요' })).toBeFocused();
});

test('a harvest adds up and a delete comes back', async ({ page }) => {
  const s = await open(page, 'harvest-log');
  await s.getByRole('button', { name: '적기', exact: true }).click();
  await expect(s.getByText('모두 3.2kg')).toBeVisible();
  await s.getByRole('button', { name: '12월 20일 고추 1.5kg 지우기' }).click();
  await expect(s.getByText('모두 1.7kg')).toBeVisible();
  await s.getByRole('button', { name: '되돌리기' }).click();
  await expect(s.getByText('모두 3.2kg')).toBeVisible();
});

test('a book held in one place cannot be held in another', async ({ page }) => {
  const s = await open(page, 'book-availability');
  await s.getByRole('button', { name: '언덕도서관 예약하기' }).click();
  await expect(s.getByText(/3번째예요/)).toBeVisible();
  await expect(s.getByRole('button', { name: '골목 작은도서관 예약하기' })).toBeDisabled();
  await s.getByRole('button', { name: '언덕도서관 예약 거두기' }).click();
  await expect(s.getByRole('button', { name: '골목 작은도서관 예약하기' })).toBeEnabled();
});

test('only a book nobody waits for can be renewed, once', async ({ page }) => {
  const s = await open(page, 'loan-list');
  await expect(s.getByRole('button', { name: /늘리기/ })).toHaveCount(1);
  await s.getByRole('button', { name: '작은 빵집의 겨울 7일 늘리기' }).click();
  await expect(s.getByText('1월 2일까지 · 이미 한 번 늘렸어요')).toBeVisible();
});

test('cancelling a hold asks and says the place is lost', async ({ page }) => {
  const s = await open(page, 'hold-list');
  await s.getByRole('button', { name: '별을 세는 아이 예약 거두기' }).click();
  await expect(s.getByText('지금 3번째예요. 다시 예약하면 맨 뒤예요.')).toBeVisible();
  await expect(s.getByRole('button', { name: '그대로 둘래요' })).toBeFocused();
  await s.getByRole('button', { name: '거두기', exact: true }).click();
  await expect(s.getByRole('heading', { name: '찾아갈 책이 1권 있어요' })).toBeFocused();
});

test('later pages stay hidden until they are asked for', async ({ page }) => {
  const s = await open(page, 'reading-club');
  await expect(s.getByText(/옆집 아저씨/)).toHaveCount(0);
  await s.getByRole('button', { name: '가람, 260쪽 이야기 그래도 보기' }).click();
  await expect(s.getByText(/옆집 아저씨/)).toBeFocused();
});

test('a mark takes a note and can be put back', async ({ page }) => {
  const s = await open(page, 'highlight-notes');
  await s.getByRole('button', { name: '구름은 하늘이 보내는 편지다.', exact: true }).click();
  await s.getByLabel(/메모/).fill('좋다');
  await s.getByRole('button', { name: '밑줄 긋기' }).click();
  await expect(s.getByText('그은 것 2개')).toBeVisible();
  await s.getByRole('button', { name: '구름은 하늘이 보내는 편지다.', exact: true }).click();
  await s.getByRole('button', { name: '밑줄 지우기' }).click();
  await s.getByRole('button', { name: '되돌리기' }).click();
  await expect(s.getByText('메모: 좋다')).toBeVisible();
});

test('reading to the end moves to the heading and shelf moves come back', async ({ page }) => {
  const s = await open(page, 'reading-log');
  await s.getByRole('button', { name: '끝까지 읽었어요' }).click();
  await s.getByRole('button', { name: '적기', exact: true }).click();
  await expect(s.getByRole('heading', { name: '다 읽었어요' })).toBeFocused();
  const b = await open(page, 'book-shelf');
  await b.getByLabel('작은 빵집의 겨울 옮기기').selectOption('stop');
  await expect(b.getByRole('button', { name: '그만 읽기 1' })).toBeVisible();
  await b.getByRole('button', { name: '되돌리기' }).click();
  await expect(b.getByRole('button', { name: '그만 읽기 0' })).toBeVisible();
});

test('reader settings show on the real words and reset', async ({ page }) => {
  const s = await open(page, 'reader-settings');
  await s.getByLabel('글자 크기').fill('30');
  await expect(s.locator('.fi-paper p')).toHaveCSS('font-size', '30px');
  await s.getByRole('button', { name: '처음대로' }).click();
  await expect(s.locator('.fi-paper p')).toHaveCSS('font-size', '18px');
});

test('the tuner stays silent until asked and says what to do', async ({ page }) => {
  const s = await open(page, 'instrument-tuner');
  await expect(s.getByText(/남기지 않아요/)).toBeVisible();
  await s.getByRole('button', { name: /마이크 켜고/ }).click();
  await expect(s.getByText('낮아요, 줄을 조금 조이세요')).toBeVisible();
  await s.getByLabel(/줄감개/).fill('2');
  await expect(s.getByRole('button', { name: '5번 줄 라, 맞았어요' })).toBeVisible();
});

test('the metronome keeps its limits and starts only when pressed', async ({ page }) => {
  const s = await open(page, 'metronome');
  await expect(s.locator('.fi-beats [data-now]')).toHaveCount(0);
  await s.getByLabel('빠르기').fill('208');
  await expect(s.getByRole('button', { name: '1 빠르게' })).toBeDisabled();
  await s.getByRole('button', { name: '시작' }).click();
  await expect(s.locator('.fi-beats [data-now]')).toHaveCount(1);
  await s.getByRole('button', { name: '멈추기' }).click();
  await expect(s.locator('.fi-beats [data-now]')).toHaveCount(0);
});

test('chords move together and stay one spelling', async ({ page }) => {
  const s = await open(page, 'song-sheet');
  await s.getByRole('button', { name: '높게' }).click();
  await expect(s.getByText(/^Ab 조/)).toBeVisible();
  await expect(s.getByText('Fm', { exact: true }).first()).toBeVisible();
  await expect(s.getByText(/1째 칸에 카포/)).toBeVisible();
  const c = await open(page, 'chord-diagram');
  await c.getByRole('button', { name: 'F', exact: true }).click();
  await c.getByRole('button', { name: '글로 보기' }).click();
  await expect(c.getByRole('listitem').filter({ hasText: '4번 줄' })).toHaveText('4번 줄 3째 칸, 새끼손가락');
});

test('a line of the song is a place to start from', async ({ page }) => {
  const s = await open(page, 'lyrics-view');
  await s.getByRole('button', { name: '별이 길을 아니까, 18초부터 듣기' }).click();
  await expect(s.getByText('0:18 / 0:38')).toBeVisible();
  await s.getByText('천천히 걸어도 돼').hover();
  await page.mouse.wheel(0, 40);
  await s.getByRole('button', { name: '지금 줄로 가기' }).click();
  await expect(s.getByRole('button', { name: '지금 줄로 가기' })).toHaveCount(0);
});

test('a loop cannot end before it starts', async ({ page }) => {
  const s = await open(page, 'section-loop');
  await s.getByLabel('끝').fill('3');
  await expect(s.getByText('0:24부터 0:26까지 2초')).toBeVisible();
  await s.getByRole('button', { name: /5% 빠르게/ }).click();
  await expect(s.getByText('75%로 조금 빠르게 했어요.')).toBeVisible();
});

test('practice adds to the week, the queue moves by button', async ({ page }) => {
  const s = await open(page, 'practice-log');
  await s.getByRole('button', { name: '적기', exact: true }).click();
  await expect(s.getByRole('heading', { name: '이레 동안 155분 연습했어요' })).toBeVisible();
  await s.getByRole('button', { name: '되돌리기' }).click();
  await expect(s.getByRole('heading', { name: '이레 동안 135분 연습했어요' })).toBeVisible();
  const q = await open(page, 'play-queue');
  await q.getByRole('button', { name: '비 오는 창 아래로' }).click();
  await expect(q.getByRole('button', { name: '비 오는 창 아래로' })).toBeFocused();
  await q.getByRole('button', { name: '모두 빼기' }).click();
  await expect(q.getByText(/이 노래가 끝나면 멈춰요/)).toBeVisible();
  await q.getByRole('button', { name: '되돌리기' }).click();
  await expect(q.getByRole('listitem')).toHaveCount(3);
});

test('a gift has no preset and is shown whole before it is sent', async ({ page }) => {
  const s = await open(page, 'donation-form');
  await expect(s.getByRole('group', { name: '금액' }).locator('[aria-pressed=true]')).toHaveCount(0);
  await s.getByRole('button', { name: '다음' }).click();
  await expect(s.getByLabel('다른 금액')).toBeFocused();
  await expect(s.getByText(/금액을 골라 주세요/)).toBeVisible();
  await s.getByRole('button', { name: '30,000원' }).click();
  await s.getByRole('radio', { name: /달마다/ }).check({ force: true });
  await s.getByRole('button', { name: '다음' }).click();
  await s.getByRole('button', { name: '달마다 30,000원 기부하기' }).click();
  await expect(s.getByRole('heading', { name: /기부했어요/ })).toBeFocused();
});

test('stopping a monthly gift takes one question', async ({ page }) => {
  const s = await open(page, 'recurring-gift');
  await s.getByRole('button', { name: '그만두기' }).click();
  await s.getByRole('button', { name: '그만두기' }).click();
  await expect(s.getByRole('heading', { name: '그만두었어요' })).toBeFocused();
  await s.getByRole('button', { name: '다시 하기' }).click();
  await expect(s.getByRole('heading', { name: '달마다 20,000원' })).toBeFocused();
});

test('money adds up and only receipts that count are added', async ({ page }) => {
  const s = await open(page, 'donation-use');
  await expect(s.getByText('2,971,000원')).toBeVisible();
  await expect(s.getByText('449,000원')).toBeVisible();
  await s.getByRole('button', { name: '새 책 270권 영수증' }).click();
  await expect(s.getByText(/개인 정보는 가렸어요/).first()).toBeVisible();
  const r = await open(page, 'donation-receipt');
  await expect(r.getByText('영수증이 되는 기부 410,000원')).toBeVisible();
  await expect(r.getByText('61,500원쯤')).toBeVisible();
});

test('hours that wait are not counted', async ({ page }) => {
  const s = await open(page, 'volunteer-hours');
  await s.getByRole('button', { name: '도시락 나르기 시간 고치기' }).click();
  await s.getByRole('button', { name: '보내기' }).click();
  await expect(s.getByRole('heading', { name: '올해 6시간 봉사했어요' })).toBeFocused();
  await expect(s.getByText('확인을 기다리는 5시간은 아직 더하지 않았어요')).toBeVisible();
  const v = await open(page, 'volunteer-finder');
  await v.getByRole('button', { name: '도시락 나르기 신청' }).click();
  await v.getByRole('button', { name: '도시락 나르기 못 가요' }).click();
  await expect(v.getByText(/까닭은 안 써도 돼요/)).toBeVisible();
});

test('the blood day follows the last gift and never promises', async ({ page }) => {
  const s = await open(page, 'blood-donation');
  await expect(s.getByRole('heading', { name: '1월 9일부터 헌혈할 수 있어요' })).toBeVisible();
  await s.getByLabel('지난 사흘 안에 약을 먹었어요').check();
  await expect(s.getByText('가기 전에 먼저 물어보세요')).toBeVisible();
  await state(page, '날짜가 됨');
  await expect(s.getByRole('heading', { name: '날짜로는 지금 헌혈할 수 있어요' })).toBeVisible();
  await expect(s.getByText(/헌혈하는 곳에서 정해요/)).toBeVisible();
});

test('the modern theme keeps the edge on what needs an answer', async ({ page }) => {
  const s = await open(page, 'field-weather');
  await page.locator('#skin').selectOption('modern');
  await expect(s.locator('.fi-alert')).not.toHaveCSS('box-shadow', 'none');
  await state(page, '서리 없음');
  await expect(s.locator('.ai-answer').first()).toHaveCSS('box-shadow', 'none');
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

// 메트로놈과 구간 되풀이는 상태 고르기가 없다.
for (const at of [0, 8, 16, 24]) test(`every sample state opens and comes back to normal: ${IDS[at]} and the next seven`, async ({ page }) => {
  test.setTimeout(120_000);
  let seen = 0;
  for (const id of IDS.slice(at, at + 8).filter((i) => !['metronome', 'section-loop'].includes(i))) {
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
