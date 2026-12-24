import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 스마트홈·자동차·스포츠·민원 32종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const IDS = 'device-control thermostat home-routine energy-usage energy-flow home-alert door-access device-setup charger-finder charge-session parking-map parking-pay car-status charge-plan car-care roadside-help live-score match-timeline league-table bracket-view lineup-board score-keeper match-join fixture-list service-finder eligibility-check document-checklist application-status certificate-issue street-report tax-bill disaster-alert'.split(' ');

test('a device is on only after it answers, and a silent one stays as it was', async ({ page }) => {
  const s = await open(page, 'device-control');
  const hood = s.getByRole('switch', { name: /부엌 등/ });
  await hood.click();
  await expect(hood).toContainText('켜는 중');
  await expect(hood).toHaveAttribute('aria-checked', 'true');
  const porch = s.getByRole('switch', { name: /현관 등/ });
  await porch.click();
  await expect(s.getByRole('alert')).toContainText('현관 등이 답하지 않아요');
  await expect(porch).toHaveAttribute('aria-checked', 'false');
  await s.getByRole('button', { name: '다시 해 보기' }).click();
  await expect(porch).toHaveAttribute('aria-checked', 'true');
  await expect(s.getByRole('switch', { name: /현관 카메라/ })).toBeDisabled();
});

test('all off keeps the fridge on and can be undone', async ({ page }) => {
  const s = await open(page, 'device-control');
  await s.getByRole('button', { name: '모두 끄기' }).click();
  await expect(s.getByText('2개를 껐어요. 냉장고는 음식이 상할 수 있어서 켜 두었어요.')).toBeVisible();
  await expect(s.getByRole('switch', { name: /냉장고/ })).toHaveAttribute('aria-checked', 'true');
  await s.getByRole('button', { name: '되돌리기' }).click();
  await expect(s.getByRole('switch', { name: /거실 등/ })).toHaveAttribute('aria-checked', 'true');
});

test('a new temperature says how long it takes and how long it stays', async ({ page }) => {
  const s = await open(page, 'thermostat');
  await expect(s.getByText('22도까지 25분쯤 걸려요')).toBeVisible();
  await s.getByRole('button', { name: '0.5도 높이기' }).click();
  await expect(s.getByRole('slider')).toHaveAttribute('aria-valuetext', '22.5도');
  await s.getByRole('radio', { name: /바꿀 때까지 계속/ }).check();
  await expect(s.getByText('바꿀 때까지 22.5도로 두어요.')).toBeVisible();
  await s.getByRole('button', { name: /창문이 열렸다고/ }).click();
  await expect(s.getByText('창문이 열려 있어 난방을 멈췄어요')).toBeVisible();
});

test('a routine reads back as a sentence and a clash cannot be saved', async ({ page }) => {
  const s = await open(page, 'home-routine');
  await s.getByRole('button', { name: '새로 만들기' }).click();
  await expect(s.getByRole('heading', { name: '새로 만들기' })).toBeFocused();
  await expect(s.getByRole('alert')).toContainText('저녁 불 켜기');
  await expect(s.getByRole('button', { name: '저장' })).toBeDisabled();
  await s.getByLabel('언제', { exact: true }).selectOption('밤 11시가 되면');
  await expect(s.getByRole('alert')).toHaveCount(0);
  await s.getByRole('button', { name: '저장' }).click();
  await expect(s.getByRole('article')).toHaveCount(3);
  await expect(s.getByRole('button', { name: '새로 만들기' })).toBeFocused();
});

test('an unfinished day is not compared and the week works as a table', async ({ page }) => {
  const s = await open(page, 'energy-usage');
  await expect(s.getByText(/지난주 하루와 견주지 않아요/)).toBeVisible();
  await s.getByRole('button', { name: /^토요일/ }).click();
  await expect(s.getByText('지난주보다 1.2kWh 더 썼어요')).toBeVisible();
  await s.getByRole('button', { name: '표로 보기' }).click();
  await expect(s.getByRole('row')).toHaveCount(8);
});

test('an outage leads with hours left', async ({ page }) => {
  const s = await open(page, 'energy-flow');
  await expect(s.getByRole('list', { name: '지금 흐르는 전기' }).getByRole('listitem')).toHaveCount(3);
  await s.getByRole('button', { name: '정전' }).click();
  await expect(s.getByRole('alert')).toContainText('14시간쯤 가요');
});

test('smoke cannot be muted and is cleared only after looking', async ({ page }) => {
  const s = await open(page, 'home-alert');
  await expect(s.getByText('지금 집 밖으로 나가세요')).toBeVisible();
  await expect(s.getByRole('button', { name: '소리 끄기' })).toBeDisabled();
  await s.getByRole('button', { name: '이제 괜찮아요' }).click();
  await s.getByRole('button', { name: '직접 봤고 괜찮아요' }).click();
  await expect(s.getByRole('heading', { name: '이제 괜찮다고 적었어요' })).toBeFocused();
  await s.getByRole('button', { name: '물', exact: true }).click();
  await s.getByRole('button', { name: '수도 밸브 잠그기' }).click();
  await expect(s.getByRole('button', { name: '밸브를 잠갔어요' })).toBeDisabled();
});

test('opening the door asks once and a removed key comes back', async ({ page }) => {
  const s = await open(page, 'door-access');
  await s.getByRole('button', { name: '문 열기', exact: true }).click();
  await expect(s.getByRole('button', { name: '네, 문 열기' })).toBeFocused();
  await s.getByRole('button', { name: '네, 문 열기' }).click();
  await expect(s.getByText('열려 있어요')).toBeVisible();
  await s.getByRole('button', { name: '지금 잠그기' }).click();
  await expect(s.getByText('잠겨 있어요')).toBeVisible();
  await s.getByRole('button', { name: '할머니 열쇠 없애기' }).click();
  await s.getByRole('button', { name: '되돌리기' }).click();
  await expect(s.getByRole('button', { name: '할머니 열쇠 없애기' })).toBeVisible();
  await s.getByLabel('상태', { exact: true }).selectOption({ label: '오프라인' });
  await expect(s.getByText('알 수 없어요', { exact: true })).toBeVisible();
});

test('setup goes one step at a time and helps when nothing is found', async ({ page }) => {
  const s = await open(page, 'device-setup');
  await s.getByRole('button', { name: '안 깜빡여요' }).click();
  await expect(s.getByRole('heading', { name: '기기를 못 찾았어요' })).toBeFocused();
  await s.getByRole('button', { name: '다시 찾기' }).click();
  await s.getByRole('radio', { name: /전구/ }).check();
  await s.getByRole('button', { name: '다음' }).click();
  await s.getByRole('button', { name: /잇기/ }).click();
  await expect(s.getByLabel('부를 이름')).toHaveValue('거실 전구');
  await s.getByRole('radio', { name: '현관' }).check();
  await expect(s.getByLabel('부를 이름')).toHaveValue('현관 전구');
  await s.getByRole('button', { name: '마치기' }).click();
  await expect(s.getByRole('heading', { name: '연결했어요' })).toBeFocused();
});

test('chargers fit my car first and a broken one is last', async ({ page }) => {
  const s = await open(page, 'charger-finder');
  await expect(s.getByRole('article')).toHaveCount(3);
  await expect(s.getByRole('article').last()).toContainText('고장');
  await s.getByRole('button', { name: '지금 빈 곳만' }).click();
  await expect(s.getByRole('article')).toHaveCount(1);
});

test('stopping a charge shows the cost first', async ({ page }) => {
  const s = await open(page, 'charge-session');
  await s.getByRole('button', { name: '꽂았어요, 시작하기' }).click();
  await expect(s.getByRole('heading', { name: /80%까지 .* 남았어요/ })).toBeFocused();
  await s.getByRole('button', { name: '멈추기', exact: true }).click();
  await s.getByRole('button', { name: '충전 멈추기' }).click();
  await expect(s.getByRole('heading', { name: '충전을 마쳤어요' })).toBeFocused();
});

test('parking opens a floor with room and remembers the car', async ({ page }) => {
  const s = await open(page, 'parking-map');
  await expect(s.getByRole('button', { name: /지하 2층/ })).toHaveAttribute('aria-pressed', 'true');
  await s.getByRole('radio', { name: '가-6, 넓은 자리, 비었음' }).check({ force: true });
  await s.getByRole('button', { name: '여기에 세웠어요' }).click();
  await expect(s.getByRole('heading', { name: '내 차는 지하 2층 가-6에 있어요' })).toBeFocused();
});

test('the parking fee is broken down and says when to leave', async ({ page }) => {
  const s = await open(page, 'parking-pay');
  await expect(s.getByRole('button', { name: '7,000원 내기' })).toBeVisible();
  await s.getByRole('radio', { name: /달빛 마트 영수증/ }).check();
  await s.getByRole('button', { name: '1,000원 내기' }).click();
  await expect(s.getByRole('heading', { name: '오후 3시 55분까지 나가 주세요' })).toBeFocused();
});

test('the car lists what to look after and locks after it answers', async ({ page }) => {
  const s = await open(page, 'car-status');
  await expect(s.getByRole('heading', { name: '손볼 것 3가지' })).toBeVisible();
  await s.getByRole('button', { name: '문 잠그기' }).click();
  await expect(s.getByRole('button', { name: '잠그는 중' })).toBeDisabled();
  await expect(s.getByRole('heading', { name: '손볼 것 2가지' })).toBeVisible();
});

test('a trip without a stop is called out before leaving', async ({ page }) => {
  const s = await open(page, 'charge-plan');
  await expect(s.getByText('넉넉해요')).toBeVisible();
  await s.getByRole('checkbox', { name: /구름 휴게소/ }).uncheck();
  await expect(s.getByText('닿을 수 없어요')).toBeVisible();
  await expect(s.getByRole('alert')).toContainText('바다마을에 닿기 전에');
});

test('care is ordered by what comes first and moves on when done', async ({ page }) => {
  const s = await open(page, 'car-care');
  await expect(s.getByRole('article').first()).toContainText('1달 지났어요');
  await s.getByRole('button', { name: '실내 공기 거르개 했어요' }).click();
  await expect(s.getByRole('article').first()).toContainText('200km 더 달리면');
  await s.getByRole('button', { name: '되돌리기' }).click();
  await expect(s.getByRole('article').first()).toContainText('1달 지났어요');
});

test('roadside help starts with safety and keeps the place in view', async ({ page }) => {
  const s = await open(page, 'roadside-help');
  await expect(s.getByRole('heading', { name: '먼저 안전한 곳으로 가세요' })).toBeVisible();
  await s.getByRole('button', { name: /다음으로/ }).click();
  await s.getByRole('radio', { name: '사고가 났어요' }).check();
  await expect(s.getByRole('alert')).toContainText('다친 사람이 있는지 먼저');
  await s.getByRole('button', { name: '도와줄 차 부르기' }).click();
  await expect(s.getByRole('heading', { name: '35분쯤 뒤에 도와줄 차가 와요' })).toBeFocused();
  await expect(s.getByText('별빛고속도로 바다 쪽 176km 지점')).toBeVisible();
});

test('a goal is announced and a lost line dates the score', async ({ page }) => {
  const s = await open(page, 'live-score');
  await expect(s.getByText('별빛 FC가 1골 앞서요')).toBeVisible();
  await s.getByRole('button', { name: /골이라고 치기/ }).click();
  await expect(s.getByText('비기고 있어요')).toBeVisible();
  await s.getByLabel('상태', { exact: true }).selectOption({ label: '오프라인' });
  await expect(s.getByText(/오후 3시 26분의 점수예요/)).toBeVisible();
});

test('a cancelled goal stays with its reason', async ({ page }) => {
  const s = await open(page, 'match-timeline');
  await s.getByRole('button', { name: '골', exact: true }).click();
  await expect(s.getByRole('listitem').filter({ hasText: '취소했어요' })).toContainText('오프사이드');
  await s.getByRole('button', { name: '경고' }).click();
  await expect(s.getByText('경고는 없었어요.')).toBeVisible();
});

test('the table says where my team is and why a tie broke', async ({ page }) => {
  const s = await open(page, 'league-table');
  await expect(s.getByText('달무리 SC · 3위')).toBeVisible();
  await expect(s.getByText(/승점이 같아서 골 차이로/)).toBeVisible();
  await expect(s.getByRole('columnheader')).toHaveCount(4);
  await s.getByRole('button', { name: '자세히 보기' }).click();
  await expect(s.getByRole('columnheader')).toHaveCount(8);
});

test('unknown places are named and one team can be followed', async ({ page }) => {
  const s = await open(page, 'bracket-view');
  await expect(s.getByText('8강 4경기 이긴 팀')).toBeVisible();
  await expect(s.getByRole('article', { name: '4강 1경기' })).toContainText('달무리 SC');
  await s.getByLabel('한 팀의 길만 보기').selectOption('별빛 FC');
  await expect(s.getByText(/별빛 FC의 다음 경기는 12월 27일 오후 2시/)).toBeVisible();
  await s.getByLabel('한 팀의 길만 보기').selectOption('노을 시티');
  await expect(s.getByText('노을 시티는 떨어졌어요.')).toBeVisible();
});

test('two presses swap players and a hurt one cannot be picked', async ({ page }) => {
  const s = await open(page, 'lineup-board');
  await expect(s.getByRole('button', { name: /오시내/ })).toBeDisabled();
  await s.getByRole('button', { name: /10번 김하늘/ }).click();
  await s.getByRole('button', { name: /박노을/ }).click();
  await expect(s.getByRole('button', { name: '공격 자리, 7번 박노을' })).toBeVisible();
  await expect(s.getByRole('button', { name: '저장', exact: true })).toBeEnabled();
  await s.getByRole('button', { name: '되돌리기' }).click();
  await expect(s.getByRole('button', { name: '공격 자리, 10번 김하늘' })).toBeVisible();
});

test('a set needs two points between and is closed by hand', async ({ page }) => {
  const s = await open(page, 'score-keeper');
  await s.getByRole('button', { name: /막판이라고/ }).click();
  await expect(s.getByText('한 점이면 이 세트가 끝나요')).toBeVisible();
  await s.getByRole('button', { name: /^바다 1점/ }).click();
  await expect(s.getByText('한 점이면 이 세트가 끝나요')).toHaveCount(0);
  await s.getByRole('button', { name: /^하늘 1점/ }).click();
  await s.getByRole('button', { name: /^하늘 1점/ }).click();
  await s.getByRole('button', { name: '22:20으로 적고 넘어가기' }).click();
  await expect(s.getByRole('heading', { name: '2세트' })).toBeFocused();
});

test('a full game puts me in line with a number', async ({ page }) => {
  const s = await open(page, 'match-join');
  await s.getByRole('button', { name: '토요일 아침 풋살 같이 하기' }).click();
  await expect(s.getByText('1자리 남았어요')).toBeVisible();
  await s.getByRole('button', { name: '일요일 저녁 농구 기다리는 줄에 서기' }).click();
  await expect(s.getByText('3번째로 기다려요', { exact: true })).toBeVisible();
  await s.getByRole('button', { name: '일요일 저녁 농구 거두기' }).click();
  await s.getByRole('button', { name: '거두기', exact: true }).click();
  await expect(s.getByRole('button', { name: '일요일 저녁 농구 기다리는 줄에 서기' })).toBeVisible();
});

test('results stay hidden until asked for', async ({ page }) => {
  const s = await open(page, 'fixture-list');
  await expect(s.getByText('3 : 1')).toHaveCount(0);
  await s.getByRole('button', { name: '12월 20일 일요일 결과 보기' }).click();
  await expect(s.getByText('3 : 1', { exact: true })).toBeVisible();
  await expect(s.getByText(/눈이 많이 와서 미뤘어요/)).toBeVisible();
});

test('everyday words find a service and an empty search says what to do', async ({ page }) => {
  const s = await open(page, 'service-finder');
  await s.getByLabel('찾는 일').fill('이사');
  await expect(s.getByRole('article')).toHaveCount(2);
  await s.getByLabel('찾는 일').fill('여권');
  await expect(s.getByText('"여권"에 맞는 민원이 없어요')).toBeVisible();
  await s.getByRole('button', { name: '모두 보기' }).click();
  await expect(s.getByRole('article')).toHaveCount(5);
});

test('eligibility is only a guess and each answer can be fixed', async ({ page }) => {
  const s = await open(page, 'eligibility-check');
  await s.getByRole('radio', { name: '여덟 살보다 어려요' }).check();
  await s.getByRole('button', { name: '다음' }).click();
  await expect(s.getByRole('heading', { name: '별빛시에 살고 있나요?' })).toBeFocused();
  await s.getByRole('radio', { name: '네' }).check();
  await s.getByRole('button', { name: '다음' }).click();
  await s.getByRole('radio', { name: '잘 모르겠어요' }).check();
  await s.getByRole('button', { name: '결과 보기' }).click();
  await expect(s.getByRole('heading', { name: '확인할 것이 있어요' })).toBeFocused();
  await s.getByRole('button', { name: /다른 돌봄 지원.*답 고치기/ }).click();
  await expect(s.getByRole('radio', { name: '잘 모르겠어요' })).toBeChecked();
});

test('only my papers are counted and a blurry one is caught', async ({ page }) => {
  const s = await open(page, 'document-checklist');
  await expect(s.getByText(/2개만 더 넣으면 돼요/)).toBeVisible();
  await s.getByRole('radio', { name: '내 집이에요' }).check();
  await s.getByRole('button', { name: '통장 앞면 사진이나 파일 넣기' }).click();
  await expect(s.getByRole('alert')).toContainText('글자가 흐려서');
  await s.getByRole('button', { name: '통장 앞면 다시 넣기' }).click();
  await s.getByRole('button', { name: '서류 내기' }).click();
  await expect(s.getByRole('heading', { name: '서류를 냈어요' })).toBeFocused();
});

test('what I owe comes first and a withdrawal can be undone', async ({ page }) => {
  const s = await open(page, 'application-status');
  await expect(s.getByText(/12월 28일까지, 5일 남음/)).toBeVisible();
  await s.getByRole('button', { name: '다시 넣기' }).click();
  await expect(s.getByRole('heading', { name: '서류를 보고 있어요' })).toBeFocused();
  await s.getByRole('button', { name: '신청 거두기' }).click();
  await s.getByRole('button', { name: '거두기', exact: true }).click();
  await s.getByRole('button', { name: '되돌리기' }).click();
  await expect(s.getByRole('heading', { name: '서류를 보고 있어요' })).toBeVisible();
});

test('the back digits stay hidden unless asked and the button names the price', async ({ page }) => {
  const s = await open(page, 'certificate-issue');
  await expect(s.getByText('앞자리 - *******')).toBeVisible();
  await s.getByRole('radio', { name: /가족관계증명서/ }).check();
  await s.getByRole('button', { name: '통 수 더하기' }).click();
  await s.getByRole('button', { name: '2,000원 내고 떼기' }).click();
  await expect(s.getByRole('heading', { name: '가족관계증명서를 뗐어요' })).toBeFocused();
});

test('a live wire goes to the phone and a known place can be joined', async ({ page }) => {
  const s = await open(page, 'street-report');
  await s.getByRole('radio', { name: '전선이 끊어졌어요' }).check({ force: true });
  await expect(s.getByRole('alert')).toContainText('바로 전화하세요');
  await expect(s.getByLabel('어디인가요?')).toHaveCount(0);
  await s.getByRole('radio', { name: '가로등이 꺼졌어요' }).check({ force: true });
  await s.getByRole('button', { name: '알리기', exact: true }).click();
  await expect(s.getByLabel('어디인가요?')).toBeFocused();
  await s.getByRole('button', { name: '지금 여기' }).click();
  await s.getByRole('button', { name: '나도 함께 알리기' }).click();
  await expect(s.getByRole('heading', { name: '함께 알렸어요' })).toBeFocused();
});

test('a bill asks once, splits, and warns what being late costs', async ({ page }) => {
  const s = await open(page, 'tax-bill');
  await expect(s.getByText('12월 31일까지 182,000원')).toBeVisible();
  await s.getByRole('radio', { name: /두 번에 나누어/ }).check();
  await s.getByRole('button', { name: '내러 가기' }).click();
  await expect(s.getByRole('heading', { name: '91,000원을 낼까요?' })).toBeFocused();
  await s.getByRole('button', { name: '91,000원 내기' }).click();
  await expect(s.getByText(/남은 91,000원은 2월 28일까지/)).toBeVisible();
});

test('the alert leads with one act and changes language', async ({ page }) => {
  const s = await open(page, 'disaster-alert');
  await expect(s.getByText('지금 높은 곳으로 가세요')).toBeVisible();
  await s.getByRole('button', { name: 'English' }).click();
  await expect(s.locator('[lang="en"]').getByText('Move to higher ground now')).toBeVisible();
  await s.getByRole('button', { name: /끝났다고 치기/ }).click();
  await expect(s.getByRole('heading', { name: 'The Eunha stream has gone down' })).toBeVisible();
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
  // live-score 는 시간이 흘러 글이 바뀌므로 뺀다.
  for (const id of IDS.filter((i) => i !== 'live-score')) {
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
