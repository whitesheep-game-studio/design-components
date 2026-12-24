import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 보험·재난·캠핑·사진 32종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'policy-list coverage-check claim-form claim-progress accident-report payout-breakdown coverage-overlap policy-renewal shelter-finder action-guide emergency-kit safety-checkin emergency-card emergency-call first-aid-steps hazard-level trail-card elevation-profile hike-tracker turnaround-time pack-weight campsite-picker fire-check trail-report photo-timeline photo-search similar-photos people-album shared-album photo-adjust photo-print photo-share-check'.split(' ');

test('an unpaid policy says until when paying keeps it', async ({ page }) => {
  const s = await open(page, 'policy-list');
  await state(page, '돈을 못 냄');
  await expect(s.getByText('1월 31일', { exact: false }).first()).toBeVisible();
});

test('coverage never promises money and not found is not a no', async ({ page }) => {
  const s = await open(page, 'coverage-check');
  await state(page, '맞는 것이 없음');
  await expect(s.getByText('없다는 뜻은 아니에요', { exact: false })).toBeVisible();
  await expect(s.getByText('받을 수 있는지는 보험사가 정해요', { exact: false })).toBeVisible();
});

test('a claim is sent only after reading, and a failure keeps the writing', async ({ page }) => {
  const s = await open(page, 'claim-form');
  await s.getByRole('button', { name: '읽어 보기' }).click();
  await expect(s.getByLabel('병원에 낸 돈')).toBeFocused();
  await s.getByLabel('병원에 낸 돈').fill('86400');
  await s.getByRole('button', { name: '진료비 세부내역서 넣기' }).click();
  await s.getByRole('button', { name: '읽어 보기' }).click();
  await expect(s.getByText('86,400원')).toBeVisible();
  await state(page, '실패');
  await s.getByRole('button', { name: '다시 보내기' }).click();
  await expect(s.getByRole('button', { name: '보내는 중' })).toBeVisible();
  await expect(s.getByText('쓴 것과 서류는 그대로 있어요', { exact: false })).toBeVisible();
  await expect(s.getByText('86,400원')).toBeVisible();
  await state(page, '정상');
  await s.getByRole('button', { name: '다시 보내기' }).click();
  await expect(s.getByRole('heading', { level: 3 })).toBeFocused();
});

test('a refused claim gives the clause and a way to ask again', async ({ page }) => {
  const s = await open(page, 'claim-progress');
  await state(page, '안 주기로 함');
  await expect(s.getByText('제4조', { exact: false })).toBeVisible();
  await expect(s.getByRole('button', { name: '다시 봐 달라고 하기' })).toBeVisible();
});

test('the accident report asks about injuries first', async ({ page }) => {
  const s = await open(page, 'accident-report');
  await expect(s.getByRole('button', { name: /119에 전화하기/ })).toBeVisible();
  await s.getByRole('button', { name: '없어요' }).click();
  await expect(s.getByRole('heading', { level: 3 })).toBeFocused();
  await expect(s.getByRole('button', { name: /119에 전화하기/ })).toBeHidden();
});

test('renewing asks first, then says it is done', async ({ page }) => {
  const s = await open(page, 'policy-renewal');
  await expect(s.getByText('6,500원 (20%)')).toBeVisible();
  await s.getByRole('button', { name: '이어 가기' }).click();
  await expect(s.getByRole('alertdialog')).toContainText('38,900원');
  await s.getByRole('alertdialog').getByRole('button', { name: '이어 가기' }).click();
  await expect(s.getByText('이어 가기로 했어요', { exact: false })).toBeVisible();
});

test('each hazard goes to another kind of place', async ({ page }) => {
  const s = await open(page, 'shelter-finder');
  await s.getByRole('button', { name: '물난리' }).click();
  await expect(s.getByRole('heading', { name: '걸어서 6분, 달빛 주민센터 3층' })).toBeVisible();
  await s.getByRole('button', { name: '더위' }).click();
  await expect(s.getByText('열렸는지 몰라요')).toBeVisible();
});

test('one thing to do at a time, and it works offline', async ({ page }) => {
  const s = await open(page, 'action-guide');
  await state(page, '오프라인');
  await s.getByRole('button', { name: '했어요, 다음' }).click();
  await expect(s.getByRole('heading', { name: '흔들림이 멈추면 가스와 전기를 꺼요' })).toBeVisible();
  await s.getByRole('button', { name: '차 안' }).click();
  await s.getByRole('button', { name: '불', exact: true }).click();
  await expect(s.getByText('불 · 집 안 · 4가지 가운데 1번째')).toBeVisible();
});

test('the kit grows with people and days', async ({ page }) => {
  const s = await open(page, 'emergency-kit');
  await expect(s.getByText('마실 물 34.2L')).toBeVisible();
  await s.getByLabel('식구 수').fill('2');
  await expect(s.getByText('마실 물 22.8L')).toBeVisible();
  await expect(s.getByText('늘 먹는 약 3일치')).toBeVisible();
  await s.getByRole('button', { name: '데우지 않고 먹는 음식 새것으로 바꿨어요' }).click();
  await expect(s.getByText('날이 지났어요')).toBeHidden();
});

test('my safety word waits offline and goes when the line is back', async ({ page }) => {
  const s = await open(page, 'safety-checkin');
  await state(page, '오프라인');
  await s.getByRole('button', { name: '괜찮아요' }).click();
  await expect(s.getByText('내 안부는 아직 못 보냈어요', { exact: false })).toBeVisible();
  await state(page, '정상');
  await expect(s.getByText('식구 4명에게 알렸어요', { exact: false })).toBeVisible();
});

test('the lock screen card starts off and shows only what was picked', async ({ page }) => {
  const s = await open(page, 'emergency-card');
  const lock = s.getByRole('switch', { name: '잠긴 화면에 보이기' });
  await expect(lock).not.toBeChecked();
  await lock.check();
  await s.getByRole('checkbox', { name: '먹는 약 잠긴 화면에 보이기' }).uncheck();
  await s.getByRole('button', { name: '미리 보기' }).click();
  const card = s.getByRole('group', { name: '잠긴 화면에 보이는 모습' });
  await expect(card).toContainText('땅콩, 페니실린');
  await expect(card).not.toContainText('혈압약');
  await expect(card).not.toContainText('고혈압');
});

test('the emergency text is opened, never said to be sent', async ({ page }) => {
  const s = await open(page, 'emergency-call');
  await s.getByRole('button', { name: '말하기 어려우면 문자로' }).click();
  await s.getByRole('button', { name: '갇혔어요' }).click();
  await expect(s.getByText('갇혔어요. 새벽시 은하로 12', { exact: false })).toBeVisible();
  await s.getByRole('button', { name: '문자 앱에서 열기' }).click();
  await expect(s.getByText('보내기는 직접 눌러야 해요', { exact: false })).toBeVisible();
  await state(page, '위치를 모름');
  await expect(s.getByRole('heading', { name: '보이는 간판을 읽어 주세요' })).toBeVisible();
});

test('the beat counts and says when to change hands', async ({ page }) => {
  const s = await open(page, 'first-aid-steps');
  await state(page, '바꿔 할 때');
  await expect(s.getByText('2분이 됐어요', { exact: false })).toBeVisible();
  await s.getByRole('button', { name: '박자 멈추기' }).click();
  await expect(s.getByRole('button', { name: '이어서 하기' })).toBeVisible();
});

test('no reading is not called good', async ({ page }) => {
  const s = await open(page, 'hazard-level');
  await state(page, '값이 없음');
  await expect(s.getByText('좋다는 뜻은 아니에요', { exact: false })).toBeVisible();
});

test('a closed trail cannot be picked and says why', async ({ page }) => {
  const s = await open(page, 'trail-card');
  await expect(s.getByRole('button', { name: '북쪽길 고르기' })).toHaveCount(0);
  await expect(s.getByText('산불 조심 기간이라', { exact: false })).toBeVisible();
  await s.getByRole('button', { name: '능선길 고르기' }).click();
  await expect(s.getByRole('button', { name: '능선길 골랐어요' })).toHaveAttribute('aria-pressed', 'true');
});

test('the height picture moves with arrow keys and has a list twin', async ({ page }) => {
  const s = await open(page, 'elevation-profile');
  const line = s.getByRole('slider');
  await line.focus();
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowRight');
  await expect(line).toHaveAttribute('aria-valuetext', '2km, 높이 300m, 약수터');
  await s.getByRole('button', { name: '구간 목록으로 보기' }).click();
  await expect(s.getByText('가팔라요')).toHaveCount(2);
});

test('ending a hike asks first', async ({ page }) => {
  const s = await open(page, 'hike-tracker');
  await s.getByRole('button', { name: '끝내기' }).click();
  await expect(s.getByRole('alertdialog')).toContainText('5.3km 남았어요');
  await s.getByRole('alertdialog').getByRole('button', { name: '끝내기' }).click();
  await expect(s.getByRole('heading', { name: '걷기를 끝냈어요' })).toBeFocused();
});

test('turning back is counted from the sunset', async ({ page }) => {
  const s = await open(page, 'turnaround-time');
  await expect(s.getByRole('heading', { name: '오전 11시 38분' })).toBeVisible();
  await s.getByLabel('떠나는 때').fill('11:30');
  await expect(s.getByRole('heading', { name: '오후 1시 11분' })).toBeVisible();
  await s.getByLabel('떠나는 때').fill('15:00');
  await expect(s.getByRole('heading', { name: '더 짧은 길을 고르세요' })).toBeVisible();
});

test('the pack takes decimals, keeps unknown weights apart and undoes', async ({ page }) => {
  const s = await open(page, 'pack-weight');
  await s.getByLabel('더 넣을 것').fill('랜턴');
  await s.getByLabel('무게(kg)').pressSequentially('0.5');
  await s.getByRole('button', { name: '넣기' }).click();
  await expect(s.getByRole('heading', { name: '모두 7.9kg' })).toBeVisible();
  await s.getByRole('button', { name: '텐트 빼기' }).click();
  await expect(s.getByRole('heading', { name: '모두 5.5kg' })).toBeFocused();
  await s.getByRole('button', { name: '되돌리기' }).click();
  await expect(s.getByRole('heading', { name: '모두 7.9kg' })).toBeVisible();
  await expect(s.getByText('2.0kg + 모르는 것 1개')).toBeVisible();
});

test('the camp map and the list pick the same site', async ({ page }) => {
  const s = await open(page, 'campsite-picker');
  await s.getByRole('button', { name: /^B2,/ }).click();
  await expect(s.getByRole('radio', { name: /B2/ })).toBeChecked();
  await expect(s.getByText('B2, 2박 모두 56,000원')).toBeVisible();
  await s.getByRole('button', { name: '이 자리 맡기' }).click();
  await expect(s.getByRole('heading', { name: 'B2 자리를 10분 동안 맡아 뒀어요' })).toBeFocused();
});

test('no fire on a hill, and never inside a tent', async ({ page }) => {
  const s = await open(page, 'fire-check');
  await s.getByRole('button', { name: '산이나 숲' }).click();
  await expect(s.getByRole('heading', { name: '여기서는 피우면 안 돼요' })).toBeVisible();
  await expect(s.getByRole('checkbox')).toHaveCount(0);
  await expect(s.getByText('텐트 안에서는 화로도 버너도 켜지 않아요')).toBeVisible();
  await s.getByRole('button', { name: '캠핑장 화로 자리' }).click();
  await expect(s.getByRole('button', { name: '4가지 남았어요' })).toBeDisabled();
});

test('a trail report needs a place and lands on top', async ({ page }) => {
  const s = await open(page, 'trail-report');
  await s.getByRole('button', { name: '본 것 알리기' }).click();
  await s.getByRole('button', { name: '알리기', exact: true }).click();
  await expect(s.getByLabel('어디쯤인가요?')).toBeFocused();
  await s.getByLabel('어디쯤인가요?').fill('쉼터 앞');
  await s.getByRole('button', { name: '알리기', exact: true }).click();
  await expect(s.getByRole('heading', { level: 4 }).first()).toHaveText('쉼터 앞, 얼음');
});

test('deleting photos shows the number, asks and undoes', async ({ page }) => {
  const s = await open(page, 'photo-timeline');
  await s.getByRole('button', { name: '고르기', exact: true }).click();
  await s.getByRole('button', { name: /^촛불 켠 케이크/ }).click();
  await s.getByRole('button', { name: /^나란히 선 세 사람/ }).click();
  await s.getByRole('button', { name: '2장 지우기' }).click();
  await expect(s.getByRole('alertdialog')).toContainText('이 기기에만 있는 사진도');
  await s.getByRole('alertdialog').getByRole('button', { name: '2장 지우기' }).click();
  await expect(s.getByRole('heading', { name: '12월 사진 3장' })).toBeFocused();
  await s.getByRole('button', { name: '되돌리기' }).click();
  await expect(s.getByRole('heading', { name: '12월 사진 5장' })).toBeVisible();
});

test('photo search says why, and what to drop when nothing fits', async ({ page }) => {
  const s = await open(page, 'photo-search');
  await s.getByRole('button', { name: '때, 여름' }).click();
  await expect(s.getByText('2장 찾았어요')).toBeVisible();
  await expect(s.getByText('8월에 찍었어요')).toHaveCount(2);
  await s.getByRole('button', { name: '물건, 강아지' }).click();
  await s.getByRole('button', { name: '강아지 빼기', exact: true }).click();
  await expect(s.getByText('2장 찾았어요')).toBeVisible();
});

test('similar photos: keep, not delete, is what you pick', async ({ page }) => {
  const s = await open(page, 'similar-photos');
  await s.getByRole('button', { name: '달빛산, 12월 14일 모두 남기기' }).click();
  await s.getByRole('button', { name: '1장 지우기 (5MB)' }).click();
  await s.getByRole('alertdialog').getByRole('button', { name: '1장 지우기' }).click();
  await expect(s.getByRole('heading', { name: '1장을 지웠어요' })).toBeFocused();
});

test('faces are off at first, and the same person is asked, not merged', async ({ page }) => {
  const s = await open(page, 'people-album');
  await s.getByRole('button', { name: '켜기' }).click();
  await expect(s.getByRole('heading', { name: '사람 3명' })).toBeVisible();
  await s.getByRole('button', { name: '같은 사람이에요' }).click();
  await expect(s.getByText('140장')).toBeVisible();
  await s.getByRole('button', { name: '되돌리기' }).click();
  await expect(s.getByText('128장')).toBeVisible();
  await s.getByRole('button', { name: '모두 지우고 끄기' }).click();
  await s.getByRole('alertdialog').getByRole('button', { name: '지우고 끄기' }).click();
  await expect(s.getByRole('heading', { name: '사람마다 모아 볼까요?' })).toBeFocused();
});

test('the shared album says who sees it and only mine can go', async ({ page }) => {
  const s = await open(page, 'shared-album');
  await expect(s.getByText('링크를 아는 사람은 누구나 봐요', { exact: false })).toBeVisible();
  await expect(s.getByRole('button', { name: / 빼기$/ })).toHaveCount(1);
  await s.getByRole('button', { name: '링크 끄기' }).click();
  await s.getByRole('alertdialog').getByRole('button', { name: '링크 끄기' }).click();
  await expect(s.getByText('껐어요. 초대한 4명만 봐요.')).toBeVisible();
});

test('adjusting keeps the original and asks before throwing work away', async ({ page }) => {
  const s = await open(page, 'photo-adjust');
  await s.getByLabel('밝기').focus();
  await page.keyboard.press('ArrowRight');
  await expect(s.getByText('+1')).toBeVisible();
  await s.getByRole('button', { name: '나가기' }).click();
  await expect(s.getByRole('alertdialog')).toContainText('원본은 그대로예요');
  await s.getByRole('alertdialog').getByRole('button', { name: '계속 고치기' }).click();
  await s.getByRole('button', { name: '저장', exact: true }).click();
  await expect(s.getByText('원본도 남아 있어요', { exact: false })).toBeVisible();
});

test('a blurry print names a size that fits and adds up', async ({ page }) => {
  const s = await open(page, 'photo-print');
  await s.getByRole('button', { name: '나란히 선 세 사람, 작게 10×15cm 크기로 바꾸기' }).click();
  await expect(s.getByText('흐릴 수 있어요')).toBeHidden();
  await expect(s.getByRole('button', { name: '3,900원 주문하기' })).toBeEnabled();
  await s.getByLabel('노을 지는 바다 장수').fill('');
  await expect(s.getByRole('button', { name: /주문하기/ })).toBeDisabled();
});

test('sharing leaves the place out and hides what was found', async ({ page }) => {
  const s = await open(page, 'photo-share-check');
  await expect(s.getByRole('switch', { name: /찍은 곳 넣기/ })).not.toBeChecked();
  await s.getByRole('button', { name: '가게 간판 가리기' }).click();
  await s.getByRole('button', { name: '1곳 가리고 보내기' }).click();
  await expect(s.getByRole('heading', { name: '모임 채팅방에 보냈어요' })).toBeFocused();
  await expect(s.getByText('찍은 곳은 빼고 보냈어요', { exact: false })).toBeVisible();
});

test('the thirty-two fit a small phone', async ({ page }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 360, height: 780 });
  for (const id of IDS) {
    const s = await open(page, id, 'mobile');
    const wide = await s.evaluate((el) => [...el.querySelectorAll('*')].filter((n) => !n.closest('.cr-scroll, .tr-paper') && !n.classList.contains('wc-visually-hidden') && n.scrollWidth > n.clientWidth + 1 && getComputedStyle(n).overflowX !== 'visible' && n.clientWidth > 1).map((n) => n.className));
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

for (const at of [0, 8, 16, 24]) test(`every sample state opens and comes back to normal: ${IDS[at]} and the next seven`, async ({ page }) => {
  test.setTimeout(120_000);
  let seen = 0;
  for (const id of IDS.slice(at, at + 8)) {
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
  const s = await open(page, 'turnaround-time');
  await page.locator('#skin').selectOption('modern');
  await expect(s.locator('.ai-answer').first()).toHaveCSS('box-shadow', 'none');
  await state(page, '빠듯함');
  await expect(s.locator(".ai-answer[data-kind='wait']")).not.toHaveCSS('box-shadow', 'none');
});
