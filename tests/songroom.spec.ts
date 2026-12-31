import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 노래방 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'song-stop drink-bring song-time mic-care step-away wake-check howl-fix ear-time'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();
const chip = (s: Stage, group: RegExp, v: string) => s.getByRole('group', { name: group }).getByRole('button', { name: v, exact: true }).click();
const button = (s: Stage, name: string | RegExp) => s.getByRole('button', { name });

const said = (s: Stage, text: string) => expect(s.getByText(text, { exact: true }).first()).toBeVisible();

test('the room that still plays is knocked first, and every room is opened', async ({ page }) => {
  const s = await open(page, 'song-stop');
  await go(s, '불이에요. 노래 모두 끄기');
  await expect(heading(s)).toHaveText('3번 방을 두드려요');
  await chip(s, /연기가 있는 문/, '앞문');
  await said(s, '뒷문으로 나가요');
  for (let i = 0; i < 5; i++) await go(s, '비었어요. 모두 나갔어요');
  await expect(heading(s)).toHaveText('6번 방을 두드려요');
  await go(s, '연기 때문에 못 가요');
  await go(s, '밖에 나온 사람 늘리기');
  await go(s, '13명이 모자라요');
  await expect(heading(s)).toHaveText('13명이 아직 안 나왔어요');
});

test('nobody goes back in, and it opens only after the fire service says so', async ({ page }) => {
  const s = await open(page, 'song-stop');
  await state(page, '안 나온 사람');
  await expect(heading(s)).toHaveText('5명이 아직 안 나왔어요');
  await said(s, '다시 들어가지 않아요. 6번 방에 못 갔다고 말해요');
  await expect(s.getByRole('link', { name: '119에 전화' })).toBeVisible();
  await go(s, '119에 말했어요');
  await expect(heading(s)).toHaveText('밖에서 기다려요');
  await go(s, '소방이 들어가도 된다고 했어요');
  await expect(heading(s)).toHaveText('노래를 다시 틀 수 있어요');
});

test('smoke at every door means close the door and tell the number', async ({ page }) => {
  const s = await open(page, 'song-stop');
  await go(s, '불이에요. 노래 모두 끄기');
  await chip(s, /연기가 있는 문/, '앞문');
  await chip(s, /연기가 있는 문/, '뒷문');
  await expect(heading(s)).toHaveText('문을 닫고 119에 방 번호를 말해요');
  await expect(button(s, '비었어요. 모두 나갔어요')).toHaveCount(0);
});

test('the shop does not keep the bottle, and the time waits', async ({ page }) => {
  const s = await open(page, 'drink-bring');
  await said(s, '맡지 않아요');
  await go(s, '밖에 두러 갔어요');
  await expect(heading(s)).toHaveText('방 시간을 멈췄어요');
  await go(s, '다시 들고 왔어요');
  await expect(s.getByText('12,700', { exact: true })).toBeVisible();
  await go(s, '돌려줬어요');
  await go(s, '본 것과 때 적기');
  await expect(heading(s)).toHaveText('적었어요');
});

test('with a teenager in the room the manager is told first', async ({ page }) => {
  const s = await open(page, 'drink-bring');
  await chip(s, /다른 일이 있나요/, '청소년이 함께 있어요');
  await expect(button(s, '밖에 두러 갔어요')).toBeDisabled();
  await s.getByRole('checkbox').check();
  await go(s, '밖에 두러 갔어요');
  await expect(heading(s)).toHaveText('방 시간을 멈췄어요');
});

test('extra time stops at the hour teenagers leave', async ({ page }) => {
  const s = await open(page, 'song-time');
  await expect(heading(s)).toHaveText('2번 방이 4분 뒤에 끝나요');
  await go(s, /^5번/);
  await said(s, '5분만 넣을 수 있어요. 청소년은 22:00까지예요.');
  await go(s, '덤 5분 넣기 (22:00까지)');
  await said(s, '덤 5분을 넣었어요. 값은 그대로예요');
  await said(s, '덤을 더 넣을 수 없어요. 청소년은 22:00까지예요.');
  await expect(button(s, /^덤 .* 넣기/)).toHaveCount(0);
});

test('a song is played to the end, but not past the teenagers hour', async ({ page }) => {
  const s = await open(page, 'song-time');
  await state(page, '시간이 다 됨');
  await said(s, '부르던 노래는 끝까지 틀고 새 노래는 안 받아요');
  await state(page, '청소년이 나갈 때');
  await said(s, '청소년은 22:00까지예요. 노래가 남았어도 나가요');
  await go(s, '나갔어요. 방이 비었어요');
  await expect(heading(s)).toHaveText('1번 방은 22:41에 끝나요');
});

test('a wet microphone gets no cover', async ({ page }) => {
  const s = await open(page, 'mic-care');
  await go(s, '건전지를 뺐어요');
  await go(s, '머리를 뺐어요');
  await go(s, '머리와 손잡이를 닦았어요');
  await go(s, '젖었거나 모르겠어요');
  await expect(button(s, /덮개를 씌웠어요/)).toHaveCount(0);
  await go(s, '마른 여벌 머리로 바꿨어요');
  await go(s, '새 덮개를 씌웠어요');
  await go(s, '소리가 작아요');
  await said(s, '여벌이 없어요. 마를 때까지 한 개만 내줘요');
  await go(s, '말려 두고 넘어가기');
  await go(s, '피나 토한 것이 묻었어요');
  await go(s, '따로 뒀어요');
  await expect(heading(s)).toHaveText('다른 마이크를 가져와요');
});

test('the worker leaves first, two others take over, and writing can wait', async ({ page }) => {
  const s = await open(page, 'step-away');
  await go(s, '못 나가게 막아요');
  await expect(s.getByRole('link', { name: '112에 전화' })).toBeVisible();
  await go(s, '나왔어요');
  await chip(s, /방에 갈 두 사람/, '최 직원');
  await expect(button(s, '1명 더 골라요')).toBeDisabled();
  await chip(s, /방에 갈 두 사람/, '박 책임자');
  await go(s, '이어받았어요');
  await expect(button(s, '쉬러 가기')).toBeDisabled();
  await chip(s, /쉬는 시간/, '오늘은 그만');
  await go(s, '쉬러 가기');
  await expect(button(s, '책임자에게 보내기')).toBeDisabled();
  await go(s, '나중에 적기');
  await expect(heading(s)).toHaveText('나중에 적어도 돼요');
});

test('a failed send keeps what was written', async ({ page }) => {
  const s = await open(page, 'step-away');
  await state(page, '실패');
  await said(s, '보내지 못했어요. 쓴 글은 그대로 있어요');
  await expect(s.getByLabel('있었던 일')).toHaveValue('6번 방에서 손목을 잡혔어요.');
});

test('a guest who does not wake is not left to sleep', async ({ page }) => {
  const s = await open(page, 'wake-check');
  await go(s, '안 깨요');
  await go(s, '그래도 안 깨요');
  await expect(s.getByRole('link', { name: '119에 전화' })).toBeVisible();
  await go(s, '숨을 쉬어요');
  await expect(heading(s)).toHaveText('옆으로 눕혀요');
  await go(s, '숨이 멎었어요');
  await expect(heading(s)).toHaveText('가슴을 눌러요');
});

test('awake but odd, or not sure, is still 119', async ({ page }) => {
  const s = await open(page, 'wake-check');
  await go(s, '눈을 떴어요');
  await go(s, '모르겠어요');
  await expect(heading(s)).toHaveText('119를 부르고 곁에 있어요');
  await state(page, '멀쩡히 깸');
  await expect(button(s, '방에서 나갔어요')).toBeDisabled();
  await chip(s, /돌아갈 길/, '데리러 와요');
  await go(s, '방에서 나갔어요');
  await expect(heading(s)).toHaveText('방이 비었어요');
});

test('sound goes down before the cause, and stays one step under the howl', async ({ page }) => {
  const s = await open(page, 'howl-fix');
  await go(s, '4칸 줄이기');
  await go(s, '아니요');
  await go(s, '네');
  await expect(heading(s)).toHaveText('머리 아래 손잡이를 잡게 해요');
  await go(s, '고쳤어요. 올려 보기');
  await go(s, '한 칸 올리기');
  await go(s, '한 칸 올리기');
  await go(s, '다시 삐 소리가 나요');
  await expect(heading(s)).toHaveText('소리를 5칸에 둬요');
  await said(s, '6칸에서 다시 났어요. 그보다 낮게 둬요');
});

test('no cause found means another microphone', async ({ page }) => {
  const s = await open(page, 'howl-fix');
  await go(s, '4칸 줄이기');
  for (let i = 0; i < 4; i++) await go(s, '아니요');
  await expect(heading(s)).toHaveText('다른 마이크로 바꿔요');
});

test('three more decibels halve the time left', async ({ page }) => {
  const s = await open(page, 'ear-time');
  await expect(heading(s)).toHaveText('오늘 견딜 만큼에서 75% 찼어요');
  await said(s, '94dB라 15분까지 있을 수 있어요');
  await chip(s, /다음에 갈 방/, '5번 방');
  await said(s, '97dB라 7분까지 있을 수 있어요');
  await chip(s, /다음에 갈 방/, '7번 방');
  await expect(button(s, '있은 시간 더하기')).toBeDisabled();
  await chip(s, /다음에 갈 방/, '5번 방');
  await go(s, '있은 시간 더하기');
  await expect(heading(s)).toHaveText('조용한 일로 바꿔요');
  await expect(button(s, '있은 시간 더하기')).toHaveCount(0);
});

test('ringing ears stop loud work whatever the number says', async ({ page }) => {
  const s = await open(page, 'ear-time');
  await go(s, '귀에서 소리가 나거나 먹먹해요');
  await expect(heading(s)).toHaveText('오늘은 시끄러운 일을 멈춰요');
  await go(s, '다음 날에도 그래요');
  await said(s, '이비인후과에서 귀를 재요. 그때까지 조용한 일을 해요');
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
