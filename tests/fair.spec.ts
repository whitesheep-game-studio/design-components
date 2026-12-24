import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 반려동물·패션·채용·행사 32종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'pet-profile feeding-log portion-guide walk-tracker food-safety sitter-note lost-pet adoption-card variant-picker size-finder garment-measure fit-review outfit-board care-label shade-finder ingredient-check job-post skill-match resume-builder cover-letter job-tracker interview-schedule candidate-review offer-letter rsvp-form ticket-types waiting-room seat-hold ticket-transfer ticket-refund session-planner gate-scan'.split(' ');

test('care notes come first and the tag number is hidden until asked', async ({ page }) => {
  const s = await open(page, 'pet-profile');
  await expect(s.getByText('닭고기를 먹으면 몸을 긁어요')).toBeVisible();
  await expect(s.getByText('410000000001234')).toHaveCount(0);
  await s.getByRole('button', { name: '번호 보기' }).click();
  await expect(s.getByText('410000000001234')).toBeVisible();
  await s.getByRole('button', { name: '급할 때 보여 주기' }).click();
  await expect(s.getByRole('heading', { name: '초코, 급할 때 볼 것' })).toBeFocused();
});

test('a second meal is asked about and an offline note is not called shared', async ({ page }) => {
  const s = await open(page, 'feeding-log');
  await s.getByRole('button', { name: '아침 밥 줬어요' }).click();
  await expect(s.getByText('아빠가 오전 7시 10분에 이미 줬어요')).toBeVisible();
  await expect(s.getByRole('button', { name: '안 줄래요' })).toBeFocused();
  await s.getByRole('button', { name: '안 줄래요' }).click();
  await state(page, '오프라인');
  await s.getByRole('button', { name: '저녁 밥 줬어요' }).click();
  await expect(s.getByText(/가족에게는 아직 안 보여요/)).toBeVisible();
  await state(page, '정상');
  await expect(s.getByText(/가족에게도 보냈어요/)).toBeVisible();
  await s.getByRole('button', { name: '되돌리기' }).click();
  await expect(s.getByText('아직 안 줬어요')).toBeVisible();
});

test('a portion is a range and is not worked out for a growing or sick animal', async ({ page }) => {
  const s = await open(page, 'portion-guide');
  await expect(s.getByText('하루 328~374kcal')).toBeVisible();
  await expect(s.getByText('한 번에 46~52g')).toBeVisible();
  await s.getByRole('button', { name: '고양이' }).click();
  await expect(s.getByText('하루 281~328kcal')).toBeVisible();
  await s.getByRole('checkbox', { name: /한 살이 안 됐거나/ }).check();
  await expect(s.getByText('병원에서 양을 정해 달라고 하세요')).toBeVisible();
});

test('a walk without a place does not add distance', async ({ page }) => {
  const s = await open(page, 'walk-tracker');
  await s.getByRole('button', { name: '산책 시작' }).click();
  await expect(s.getByRole('heading', { name: '초코와 걷는 중' })).toBeFocused();
  await s.getByRole('button', { name: '똥 적기, 지금 0번' }).click();
  await s.getByRole('button', { name: /10분 걸었다고/ }).click();
  await expect(s.getByText('650m')).toBeVisible();
  await state(page, '실패');
  await expect(s.getByText('거리를 몰라요')).toBeVisible();
  await s.getByRole('button', { name: /10분 걸었다고/ }).click();
  await state(page, '정상');
  await expect(s.getByText('650m')).toBeVisible();
  await expect(s.getByText('20분', { exact: true })).toBeVisible();
});

test('an unlisted food is not called safe and eating it leads to a call', async ({ page }) => {
  const s = await open(page, 'food-safety');
  await s.getByLabel('먹이 이름').fill('껌');
  await expect(s.getByRole('article')).toHaveCount(1);
  await s.getByLabel('먹이 이름').fill('두리안');
  await expect(s.getByText(/안전하다는 뜻은 아니에요/)).toBeVisible();
  await s.getByRole('button', { name: '이미 먹었어요' }).click();
  await expect(s.getByRole('heading', { name: '지금 동물병원에 전화하세요' })).toBeFocused();
});

test('a sitter note needs a contact and warns about a door code', async ({ page }) => {
  const s = await open(page, 'sitter-note');
  await s.getByRole('button', { name: '하늘 님에게 보내기' }).click();
  await expect(s.getByLabel('급할 때 연락할 곳 (꼭)')).toBeFocused();
  await s.getByLabel('급할 때 연락할 곳 (꼭)').fill('아빠 000-0000, 현관 비밀번호 1234');
  await expect(s.getByText('문 비밀번호는 여기에 적지 마세요')).toBeVisible();
  await s.getByLabel('급할 때 연락할 곳 (꼭)').fill('아빠 000-0000');
  await s.getByRole('button', { name: '하늘 님에게 보내기' }).click();
  await expect(s.getByRole('heading', { name: /하늘 님에게 보냈어요/ })).toBeFocused();
});

test('a lost pet notice needs a place, keeps one mark back and comes down when found', async ({ page }) => {
  const s = await open(page, 'lost-pet');
  await s.getByRole('button', { name: '이웃에게 알리기' }).click();
  await expect(s.getByLabel('마지막으로 본 곳', { exact: true })).toBeFocused();
  await s.getByLabel('마지막으로 본 곳', { exact: true }).fill('은하공원');
  await expect(s.getByText(/글에 넣지 않았어요/)).toBeVisible();
  await s.getByRole('button', { name: '이웃에게 알리기' }).click();
  await s.getByRole('button', { name: '찾았어요', exact: true }).click();
  await s.getByRole('button', { name: '네, 찾았어요' }).click();
  await expect(s.getByRole('heading', { name: /초코를 찾았군요/ })).toBeFocused();
});

test('an animal still being claimed cannot be asked for', async ({ page }) => {
  const s = await open(page, 'adoption-card');
  await expect(s.getByText('12월 28일까지 주인을 찾아요')).toBeVisible();
  await expect(s.getByRole('button', { name: /만나 보기/ })).toHaveCount(1);
  await s.getByRole('button', { name: '봄이 만나 보기' }).click();
  await expect(s.getByRole('button', { name: '만나자고 하기' })).toBeDisabled();
  for (const box of await s.getByRole('checkbox').all()) await box.check();
  await s.getByRole('button', { name: '만나자고 하기' }).click();
  await expect(s.getByText('만나자고 했어요', { exact: true })).toBeVisible();
});

test('a sold out size can be picked for a notice and other colours are named', async ({ page }) => {
  const s = await open(page, 'variant-picker');
  await s.getByRole('button', { name: '장바구니에 담기' }).click();
  await expect(s.getByText('치수를 골라 주세요.')).toBeVisible();
  await expect(s.getByRole('radio', { name: /^S / })).toBeFocused();
  await s.getByRole('radio', { name: /^L / }).check({ force: true });
  await expect(s.getByText('같은 치수가 밤색, 크림색에는 있어요.')).toBeVisible();
  await s.getByRole('button', { name: '들어오면 알림 받기' }).click();
  await s.getByRole('radio', { name: '밤색' }).check({ force: true });
  await expect(s.getByRole('button', { name: '밤색 L 담기' })).toBeVisible();
});

test('a size is explained and none is offered when nothing fits', async ({ page }) => {
  const s = await open(page, 'size-finder');
  await expect(s.getByText('M을 권해요')).toBeVisible();
  await s.getByRole('textbox', { name: /가슴둘레/ }).fill('94');
  await expect(s.getByText(/L도 괜찮아요/)).toBeVisible();
  await s.getByRole('textbox', { name: /가슴둘레/ }).fill('130');
  await expect(s.getByText('이 옷에는 맞는 치수가 없어요')).toBeVisible();
  await expect(s.getByRole('button', { name: /고르기/ })).toHaveCount(0);
});

test('a garment is compared in words', async ({ page }) => {
  const s = await open(page, 'garment-measure');
  await expect(s.getByText('L은 내 옷과 3곳이 달라요')).toBeVisible();
  await s.getByRole('button', { name: 'M', exact: true }).click();
  await expect(s.getByText('길이 3cm 짧아요')).toBeVisible();
  await expect(s.getByRole('row')).toHaveCount(5);
});

test('few reviews are called few and a gift is marked', async ({ page }) => {
  const s = await open(page, 'fit-review');
  await expect(s.getByText(/적어서 참고만/)).toBeVisible();
  await expect(s.getByText('옷을 그냥 받고 썼어요')).toBeVisible();
  await s.getByRole('button', { name: '내 키와 비슷한 사람만' }).click();
  await expect(s.getByRole('article')).toHaveCount(3);
  await s.getByRole('button', { name: /^작았어요/ }).click();
  await expect(s.getByRole('article')).toHaveCount(1);
});

test('a kept piece stays while the rest is mixed', async ({ page }) => {
  const s = await open(page, 'outfit-board');
  await s.getByRole('button', { name: '윗옷 그대로 두기' }).click();
  await s.getByRole('button', { name: '다른 것으로 섞기' }).click();
  await expect(s.getByText('흰 셔츠', { exact: true })).toBeVisible();
  await expect(s.getByText('새로 살 것 1개')).toBeVisible();
  await s.getByRole('button', { name: '이 차림 저장' }).click();
  await expect(s.getByRole('button', { name: '저장한 차림이에요' })).toBeDisabled();
});

test('clothes washed together follow the gentlest one', async ({ page }) => {
  const s = await open(page, 'care-label');
  await s.getByRole('checkbox', { name: /흰 셔츠/ }).check();
  await expect(s.getByText(/30도까지, 보통으로 빨아요. 건조기는/)).toBeVisible();
  await expect(s.getByText(/따로 빠세요/)).toBeVisible();
  await s.getByRole('checkbox', { name: /모직 가디건/ }).check();
  await expect(s.getByText(/모직 가디건은 빼세요/)).toBeVisible();
});

test('every depth of skin colour is offered', async ({ page }) => {
  const s = await open(page, 'shade-finder');
  await s.getByRole('radio', { name: '400번대' }).check({ force: true });
  await s.getByRole('radio', { name: /분홍빛/ }).check();
  await expect(s.getByRole('list', { name: '가까운 색' }).getByRole('listitem').first()).toContainText('420 자두');
  await s.getByRole('radio', { name: '500번대' }).check({ force: true });
  await expect(s.getByRole('button', { name: '1가지 작은 병으로 받기' })).toBeVisible();
});

test('a missing ingredient is never called safe', async ({ page }) => {
  const s = await open(page, 'ingredient-check');
  await expect(s.getByText('피하는 것이 1가지 있어요')).toBeVisible();
  await s.getByRole('button', { name: '리모넨 빼기' }).click();
  await s.getByLabel('피하는 성분 더하기').fill('리날룰');
  await s.getByRole('button', { name: '더하기', exact: true }).click();
  await expect(s.getByText('적힌 성분에는 없어요')).toBeVisible();
  await expect(s.getByText(/무엇이 더 있는지는 알 수 없어요/)).toBeVisible();
  await state(page, '성분이 다 없음');
  await expect(s.getByText('성분이 다 적혀 있지 않아요')).toBeVisible();
});

test('missing pay is said out loud and a closed job cannot be applied to', async ({ page }) => {
  const s = await open(page, 'job-post');
  await expect(s.getByText('안 적혀 있어요')).toBeVisible();
  await expect(s.getByText('오늘 오후 6시까지')).toBeVisible();
  await expect(s.getByRole('button', { name: /지원하기/ })).toHaveCount(2);
  await s.getByRole('button', { name: '이름 없이 급여 묻기' }).click();
  await expect(s.getByRole('button', { name: '급여를 물어봤어요' })).toBeDisabled();
});

test('a match is counted, not scored', async ({ page }) => {
  const s = await open(page, 'skill-match');
  await expect(s.getByText('꼭 필요한 3가지 가운데 3가지를 해 봤어요')).toBeVisible();
  await s.getByRole('button', { name: /^접근성 점검/ }).click();
  await expect(s.getByText('꼭 필요한 3가지 가운데 2가지를 해 봤어요')).toBeVisible();
  await expect(s.getByText(/접근성 점검은 아직이에요. 모두 갖추지 않아도/)).toBeVisible();
  await expect(s.getByText('%')).toHaveCount(0);
});

test('a resume entry checks its months, blocks an id number and can be undone', async ({ page }) => {
  const s = await open(page, 'resume-builder');
  await s.getByRole('button', { name: '솔바람 고치기' }).click();
  await expect(s.getByLabel('일한 곳')).toBeFocused();
  await s.getByLabel('끝난 달').fill('2020-01');
  await expect(s.getByText('끝난 달이 시작한 달보다 빨라요.')).toBeVisible();
  await s.getByRole('button', { name: '저장', exact: true }).click();
  await expect(s.getByLabel('끝난 달')).toBeFocused();
  await s.getByLabel('끝난 달').fill('2023-02');
  await s.getByLabel('한 일과 달라진 점').fill('번호 000101-3000000');
  await expect(s.getByRole('alert')).toContainText('주민등록번호는 지워 주세요');
  await s.getByRole('button', { name: '저장', exact: true }).click();
  await expect(s.getByRole('heading', { name: '일 고치기' })).toBeVisible();
  await s.getByLabel('한 일과 달라진 점').fill('도움말을 고쳤어요');
  await s.getByRole('button', { name: '저장', exact: true }).click();
  await s.getByRole('button', { name: '솔바람 지우기' }).click();
  await expect(s.getByRole('article')).toHaveCount(1);
  await s.getByRole('button', { name: '되돌리기' }).click();
  await expect(s.getByRole('article')).toHaveCount(2);
});

test('letters are counted openly and another firm is pointed out', async ({ page }) => {
  const s = await open(page, 'cover-letter');
  await expect(s.getByText('"달무리상사"가 들어 있어요')).toBeVisible();
  await expect(s.getByText(/띄어쓰기를 넣어 셌어요/)).toBeVisible();
  await s.getByRole('button', { name: '다 썼어요' }).click();
  await expect(s.getByLabel('어려운 일을 어떻게 풀었나요?')).toBeFocused();
  await state(page, '글자 넘침');
  await expect(s.getByText(/자를 줄여 주세요/)).toBeVisible();
  await state(page, '정상');
  await expect(s.getByText(/자를 줄여 주세요/)).toHaveCount(0);
});

test('what waits for me comes first and a withdrawal can be undone', async ({ page }) => {
  const s = await open(page, 'job-tracker');
  await expect(s.getByRole('heading', { level: 4 }).first()).toHaveText('내가 할 일이 있어요');
  await s.getByRole('button', { name: '구름마트 지원 거두기' }).click();
  await expect(s.getByRole('button', { name: '그대로 두기' })).toBeFocused();
  await s.getByRole('button', { name: '거두기', exact: true }).click();
  await expect(s.getByText('내가 거두었어요')).toBeVisible();
  await s.getByRole('button', { name: '되돌리기' }).click();
  await expect(s.getByText('내가 거두었어요')).toHaveCount(0);
});

test('two times are needed and a clash is named', async ({ page }) => {
  const s = await open(page, 'interview-schedule');
  await s.getByRole('checkbox', { name: /오후 3시/ }).check();
  await expect(s.getByText('겹치는 때를 1개 골랐어요. 정해지면 내 일정을 옮겨야 해요.')).toBeVisible();
  await expect(s.getByRole('button', { name: '1개 보내기' })).toBeDisabled();
  await s.getByRole('checkbox', { name: /오전 11시/ }).check();
  await s.getByRole('button', { name: '2개 보내기' }).click();
  await expect(s.getByRole('heading', { name: /되는 때를 보냈어요/ })).toBeFocused();
});

test('a review needs a reason, refuses private talk and then shows the others', async ({ page }) => {
  const s = await open(page, 'candidate-review');
  await expect(s.getByText(/노을:/)).toHaveCount(0);
  for (const r of await s.getByRole('radio', { name: '할 수 있어요' }).all()) await r.check({ force: true });
  await s.getByRole('button', { name: '평가 내기' }).click();
  await expect(s.getByLabel('보고 들은 것').first()).toBeFocused();
  await s.getByLabel('보고 들은 것').first().fill('나이가 많아요');
  await s.getByLabel('보고 들은 것').last().fill('맞춘 일을 말했어요');
  await expect(s.getByRole('alert')).toContainText('일과 상관없는 내용');
  await s.getByLabel('보고 들은 것').first().fill('까닭을 말했어요');
  await s.getByRole('button', { name: '평가 내기' }).click();
  await expect(s.getByRole('heading', { name: /평가를 냈어요/ })).toBeFocused();
  await expect(s.getByText('뜻이 달라요')).toBeVisible();
});

test('an offer is answered twice and a question keeps it', async ({ page }) => {
  const s = await open(page, 'offer-letter');
  await expect(s.getByText('48,400,000원')).toBeVisible();
  await s.getByRole('button', { name: '물어보기' }).click();
  await s.getByLabel('물어볼 것').fill('시작하는 날을 늦출 수 있나요?');
  await s.getByRole('button', { name: '보내기' }).click();
  await expect(s.getByText(/제안은 그대로 있어요/)).toBeVisible();
  await s.getByRole('button', { name: '받아들이기' }).click();
  await s.getByRole('button', { name: '네, 받아들여요' }).click();
  await expect(s.getByRole('heading', { name: /받아들였어요/ })).toBeFocused();
  await s.getByRole('button', { name: '되돌리기' }).click();
  await state(page, '기한 지남');
  await expect(s.getByRole('button', { name: '받아들이기' })).toHaveCount(0);
});

test('only a yes asks for more and the answer can change', async ({ page }) => {
  const s = await open(page, 'rsvp-form');
  await expect(s.getByLabel(/못 먹는 것/)).toHaveCount(0);
  await s.getByRole('radio', { name: '갈게요' }).check();
  await s.getByRole('button', { name: '함께 오는 사람 더하기' }).click();
  await s.getByRole('button', { name: '답 보내기' }).click();
  await expect(s.getByRole('heading', { name: /2명이 간다고 답했어요/ })).toBeFocused();
  await s.getByRole('button', { name: '답 바꾸기' }).click();
  await expect(s.getByRole('radio', { name: '갈게요' })).toBeChecked();
});

test('ticket prices hold the fee and the limit is shared', async ({ page }) => {
  const s = await open(page, 'ticket-types');
  await expect(s.getByText('57,000원', { exact: true })).toBeVisible();
  await s.getByRole('textbox', { name: /^어른 표/ }).fill('3');
  await s.getByRole('button', { name: '청소년 표 더하기' }).click();
  await expect(s.getByText('4장, 206,000원')).toBeVisible();
  await expect(s.getByRole('button', { name: '어른 표 더하기' })).toBeDisabled();
  await expect(s.getByRole('button', { name: '휠체어 자리 표 더하기' })).toBeDisabled();
});

test('the line keeps its place and leaving is asked about', async ({ page }) => {
  const s = await open(page, 'waiting-room');
  await expect(s.getByText(/새로 고치거나 다른 앱을 써도 차례는 그대로/)).toBeVisible();
  await s.getByRole('button', { name: '줄에서 나가기' }).click();
  await expect(s.getByRole('button', { name: '계속 기다리기' })).toBeFocused();
  await s.getByRole('button', { name: '계속 기다리기' }).click();
  await s.getByRole('button', { name: /줄이 줄었다고/ }).click();
  await s.getByRole('button', { name: /줄이 줄었다고/ }).click();
  await expect(s.getByRole('heading', { name: '내 차례예요' })).toBeFocused();
});

test('held seats warn once, extend and are let go', async ({ page }) => {
  const s = await open(page, 'seat-hold');
  await s.getByRole('button', { name: /1분 남았다고/ }).click();
  await expect(s.getByRole('alert')).toContainText('1분도 안 남았어요');
  await s.getByRole('button', { name: /3분 늘리기/ }).click();
  await expect(s.getByText(/1번 더 늘릴 수 있어요/)).toBeVisible();
  await expect(s.getByRole('timer')).toContainText(/^3:/);
  await s.getByRole('button', { name: /1분 남았다고/ }).click();
  await s.getByRole('button', { name: /다 됐다고/ }).click();
  await expect(s.getByRole('heading', { name: '자리를 놓아주었어요' })).toBeFocused();
  await expect(s.getByText(/돈은 나가지 않았어요/)).toBeVisible();
});

test('a ticket is mine until it is taken', async ({ page }) => {
  const s = await open(page, 'ticket-transfer');
  await s.getByRole('button', { name: '1층 다열 12번 넘기기' }).click();
  await expect(s.getByLabel('받는 사람')).toBeFocused();
  await s.getByLabel('받는 사람').fill('노을');
  await s.getByRole('button', { name: '1층 다열 12번 넘기기' }).click();
  await s.getByRole('button', { name: '노을 님에게 보내기' }).click();
  await expect(s.getByText(/표가 아직 내 것이에요/)).toBeVisible();
  await s.getByRole('button', { name: '거두기' }).click();
  await expect(s.getByRole('heading', { name: '표 넘기기' })).toBeFocused();
});

test('a refund says what comes back before it is cancelled', async ({ page }) => {
  const s = await open(page, 'ticket-refund');
  await expect(s.getByText('99,000원')).toBeVisible();
  await s.getByRole('button', { name: /날이 지났다고/ }).click();
  await expect(s.getByText('88,000원')).toBeVisible();
  await s.getByRole('button', { name: '취소하기', exact: true }).click();
  await expect(s.getByRole('heading', { name: '2장을 취소하고 88,000원을 돌려받을까요?' })).toBeFocused();
  await s.getByRole('button', { name: '네, 취소해요' }).click();
  await expect(s.getByText(/되돌릴 수 없어요/)).toBeVisible();
});

test('clashing talks can both be kept and name each other', async ({ page }) => {
  const s = await open(page, 'session-planner');
  await s.getByRole('button', { name: '느린 화면 고치기 담기' }).click();
  await expect(s.getByText('"쉬운 말로 화면 쓰기"와 시간이 겹쳐요.')).toBeVisible();
  await expect(s.getByText('"느린 화면 고치기"와 시간이 겹쳐요.')).toBeVisible();
  await s.getByRole('button', { name: '느린 화면 고치기 담기' }).click();
  await s.getByRole('button', { name: '화면낭독기로 점검하기 담기' }).click();
  await expect(s.getByText(/걸어서 10분이라/).first()).toBeVisible();
  await s.getByRole('button', { name: /내가 담은/ }).click();
  await expect(s.getByRole('article')).toHaveCount(2);
});

test('the gate says why and admits not knowing when cut off', async ({ page }) => {
  const s = await open(page, 'gate-scan');
  await s.getByRole('button', { name: /맞는 표/ }).click();
  await expect(s.getByText('들어가세요')).toBeVisible();
  await s.getByRole('button', { name: /맞는 표/ }).click();
  await expect(s.getByText('방금 이 문으로 들어갔어요')).toBeVisible();
  await s.getByLabel('번호로 찾기').fill('2222');
  await s.getByLabel('번호로 찾기').press('Enter');
  await expect(s.getByText(/오후 6시 12분에 2번 문/)).toBeVisible();
  await expect(s.getByLabel('번호로 찾기')).toBeFocused();
  await state(page, '오프라인');
  await s.getByRole('button', { name: /없는 표/ }).click();
  await expect(s.getByText('지금은 알 수 없어요')).toBeVisible();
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

test('every sample state opens and comes back to normal', async ({ page }) => {
  test.setTimeout(120_000);
  let seen = 0;
  // seat-hold 는 시간이 흘러 글이 바뀌므로 뺀다.
  for (const id of IDS.filter((i) => i !== 'seat-hold')) {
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
  expect(seen).toBeGreaterThan(60);
});
