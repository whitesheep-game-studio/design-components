import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 운전학원 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'drive-fit cabin-setup drive-hours yard-cars road-ahead stall-calm brake-note practice-marks'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();
const chip = (s: Stage, group: RegExp, v: string) => s.getByRole('group', { name: group }).getByRole('button', { name: v, exact: true }).click();
const button = (s: Stage, name: string | RegExp) => s.getByRole('button', { name });

const said = (s: Stage, text: string) => expect(s.getByText(text, { exact: true }).first()).toBeVisible();

test('the instructor answers first, and an unsure answer stops the lesson', async ({ page }) => {
  const s = await open(page, 'drive-fit');
  await said(s, '박 강사 님에게 물어요. 9개 남았어요');
  for (let i = 0; i < 4; i++) await go(s, '아니요');
  await said(s, '김하늘 님에게 물어요. 5개 남았어요');
  await go(s, '모르겠어요');
  await expect(heading(s)).toHaveText('오늘은 운전하지 않아요');
  await s.getByRole('checkbox').check();
  await said(s, '차는 두고 가게 하고 택시나 데리러 올 사람을 불러요.');
  await go(s, '날짜 옮기기');
  await expect(heading(s)).toHaveText('날짜를 옮겼어요');
});

test('an unfit instructor is changed and the new one is asked again', async ({ page }) => {
  const s = await open(page, 'drive-fit');
  await go(s, '네');
  await said(s, '김하늘 님의 교육 시간은 빼지 않아요');
  await go(s, '바꿨어요. 새 강사에게 묻기');
  await said(s, '박 강사 님에게 물어요. 9개 남았어요');
});

test('without the permit it is the yard or another day', async ({ page }) => {
  const s = await open(page, 'drive-fit');
  await state(page, '연습면허 볼 때');
  await go(s, '없거나 못 봤어요');
  await expect(heading(s)).toHaveText('도로에는 못 나가요');
  await go(s, '장내 교육으로 바꾸기');
  await said(s, '장내 교육');
  await expect(heading(s)).toHaveText('물은 것에 걸린 것이 없어요');
});

test('moving the seat sends the mirrors back, and a soft brake keeps the car home', async ({ page }) => {
  const s = await open(page, 'cabin-setup');
  for (let i = 0; i < 5; i++) await go(s, '맞췄어요');
  await expect(heading(s)).toHaveText('안전띠를 직접 매요');
  await go(s, '의자를 또 옮겼어요');
  await expect(heading(s)).toHaveText('거울 세 개를 맞춰요');
  await go(s, '맞췄어요');
  await go(s, '맞췄어요');
  await go(s, '물렁하거나 안 밟혀요');
  await expect(heading(s)).toHaveText('이 차는 떠나지 않아요');
  await go(s, '다른 차로 바꿨어요. 처음부터');
  await expect(heading(s)).toHaveText('의자를 앞뒤로 옮겨요');
});

test('feet that do not reach stop the setup', async ({ page }) => {
  const s = await open(page, 'cabin-setup');
  await go(s, '발이 안 닿아요');
  await expect(button(s, '맞췄어요')).toHaveCount(0);
  await go(s, '방석을 댔어요. 다시 맞추기');
  await expect(heading(s)).toHaveText('의자를 앞뒤로 옮겨요');
});

test('the road waits for the yard, and a booked hour is not a received one', async ({ page }) => {
  const s = await open(page, 'drive-hours');
  await expect(heading(s)).toHaveText('장내 2시간이 남았어요');
  await said(s, '장내부터 마쳐요');
  await said(s, '정한 시간에 세지 않아요');
  await go(s, '장내 예약할 시간 늘리기');
  await expect(button(s, '장내 예약할 시간 늘리기')).toBeDisabled();
  await go(s, '장내 2시간 예약');
  await said(s, '2/4');
  await go(s, '못 왔어요');
  await said(s, '늦거나 못 온 시간은 채우지 않았어요');
  await go(s, '장내 예약할 시간 줄이기');
  await go(s, '장내 1시간 예약');
  await go(s, '받았어요. 칸 채우기');
  await said(s, '3/4');
});

test('a full day books nothing more', async ({ page }) => {
  const s = await open(page, 'drive-hours');
  await state(page, '오늘 다 받음');
  await expect(button(s, /시간 예약$/)).toHaveCount(0);
  await go(s, '다음 날 보기');
  await expect(button(s, '장내 1시간 예약')).toBeEnabled();
  await state(page, '마칠 날이 가까움');
  await said(s, '하루에 2시간씩 받으면 마칠 수 있어요');
});

test('a car waits until the section ahead is empty', async ({ page }) => {
  const s = await open(page, 'yard-cars');
  await said(s, '주차 구간을 기다려요');
  await expect(button(s, '5번 차 가라고 말하기')).toHaveCount(0);
  await go(s, '7번 차 가라고 말하기');
  await go(s, '5번 차 가라고 말하기');
  await said(s, '5번 차에 가라고 말했어요');
});

test('everything stops, each section is looked at, and a person keeps it stopped', async ({ page }) => {
  const s = await open(page, 'yard-cars');
  await go(s, '모두 세우기');
  await expect(heading(s)).toHaveText('출발 구간을 봐요');
  await go(s, '사람이 있어요');
  await expect(heading(s)).toHaveText('사람이 나갈 때까지 그대로 둬요');
  await go(s, '나갔어요');
  for (let i = 0; i < 5; i++) await go(s, '사람이 없어요');
  await expect(heading(s)).toHaveText('한 대씩 다시 움직여요');
  await said(s, '3대가 서 있어요. 앞 구간이 빈 차부터예요');
  await go(s, '7번 차 가라고 말하기');
  await said(s, '2대가 서 있어요. 앞 구간이 빈 차부터예요');
});

test('a lost car keeps its section, and a full yard takes no more', async ({ page }) => {
  const s = await open(page, 'yard-cars');
  await state(page, '이어짐이 끊긴 차');
  await said(s, '자리를 몰라요');
  await said(s, '주차 구간을 기다려요');
  await state(page, '볼 수 있는 만큼 참');
  await said(s, '볼 수 있는 4대가 다 찼어요. 한 대가 나가면 들여요.');
  await expect(button(s, '새 차 들이기')).toHaveCount(0);
});

test('nothing can be pressed while the car moves, and the word comes early', async ({ page }) => {
  const s = await open(page, 'road-ahead');
  await go(s, '떠나기');
  await expect(s.locator('.wc button')).toHaveCount(0);
  await s.getByRole('slider').fill('200');
  await expect(heading(s)).toHaveText('오른쪽이에요. 앞 사거리에서 돌아요');
  await s.getByRole('slider').fill('0');
  await expect(heading(s)).toHaveText('다음은 시속 30 아래로');
});

test('too late to say means straight on', async ({ page }) => {
  const s = await open(page, 'road-ahead');
  await state(page, '말하기 늦음');
  await expect(heading(s)).toHaveText('곧장 가요');
  await s.getByRole('slider').fill('0');
  await said(s, '놓친 것은 잘못으로 세지 않아요');
});

test('brake first, one thing at a time, and look before going', async ({ page }) => {
  const s = await open(page, 'stall-calm');
  await expect(heading(s)).toHaveText('브레이크를 밟아요');
  for (const x of ['비상등을 켜요', '클러치를 끝까지 밟아요', '기어를 가운데 둬요', '시동을 켜요']) { await go(s, '했어요'); await expect(heading(s)).toHaveText(x); }
  await go(s, '켜졌어요');
  await expect(heading(s)).toHaveText('앞, 뒤, 옆을 봐요');
  await go(s, '했어요');
  await go(s, '또 꺼졌어요');
  await expect(heading(s)).toHaveText('브레이크를 밟아요');
});

test('on a hill the hand brake comes in, and stalling again hands over the car', async ({ page }) => {
  const s = await open(page, 'stall-calm');
  await chip(s, /지금 있는 곳과 차/, '언덕이에요');
  await chip(s, /지금 있는 곳과 차/, '클러치가 없어요');
  await go(s, '했어요');
  await go(s, '했어요');
  await expect(heading(s)).toHaveText('손 브레이크를 당겨요');
  await go(s, '했어요');
  await expect(heading(s)).toHaveText('기어를 P에 둬요');
  await state(page, '또 꺼짐');
  for (let i = 0; i < 4; i++) await go(s, '했어요');
  await go(s, '켜졌어요');
  await go(s, '했어요');
  await go(s, '또 꺼졌어요');
  await expect(heading(s)).toHaveText('길가에 세우고 쉬어요');
  await go(s, '옮길 수도 없어요');
  await go(s, '모두 나왔어요');
  await expect(s.getByRole('link', { name: '112에 전화' })).toBeVisible();
});

test('the learner speaks before the reason is picked', async ({ page }) => {
  const s = await open(page, 'brake-note');
  await expect(s.getByRole('group', { name: '그때 있던 것' })).toHaveCount(0);
  for (let i = 0; i < 3; i++) {
    await go(s, '못 봤어요');
    await expect(button(s, /다음 자리|다 봤어요/)).toBeDisabled();
    await chip(s, /그때 있던 것/, '강사가 일찍 밟음');
    await chip(s, /다음에 볼 것 하나/, '신호 먼저 찾기');
    await go(s, /다음 자리|다 봤어요/);
  }
  await s.getByRole('checkbox').check();
  await go(s, '적고 책임자에게 알리기');
  await expect(heading(s)).toHaveText('적었어요');
});

test('while the car moves only the place is kept', async ({ page }) => {
  const s = await open(page, 'brake-note');
  await state(page, '차가 움직임');
  await expect(s.locator('.wc button')).toHaveCount(0);
});

test('a stop item comes before a high score', async ({ page }) => {
  const s = await open(page, 'practice-marks');
  await expect(heading(s)).toHaveText('연습 점수 83점');
  await chip(s, /바로 멈출 일/, '안전띠를 안 맴');
  await expect(heading(s)).toHaveText('바로 멈출 일이 있었어요');
  await said(s, '안전띠를 안 맴. 점수가 83점이어도 시험이면 멈춰요');
});

test('a wrong mark is taken off and still noted', async ({ page }) => {
  const s = await open(page, 'practice-marks');
  await chip(s, /깎인 것 더하기/, '급하게 멈춤');
  await chip(s, /깎인 것 더하기/, '급하게 멈춤');
  await said(s, '연습 점수 69점');
  await said(s, '70점에서 1점 모자라요. 연습이라 시험 결과와 달라요');
  await go(s, '급하게 멈춤 하나 빼기');
  await expect(heading(s)).toHaveText('연습 점수 76점');
  await said(s, '뺀 것도 남겨요: 급하게 멈춤');
  await expect(button(s, '연습 기록 적기')).toBeDisabled();
  await chip(s, /다음에 연습할 것 하나/, '늦게 떠남');
  await go(s, '연습 기록 적기');
  await said(s, '다음에는 늦게 떠남부터 연습해요');
});

for (const platform of ['web', 'mobile', 'windows', 'macos']) {
  test(`${platform}: every state fits a 360px phone`, async ({ page }) => {
    test.slow();
    await page.setViewportSize({ width: 360, height: 800 });
    for (const id of IDS) {
      const s = await open(page, id, platform);
      const pick = s.getByLabel('상태', { exact: true });
      for (const label of await pick.locator('option').allTextContents()) {
        await pick.selectOption({ label });
        const wide = await s.locator('.wc').first().evaluate((e) => [...e.querySelectorAll('*')].filter((x) => x.getBoundingClientRect().right > e.getBoundingClientRect().right + 1).length);
        expect(wide, `${id} ${label}`).toBe(0);
      }
    }
  });
}
