import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 아파트·이동·방송·공장 32종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'maintenance-bill visitor-parking parcel-room noise-note resident-vote household-check waste-guide meter-reading ride-request pickup-spot driver-arrival trip-share fare-breakdown bike-unlock bike-return last-train title-detail episode-list watch-list continue-watching program-guide live-chat watch-party viewer-profiles work-instruction machine-status equipment-check defect-log downtime-log shift-handover safety-permit near-miss'.split(' ');
const heading = (s: ReturnType<Page['locator']>) => s.getByRole('heading', { level: 3 }).first();

test('the bill says what changed and only says paid after it is paid', async ({ page }) => {
  const s = await open(page, 'maintenance-bill');
  await expect(s.getByText('지난달보다 27,800원 늘었어요')).toBeVisible();
  await s.getByRole('button', { name: '항목 7개 모두 보기' }).click();
  await expect(s.getByRole('row', { name: /장기수선충당금/ })).toBeVisible();
  await s.getByRole('button', { name: '195,700원 내기' }).click();
  await expect(heading(s)).toHaveText('195,700원');
  await expect(heading(s)).toHaveText('195,700원, 냈어요');
  await expect(heading(s)).toBeFocused();
});

test('a visitor car needs a real number and enough hours', async ({ page }) => {
  const s = await open(page, 'visitor-parking');
  await s.getByRole('button', { name: '등록하기' }).click();
  await expect(s.getByLabel('차 번호')).toBeFocused();
  await s.getByLabel('차 번호').fill('77다 1234');
  await s.getByRole('button', { name: '24시간' }).click();
  await expect(s.getByText('등록하면 이번 달에 2시간 남아요')).toBeVisible();
  await s.getByRole('button', { name: '등록하기' }).click();
  await expect(heading(s)).toHaveText('손님 차 2대');
  await s.getByLabel('차 번호').fill('88라 1234');
  await s.getByRole('button', { name: '등록하기' }).click();
  await expect(s.getByText('이번 달에 2시간만 남았어요', { exact: false })).toBeVisible();
});

test('the locker number shows only when asked and picking up can be undone', async ({ page }) => {
  const s = await open(page, 'parcel-room');
  await expect(s.getByText('4827')).toHaveCount(0);
  await s.getByRole('button', { name: '한빛서점 택배 여는 번호 보기' }).click();
  await expect(s.getByText('4827', { exact: true })).toBeVisible();
  await s.getByRole('button', { name: '별빛마켓 택배 찾았어요' }).click();
  await expect(s.getByRole('button', { name: '되돌리기' })).toBeFocused();
  await s.getByRole('button', { name: '되돌리기' }).click();
  await expect(heading(s)).toHaveText('찾을 택배 3개');
});

test('a noise note never names a home', async ({ page }) => {
  const s = await open(page, 'noise-note');
  await s.getByRole('button', { name: '관리실에 부탁하기' }).click();
  await expect(s.getByText('어느 집에서 나는지는 몰라요', { exact: false })).toBeVisible();
  await s.getByRole('button', { name: '이대로 보내기' }).click();
  await expect(heading(s)).toHaveText('관리실에 보냈어요');
  await state(page, '되풀이됨');
  await expect(s.getByRole('link', { name: /이웃사이센터/ })).toHaveAttribute('href', 'tel:16612642');
});

test('a vote shows turnout only until it closes', async ({ page }) => {
  const s = await open(page, 'resident-vote');
  await expect(s.getByText('480집 가운데 212집이 냈어요', { exact: false })).toBeVisible();
  await expect(s.getByText('268집')).toHaveCount(0);
  await s.getByRole('radio', { name: /반대/ }).check();
  await s.getByRole('button', { name: '표 내기' }).click();
  await expect(s.getByText('반대로 냈어요', { exact: false })).toBeVisible();
  await state(page, '끝남');
  await expect(s.getByText('268집')).toBeVisible();
});

test('a home check can be booked again after it was missed', async ({ page }) => {
  const s = await open(page, 'household-check');
  await state(page, '못 만남');
  await expect(s.getByRole('radio', { name: /오후 6시~8시/ })).toBeDisabled();
  await s.getByRole('button', { name: '이때로 정하기' }).click();
  await expect(s.getByText('때를 골라 주세요')).toBeVisible();
  await s.getByRole('radio', { name: /12월 30일/ }).check();
  await s.getByRole('button', { name: '이때로 정하기' }).click();
  await expect(heading(s)).toHaveText('점검 때가 정해졌어요');
});

test('an unknown thing gets no guess', async ({ page }) => {
  const s = await open(page, 'waste-guide');
  await s.getByLabel('버릴 물건').fill('영수증');
  await expect(s.getByRole('heading', { name: '영수증: 쓰레기봉투' })).toBeVisible();
  await s.getByLabel('버릴 물건').fill('고양이 모래');
  await expect(s.getByRole('heading', { name: /아직 몰라요/ })).toBeVisible();
  await s.getByLabel('버릴 물건').fill('병');
  await s.getByRole('button', { name: '유리병', exact: true }).click();
  await expect(s.getByRole('heading', { name: /유리병/ })).toBeFocused();
});

test('a meter number lower than last time stops, a high one asks', async ({ page }) => {
  const s = await open(page, 'meter-reading');
  await s.getByLabel('검은 숫자').fill('1204');
  await s.getByRole('button', { name: '보내기', exact: true }).click();
  await expect(s.getByLabel('검은 숫자')).toBeFocused();
  await s.getByLabel('검은 숫자').fill('1346');
  await s.getByRole('button', { name: '보내기', exact: true }).click();
  await expect(s.getByRole('checkbox')).toBeFocused();
  await s.getByRole('checkbox').check();
  await s.getByRole('button', { name: '보내기', exact: true }).click();
  await expect(heading(s)).toHaveText('수도 62㎥로 보냈어요');
});

test('a ride shows the raised fare first and can be stopped', async ({ page }) => {
  const s = await open(page, 'ride-request');
  await state(page, '값이 오름');
  await expect(s.getByText('밤이라 20% 더 들어요')).toBeVisible();
  await expect(s.getByText('약 17,000원')).toBeVisible();
  await s.getByRole('button', { name: '휠체어' }).click();
  await expect(s.getByRole('radio', { name: /일반 택시/ })).toBeDisabled();
  await s.getByRole('button', { name: '큰 택시 부르기' }).click();
  await expect(heading(s)).toHaveText('가까운 차를 찾고 있어요');
  await s.getByRole('button', { name: '그만 찾기' }).click();
  await page.waitForTimeout(2800);
  await expect(heading(s)).toHaveText('어디로 갈까요?');
});

test('a place where cars cannot stop is closed with a reason', async ({ page }) => {
  const s = await open(page, 'pickup-spot');
  await expect(s.getByRole('radio', { name: /버스 정류장/ })).toBeDisabled();
  await s.getByRole('radio', { name: /은행 앞/ }).check();
  await s.getByRole('button', { name: '큰길 건너 은행 앞에서 타기' }).click();
  await expect(s.getByText('길을 건너요', { exact: false })).toBeVisible();
});

test('the plate is read one by one and stopping asks once', async ({ page }) => {
  const s = await open(page, 'driver-arrival');
  await expect(s.getByLabel('차 번호 3 4 나 7 7 1 0')).toBeVisible();
  await state(page, '도착');
  await s.getByRole('button', { name: '그만 부르기' }).click();
  await expect(page.getByRole('alertdialog')).toContainText('3,000원');
  await page.getByRole('alertdialog').getByRole('button', { name: '기다리기' }).click();
  await expect(heading(s)).toHaveText('차가 왔어요');
});

test('sharing a trip starts with someone and ends at once', async ({ page }) => {
  const s = await open(page, 'trip-share');
  await s.getByRole('button', { name: '나누기 시작' }).click();
  await expect(s.getByText('한 사람 넘게 골라 주세요')).toBeVisible();
  await s.getByLabel('하늘').check();
  await s.getByRole('button', { name: '나누기 시작' }).click();
  await expect(heading(s)).toHaveText('하늘 님이 보고 있어요');
  await s.getByRole('button', { name: '그만 나누기' }).click();
  await expect(heading(s)).toHaveText('이제 아무도 볼 수 없어요');
  await s.getByRole('button', { name: '도움 부르기' }).click();
  await expect(s.getByText('이 화면은 대신 신고하지 않아요', { exact: false })).toBeVisible();
});

test('splitting a fare says who pays the rest', async ({ page }) => {
  const s = await open(page, 'fare-breakdown');
  await state(page, '나눠 내기');
  await expect(s.getByText('다른 2명은 5,660원, 나는 5,680원이에요', { exact: false })).toBeVisible();
  await state(page, '밤 할증');
  await expect(s.getByText('밤 10시부터 11시까지 20%')).toBeVisible();
  await s.getByRole('button', { name: '값이 이상해요' }).click();
  await s.getByRole('radio', { name: /밤 할증/ }).check();
  await s.getByRole('button', { name: '물어보기' }).click();
  await expect(s.getByText('밤 할증을 물어봤어요')).toBeVisible();
});

test('a bike is checked before it opens and a stuck lock promises nothing', async ({ page }) => {
  const s = await open(page, 'bike-unlock');
  await s.getByRole('button', { name: '잠금 풀기' }).click();
  await expect(s.getByLabel('브레이크가 잡혀요')).toBeFocused();
  for (const l of ['브레이크가 잡혀요', '바퀴에 바람이 있어요', '안장이 흔들리지 않아요']) await s.getByLabel(l).check();
  await s.getByRole('button', { name: '잠금 풀기' }).click();
  await expect(heading(s)).toHaveText('잠금이 풀렸어요');
  await state(page, '안 열림');
  await expect(s.getByText('돈이 들지 않은 것을', { exact: false })).toHaveCount(0);
  await s.getByRole('button', { name: '값이 들었는지 보기' }).click();
  await expect(heading(s)).toHaveText('돈이 들지 않은 것을 확인했어요');
});

test('a bike keeps costing until the return is confirmed', async ({ page }) => {
  const s = await open(page, 'bike-return');
  await s.getByRole('button', { name: '잠그고 끝내기' }).click();
  await expect(s.getByText('세운 사진을 찍어 주세요')).toBeVisible();
  await s.getByRole('button', { name: '세운 사진 찍기' }).click();
  await s.getByRole('button', { name: '잠그고 끝내기' }).click();
  await expect(s.getByText('아직 값이 들고 있어요')).toBeVisible();
  await expect(heading(s)).toHaveText('돌려줬어요');
  await state(page, '실패');
  await expect(s.getByText('끝내지 못했어요')).toBeVisible();
});

test('the last train says when to leave and after midnight is today', async ({ page }) => {
  const s = await open(page, 'last-train');
  await expect(heading(s)).toHaveText('밤 11시 44분에 나서세요');
  await expect(s.getByText('오늘 새벽 0시 12분, 구름선 막차')).toBeVisible();
  await state(page, '놓침');
  await expect(s.getByText('밤 버스 N26')).toBeVisible();
});

test('the rest of a story stays hidden until asked', async ({ page }) => {
  const s = await open(page, 'title-detail');
  await expect(s.getByText('풍경 장치였다', { exact: false })).toBeHidden();
  await s.getByRole('button', { name: /뒷이야기 보기/ }).click();
  await expect(s.getByText('풍경 장치였다', { exact: false })).toBeVisible();
  await state(page, '따로 사야 함');
  await expect(s.getByRole('button', { name: '8회 모두 9,900원에 사기' })).toBeVisible();
});

test('episodes offer the next one and can be marked by hand', async ({ page }) => {
  const s = await open(page, 'episode-list');
  await expect(s.getByRole('heading', { name: '3회 다락의 소리' })).toBeVisible();
  await expect(s.getByText('벽 뒤에서', { exact: false })).toHaveCount(0);
  await s.getByRole('button', { name: '3회 봤어요' }).click();
  await expect(s.getByRole('heading', { name: '4회 편지' })).toBeVisible();
  await state(page, '오프라인');
  await expect(s.getByRole('button', { name: '3회 보기', exact: true })).toBeDisabled();
  await expect(s.getByRole('button', { name: '4회 보기', exact: true }).last()).toBeEnabled();
});

test('the watch list picks from what you saved and says why', async ({ page }) => {
  const s = await open(page, 'watch-list');
  await s.getByRole('button', { name: '하나 골라 줘요' }).click();
  await expect(s.getByText('12월 27일에 내려가서 먼저 골랐어요', { exact: false })).toBeVisible();
  await s.getByRole('button', { name: '별빛 우체국 빼기' }).click();
  await expect(s.getByRole('button', { name: '되돌리기' })).toBeFocused();
});

test('two devices ask where to start', async ({ page }) => {
  const s = await open(page, 'continue-watching');
  await state(page, '기기마다 다름');
  await s.getByRole('button', { name: /^12분부터/ }).click();
  await expect(s.getByRole('group', { name: '어디서부터 볼까요?' })).toHaveCount(0);
  await expect(s.getByRole('button', { name: '산이 부르는 소리 2회 보기' })).toBeVisible();
});

test('the guide moves with arrow keys and keeps both times when late', async ({ page }) => {
  const s = await open(page, 'program-guide');
  await s.getByRole('button', { name: /저녁 소식/ }).focus();
  await page.keyboard.press('ArrowDown');
  await expect(s.getByRole('button', { name: /겨울 농구/ })).toBeFocused();
  await state(page, '늦어짐');
  await expect(s.getByText('오후 10시부터 오후 11시 30분까지', { exact: false })).toBeVisible();
});

test('the chat stops when asked and keeps a line that failed', async ({ page }) => {
  const s = await open(page, 'live-chat');
  await s.getByRole('button', { name: '하늘 님의 말 더 보기' }).first().click();
  await s.getByRole('button', { name: '하늘 님의 말 가리기' }).click();
  await expect(s.getByText('하늘 님의 말을 가렸어요. 나에게만', { exact: false })).toBeVisible();
  await state(page, '실패');
  await expect(s.getByRole('button', { name: /다시 보내기/ })).toBeVisible();
  await state(page, '느리게 하기');
  await s.getByLabel('할 말').fill('안녕하세요');
  await page.keyboard.press('Enter');
  await expect(s.getByText(/초 뒤에 또 쓸 수 있어요/)).toBeVisible();
});

test('a watch party names who stopped', async ({ page }) => {
  const s = await open(page, 'watch-party');
  await state(page, '누가 멈춤');
  await expect(heading(s)).toHaveText('바다 님이 멈췄어요');
  await state(page, '뒤처짐');
  await s.getByRole('button', { name: '맞추기', exact: true }).click();
  await expect(heading(s)).toBeFocused();
});

test('leaving the kid screen asks for the number', async ({ page }) => {
  const s = await open(page, 'viewer-profiles');
  await s.getByRole('button', { name: /^별이, / }).click();
  await s.getByRole('button', { name: /^바다, / }).click();
  const pin = s.getByLabel(/어른 화면으로/);
  await expect(pin).toBeFocused();
  await pin.fill('9999');
  await page.keyboard.press('Enter');
  await expect(s.getByText('4번 더 할 수 있어요', { exact: false })).toBeVisible();
  await pin.fill('1234');
  await page.keyboard.press('Enter');
  await expect(s.getByText('지금은 바다의 화면이에요')).toBeVisible();
});

test('a value outside the range does not go on', async ({ page }) => {
  const s = await open(page, 'work-instruction');
  await s.getByRole('button', { name: '다음 단계' }).click();
  await s.getByLabel(/조인 힘/).fill('14.5');
  await s.getByRole('button', { name: '다음 단계' }).click();
  await expect(heading(s)).toHaveText('2. 볼트 네 개를 조여요');
  await s.getByLabel(/조인 힘/).fill('12.4');
  await s.getByRole('button', { name: '다음 단계' }).click();
  await expect(heading(s)).toBeFocused();
  await expect(heading(s)).toHaveText('3. 덮개를 닫아요');
});

test('the longest stop comes first and no signal is its own state', async ({ page }) => {
  const s = await open(page, 'machine-status');
  await expect(s.getByRole('heading', { level: 4 }).first()).toHaveText('3호기 자르기');
  await expect(s.getByText('도는지 섰는지 몰라요', { exact: false })).toBeVisible();
  await s.getByRole('button', { name: '3호기 자르기에 내가 갈게요' }).click();
  await expect(s.getByText('나 님이 가고', { exact: false })).toHaveCount(0);
  await expect(s.getByText('내가 가고 있어요')).toBeVisible();
});

test('a dangerous fault says do not use', async ({ page }) => {
  const s = await open(page, 'equipment-check');
  await s.getByRole('button', { name: '점검 남기기' }).click();
  await expect(s.getByRole('button', { name: '비상 멈춤 버튼, 좋아요' })).toBeFocused();
  await s.getByRole('button', { name: '비상 멈춤 버튼, 이상해요' }).click();
  await expect(s.getByRole('alert')).toContainText('3호기를 쓰지 마세요');
});

test('one press counts one flaw and a run of three warns', async ({ page }) => {
  const s = await open(page, 'defect-log');
  await s.getByRole('button', { name: /^긁힘 하나/ }).click();
  await s.getByRole('button', { name: /^긁힘 하나/ }).click();
  await expect(s.getByText('긁힘이 3번 이어졌어요')).toBeVisible();
  await expect(s.getByText('428개 가운데 5개, 1.2%')).toBeVisible();
  await s.getByRole('button', { name: '하나 되돌리기' }).click();
  await expect(heading(s)).toHaveText('불량 4개');
});

test('a stop can be split into two reasons', async ({ page }) => {
  const s = await open(page, 'downtime-log');
  await s.getByRole('button', { name: '오전 9시 12분 때 나누기' }).click();
  await s.getByLabel('앞쪽은 몇 분인가요?').fill('24');
  await s.getByRole('button', { name: '이렇게 나누기' }).click();
  await expect(s.getByText('1에서 23 사이로 써 주세요')).toBeVisible();
  await s.getByLabel('앞쪽은 몇 분인가요?').fill('10');
  await s.getByRole('button', { name: '이렇게 나누기' }).click();
  await expect(heading(s)).toHaveText('까닭을 적을 것이 3개 있어요');
});

test('a handover is not done until every line was seen', async ({ page }) => {
  const s = await open(page, 'shift-handover');
  await state(page, '받는 중');
  await s.getByRole('button', { name: '받았어요' }).click();
  await expect(s.getByRole('checkbox').first()).toBeFocused();
  for (const c of await s.getByRole('checkbox').all()) await c.check();
  await s.getByRole('button', { name: '받았어요' }).click();
  await expect(heading(s)).toHaveText('오전 조의 일을 받았어요');
});

test('a permit is closed while a reading is out of range and anyone can stop', async ({ page }) => {
  const s = await open(page, 'safety-permit');
  await state(page, '기준 밖');
  await expect(s.getByRole('button', { name: '허가 부탁하기' })).toBeDisabled();
  await s.getByLabel('산소').fill('20.9');
  await s.getByRole('button', { name: '허가 부탁하기' }).click();
  await expect(heading(s)).toHaveText('안전 담당자가 보고 있어요');
  await state(page, '작업 중');
  await s.getByRole('button', { name: '지금 멈추기' }).click();
  await expect(heading(s)).toHaveText('작업을 멈췄어요');
});

test('a near miss takes three choices and says stop first', async ({ page }) => {
  const s = await open(page, 'near-miss');
  await s.getByRole('button', { name: '미끄러질 뻔' }).click();
  await s.getByRole('button', { name: '창고 통로' }).click();
  await s.getByRole('button', { name: '네, 지금도요' }).click();
  await expect(s.getByRole('alert')).toContainText('먼저 멈추고 떨어지세요');
  await s.getByRole('button', { name: '알리기', exact: true }).click();
  await expect(heading(s)).toHaveText('알려 줘서 고마워요');
  await expect(s.getByText('밝히지 않았어요')).toBeVisible();
});

for (const part of [0, 1, 2, 3]) {
  test(`every state fits a 360px phone and stays readable (${part + 1}/4)`, async ({ page }) => {
    test.setTimeout(120_000);
    await page.setViewportSize({ width: 360, height: 800 });
    for (const id of IDS.slice(part * 8, part * 8 + 8)) {
      const s = await open(page, id, 'mobile');
      const pick = s.getByLabel('상태', { exact: true });
      const labels = await pick.locator('option').allTextContents();
      for (const label of labels) {
        await pick.selectOption({ label });
        const bad = await s.evaluate((el) => {
          const out: string[] = [];
          const edge = el.getBoundingClientRect().right + 1;
          for (const n of el.querySelectorAll<HTMLElement>('*')) {
            const r = n.getBoundingClientRect();
            if (!r.width || n.closest('svg') || n.closest('.dy-hours') || n.closest('.wc-visually-hidden') || getComputedStyle(n).clipPath !== 'none') continue;
            if (r.right > edge) out.push(`wide ${n.tagName}.${n.className}`);
            const own = [...n.childNodes].some((c) => c.nodeType === 3 && c.textContent!.trim());
            if (own && n.textContent !== '9:41' && parseFloat(getComputedStyle(n).fontSize) < 12) out.push(`small ${n.tagName} ${n.textContent}`);
          }
          return out.slice(0, 4);
        });
        expect(bad, `${id} · ${label}`).toEqual([]);
      }
    }
  });
}
