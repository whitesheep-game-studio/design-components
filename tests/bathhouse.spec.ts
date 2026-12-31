import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 찜질방·목욕탕 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'heat-stay kiln-air bath-water bath-faint night-stay bath-side locker-open scrub-turn'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();
const chip = (s: Stage, group: RegExp, v: string) => s.getByRole('group', { name: group }).getByRole('button', { name: v, exact: true }).click();
const button = (s: Stage, name: string | RegExp) => s.getByRole('button', { name });

test('the one who stayed too long is called first, and no answer goes to 119', async ({ page }) => {
  const s = await open(page, 'heat-stay');
  await expect(heading(s)).toHaveText('31번을 불러요');
  await go(s, '대답이 없거나 말이 이상해요');
  await go(s, '그래도 대답이 없어요');
  await expect(s.getByRole('link', { name: '119에 전화' })).toBeVisible();
  await go(s, '전화했어요. 옮겼어요');
  await expect(s.getByText('깨어나지 않으면 마실 것을 주지 않아요', { exact: true })).toBeVisible();
  await go(s, '구급대에 맡겼어요');
  await expect(heading(s)).toHaveText('모두 정한 시간 안이에요');
});

test('not knowing is not a no before the hot room', async ({ page }) => {
  const s = await open(page, 'heat-stay');
  await go(s, '걸어서 나왔어요');
  await go(s, '쉬는 곳에 앉았어요');
  await go(s, '58번 손님 들어가기 전에 묻기');
  await go(s, '모르겠어요');
  await expect(heading(s)).toHaveText('뜨겁지 않은 방으로 안내해요');
  await go(s, '안내했어요');
  await go(s, '58번 손님 들어가기 전에 묻기');
  await go(s, '없어요');
  await expect(s.getByText('58번', { exact: true })).toBeVisible();
});

test('one dizzy person clears the room, and nobody goes back in to look', async ({ page }) => {
  const s = await open(page, 'kiln-air');
  await go(s, '머리가 아프거나 어지럽대요');
  await expect(heading(s)).toHaveText('모두 밖으로 나가요');
  await go(s, '밖으로 나왔어요. 사람 세기');
  for (let i = 0; i < 6; i++) await go(s, '밖에 나온 사람 늘리기');
  await go(s, '1명이 모자라요');
  await expect(s.getByText('찾으러 들어가지 않아요. 119에 이 수를 말해요', { exact: true })).toBeVisible();
  await go(s, '119에 1명이라고 말했어요');
  await expect(s.getByText('1명은 소방이 찾아요. 들어가지 않아요', { exact: true }).first()).toBeVisible();
  await go(s, '소방이 왔다 갔어요');
  await expect(button(s, /다시 쟀더니/)).toBeDisabled();
  await s.getByRole('checkbox').check();
  await go(s, /다시 쟀더니/);
  await expect(heading(s)).toHaveText('다시 열었어요');
});

test('a dead sensor closes the room', async ({ page }) => {
  const s = await open(page, 'kiln-air');
  await state(page, '기계 꺼짐');
  await expect(heading(s)).toHaveText('방을 닫아요');
  await go(s, '모두 내보내고 닫기');
  await expect(heading(s)).toHaveText('모두 밖으로 나가요');
});

test('cloudy water is changed, not dosed, and only that tub closes', async ({ page }) => {
  const s = await open(page, 'bath-water');
  await expect(button(s, '잰 것 적기')).toBeDisabled();
  await chip(s, /바닥이 보이나요/, '흐려요');
  await go(s, '잰 것 적기');
  await expect(heading(s)).toHaveText('온탕에서 나오게 해요');
  await go(s, '모두 나왔어요. 닫았어요');
  await expect(heading(s)).toHaveText('물을 갈아요');
  await go(s, '물을 갈았어요');
  await expect(heading(s)).toHaveText('열탕을 재요');
  for (let i = 0; i < 2; i++) { await chip(s, /바닥이 보이나요/, '맑아요'); await go(s, '잰 것 적기'); }
  await expect(heading(s)).toHaveText('기다렸다가 다시 재요');
  await go(s, '30분이 지났어요. 다시 재기');
  await chip(s, /바닥이 보이나요/, '맑아요');
  await go(s, '잰 것 적기');
  await go(s, '잰 때와 함께 적기');
  await expect(heading(s)).toHaveText('적었어요');
});

test('water that is too hot closes the tub', async ({ page }) => {
  const s = await open(page, 'bath-water');
  for (let i = 0; i < 3; i++) await go(s, '온도(38~41도) 늘리기');
  await chip(s, /바닥이 보이나요/, '맑아요');
  await go(s, '잰 것 적기');
  await expect(s.getByText('42도라 데일 수 있어요', { exact: true }).first()).toBeVisible();
});

test('out of the water first, and not sure means no breath', async ({ page }) => {
  const s = await open(page, 'bath-faint');
  await expect(heading(s)).toHaveText('얼굴을 물 밖으로 내요');
  await go(s, '물 밖으로 옮겼어요');
  await go(s, '대답이 없어요');
  await expect(s.getByRole('link', { name: '119에 전화' })).toBeVisible();
  await go(s, '모르겠어요');
  await expect(heading(s)).toHaveText('가슴을 눌러요');
  await go(s, '다른 사람이 전화했어요');
  await go(s, '심장충격기가 왔어요');
  await go(s, '붙였어요. 다시 누르기');
  await go(s, '구급대가 왔어요');
  await go(s, '본 것과 때 적기');
  await expect(heading(s)).toHaveText('적었어요');
});

test('awake people do not go back into the tub', async ({ page }) => {
  const s = await open(page, 'bath-faint');
  await go(s, '물 밖으로 옮겼어요');
  await go(s, '대답해요');
  await expect(s.getByText(/탕에 다시 들어가지 않고/)).toBeVisible();
  await go(s, '다시 대답이 없어요');
  await expect(heading(s)).toHaveText('숨을 쉬나요?');
});

test('a paper needs a call, and no answer means waiting inside', async ({ page }) => {
  const s = await open(page, 'night-stay');
  await go(s, '신분증이 없어요');
  await go(s, '동의서가 있어요');
  await go(s, '안 받아요');
  await expect(heading(s)).toHaveText('밝은 데서 함께 기다려요');
  await go(s, '무섭대요. 다친 데가 보여요');
  await expect(s.getByRole('link', { name: '청소년전화 1388에 전화' })).toBeVisible();
  await expect(s.getByRole('link', { name: '112에 전화' })).toBeVisible();
});

test('months are counted from the birth month, and unknown counts as over', async ({ page }) => {
  const s = await open(page, 'bath-side');
  await chip(s, /^아이$/, '남자아이');
  await s.getByLabel('태어난 해').selectOption('2023');
  await s.getByLabel('태어난 달').selectOption('1');
  await expect(heading(s)).toHaveText('남탕으로 가야 해요');
  await s.getByLabel('태어난 달').selectOption('2');
  await expect(heading(s)).toHaveText('어른과 함께 여탕으로 가요');
  await expect(s.getByText('1달 뒤부터는 남탕으로 가요. 미리 알려요', { exact: true })).toBeVisible();
  await state(page, '모름');
  await go(s, '함께 갈 어른이 없어요');
  await expect(heading(s)).toHaveText('가족 욕실을 먼저 알려요');
});

test('a locker opens after two things and with a second person', async ({ page }) => {
  const s = await open(page, 'locker-open');
  await chip(s, /손님이 말한 것/, '우산');
  await expect(button(s, '1가지 더 들어요')).toBeDisabled();
  await chip(s, /손님이 말한 것/, '책');
  await go(s, '들었어요');
  await chip(s, /함께 볼 직원/, '이 직원');
  await go(s, '말한 것이 있어요');
  await expect(button(s, '새 열쇠 주기')).toBeDisabled();
  for (const c of await s.getByRole('checkbox').all()) await c.check();
  await go(s, '새 열쇠 주기');
  await expect(heading(s)).toHaveText('71번 장을 줘요');
});

test('different things lock the door again', async ({ page }) => {
  const s = await open(page, 'locker-open');
  await state(page, '함께 엶');
  await go(s, '달라요. 잠그기');
  await expect(heading(s)).toHaveText('다시 잠갔어요');
  await go(s, '번호부터 다시 묻기');
  await expect(heading(s)).toHaveText('안에 무엇이 있나요?');
});

test('a bed is cleaned before the next guest, and pain stops at once', async ({ page }) => {
  const s = await open(page, 'scrub-turn');
  await expect(button(s, '준비됐어요')).toBeDisabled();
  for (const c of await s.getByRole('checkbox').all()) await c.check();
  await go(s, '준비됐어요');
  await expect(heading(s)).toHaveText('52번 손님을 불러요');
  await go(s, '왔어요');
  await chip(s, /밀지 않을 데/, '상처');
  await go(s, '그 자리는 빼고 약하게 밀기');
  await expect(s.getByText('52번 손님. 밀지 않을 데: 상처', { exact: true })).toBeVisible();
  await go(s, '아프대요');
  await expect(heading(s)).toHaveText('바로 멈춰요');
  await go(s, '그만하기');
  await go(s, '일어나서 나갔어요');
  await expect(heading(s)).toHaveText('2번 침대를 닦아요');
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
