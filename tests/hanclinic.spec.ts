import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 한의원 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'needle-count moxa-watch cup-time needle-faint herb-ask herb-weigh herb-boil herb-drawer'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();
const chip = (s: Stage, group: RegExp, v: string) => s.getByRole('group', { name: group }).getByRole('button', { name: v, exact: true }).click();
const button = (s: Stage, name: string | RegExp) => s.getByRole('button', { name });

test('it is over only when needles put in, taken out and opened packs are the same', async ({ page }) => {
  const s = await open(page, 'needle-count');
  await expect(heading(s)).toHaveText('아직 5개 남았어요');
  await expect(button(s, /모두 뺐다고 적기/)).toHaveCount(0);
  for (let i = 0; i < 4; i++) await go(s, '허리에서 뺀 침 하나 더하기');
  await expect(heading(s)).toHaveText('아직 1개 남았어요');
  await go(s, '더는 안 보여요. 찾기');
  for (const p of ['머리카락 속을', '옷과 수건 밑을', '침대 틈을', '바닥을']) {
    await expect(heading(s)).toHaveText(`${p} 봐요`);
    await go(s, '없어요');
  }
  await expect(heading(s)).toHaveText('의사를 불러요');
  await expect(button(s, /더하기/)).toHaveCount(0);
  await go(s, '불렀어요');
  await go(s, '찾았어요');
  await expect(heading(s)).toHaveText('20개를 모두 뺐어요');
  await go(s, '20개 모두 뺐다고 적기');
  await expect(heading(s)).toHaveText('적었어요');
});

test('one pack too many is asked about before it is over', async ({ page }) => {
  const s = await open(page, 'needle-count');
  await state(page, '봉투가 많음');
  await expect(heading(s)).toHaveText('봉투가 1개 많아요');
  await expect(button(s, /적기/)).toHaveCount(0);
  await go(s, '안 쓴 침을 찾았어요');
  await expect(heading(s)).toHaveText('20개를 모두 뺐어요');
});

test('too hot, or no answer, takes the moxa off at once', async ({ page }) => {
  const s = await open(page, 'moxa-watch');
  await go(s, '답이 없어요');
  await expect(heading(s)).toHaveText('지금 떼요');
  await state(page, '정상');
  await go(s, '뜨겁대요');
  await go(s, '뗐어요');
  await go(s, '부었거나 물집이 있어요');
  await expect(s.getByText('20분 넘게 식혀요. 물집은 터뜨리지 않아요')).toBeVisible();
  await go(s, '식히면서 의사를 불렀어요');
  await go(s, '불이 꺼진 것을 봤어요');
  await expect(heading(s)).toHaveText('끝났어요');
});

test('dull skin is asked about first and looked at, not only asked', async ({ page }) => {
  const s = await open(page, 'moxa-watch');
  await state(page, '느낌이 둔함');
  await go(s, '올려도 된대요');
  await expect(heading(s)).toHaveText('피부를 눈으로 봐요');
  await expect(button(s, '괜찮대요')).toHaveCount(0);
  for (let i = 0; i < 3; i++) await go(s, '그대로예요');
  await expect(heading(s)).toHaveText('시간이 됐어요. 떼요');
});

test('one yes waits for the doctor, and the oldest cup comes off first', async ({ page }) => {
  const s = await open(page, 'cup-time');
  await chip(s, /해당하는 것/, '피를 묽게 하는 약');
  await expect(button(s, /붙이기/)).toHaveCount(0);
  await go(s, '의사에게 묻기');
  await go(s, '의사가 보고 붙였어요');
  await expect(heading(s)).toHaveText('왼 어깨부터 떼요');
  await go(s, '왼 어깨를 뗐어요');
  await go(s, '피가 났어요');
  await expect(heading(s)).toHaveText('버리는 통에 넣어요');
  await go(s, '버리는 통에 넣었어요');
  await expect(heading(s)).toHaveText('오른 어깨부터 떼요');
  await go(s, '오른 어깨를 뗐어요');
  await go(s, '물집이 보여요');
  await expect(heading(s)).toHaveText('터뜨리지 않고 의사를 불러요');
  await go(s, '모두 떼고 의사를 불렀어요');
  await expect(heading(s)).toHaveText('모두 뗐어요');
});

test('no answer goes to 119 before anything else', async ({ page }) => {
  const s = await open(page, 'needle-faint');
  await go(s, '대답이 없어요');
  await expect(heading(s)).toHaveText('지금 119에 전화해요');
  await expect(s.getByRole('link', { name: '119에 전화' })).toBeVisible();
});

test('needles out, lie down, stay, and no one stands up with a needle left', async ({ page }) => {
  const s = await open(page, 'needle-faint');
  await go(s, '대답해요');
  for (let i = 0; i < 7; i++) await go(s, '뺀 침 하나 더하기');
  await go(s, '1개는 눕혀서 뺄게요');
  await go(s, '눕혔어요');
  await go(s, '아직 어지럽대요');
  await expect(heading(s)).toHaveText('의사를 불러요');
  await go(s, '의사가 왔어요');
  await go(s, '나아졌대요');
  await go(s, '서도 괜찮대요');
  await expect(heading(s)).toHaveText('남은 침 1개부터 빼요');
  await expect(button(s, '모두 뺐어요')).toBeDisabled();
  await go(s, '뺀 침 하나 더하기');
  await go(s, '모두 뺐어요');
  await go(s, '다음에는 누워서 맞기로 적기');
  await expect(heading(s)).toHaveText('적었어요');
});

test('not knowing is not the same as none', async ({ page }) => {
  const s = await open(page, 'herb-ask');
  await chip(s, /지금 먹는 약/, '몰라요');
  await chip(s, /건강식품/, '없어요');
  await chip(s, /몸의 일/, '모두 없어요');
  await expect(heading(s)).toHaveText('의사가 볼 것이 1가지예요');
  await expect(button(s, '약재실에 넘기기')).toHaveCount(0);
  await go(s, '의사에게 넘기기');
  await expect(heading(s)).toHaveText('의사가 보고 있어요');
  await expect(button(s, '약재실에 넘기기')).toHaveCount(0);
  await go(s, '처방을 바꿨대요');
  await go(s, '약재실에 넘기기');
  await expect(heading(s)).toHaveText('약재실에 넘겼어요');
});

test('a herb goes in only at the right weight, a poisonous one with a second person', async ({ page }) => {
  const s = await open(page, 'herb-weigh');
  await expect(heading(s)).toHaveText('4g 더 담아요');
  await expect(button(s, /담았어요/)).toHaveCount(0);
  await go(s, '10g 더');
  await expect(heading(s)).toHaveText('6g 덜어 내요');
  for (let i = 0; i < 5; i++) await go(s, '1g 덜');
  await go(s, '당귀 41g 담았어요');
  for (let i = 0; i < 3; i++) await go(s, '10g 더');
  await expect(heading(s)).toHaveText('서랍 이름표를 다시 읽어요');
  await s.getByRole('checkbox').check();
  await go(s, '백수오 30g 담았어요');
  await go(s, '10g 더');
  await expect(heading(s)).toHaveText('다른 사람이 함께 봐요');
  await expect(button(s, /담았어요/)).toHaveCount(0);
  await chip(s, /함께 본 사람/, '박 선생');
  await go(s, '부자 10g 담았어요');
  await go(s, '약재가 없어요');
  await go(s, '의사에게 물었어요');
  await expect(heading(s)).toHaveText('감초만 기다려요');
  await expect(button(s, '탕전실에 넘기기')).toHaveCount(0);
});

test('the label is read first, and a long boil can not be cut short', async ({ page }) => {
  const s = await open(page, 'herb-boil');
  await expect(heading(s)).toHaveText('박하를 지금 넣어요');
  await expect(button(s, '박하를 넣었어요')).toBeDisabled();
  await s.getByRole('checkbox').check();
  await go(s, '박하를 넣었어요');
  await expect(heading(s)).toHaveText('걸러서 옮겨요');
  await go(s, /^가-13/);
  await expect(heading(s)).toHaveText('80분 더 달여요');
  await expect(button(s, '불을 껐어요')).toHaveCount(0);
});

test('missing bags are not filled with water, and burnt medicine is thrown out', async ({ page }) => {
  const s = await open(page, 'herb-boil');
  await state(page, '봉지 모자람');
  await expect(heading(s)).toHaveText('3봉지 모자라요');
  await expect(button(s, '다 담았어요')).toHaveCount(0);
  await state(page, '탐');
  await expect(heading(s)).toHaveText('버리고 다시 달여요');
  await go(s, '버렸어요');
  await expect(heading(s)).toHaveText('솥을 씻어요');
});

test('mould empties the drawer, look-alikes move apart, and a wrong bag is not poured in', async ({ page }) => {
  const s = await open(page, 'herb-drawer');
  await expect(heading(s)).toHaveText('서랍을 모두 비워요');
  await go(s, '모두 비웠어요');
  await expect(heading(s)).toHaveText('산약을 채워요');
  await chip(s, /봉투 이름표/, '일산약');
  await expect(button(s, '채웠어요')).toBeDisabled();
  await chip(s, /봉투 이름표/, '산약');
  await go(s, '채웠어요');
  await expect(heading(s)).toHaveText('백수오와 하수오를 떨어뜨려요');
  await go(s, '다른 칸으로 옮겼어요');
  await expect(heading(s)).toHaveText('당귀를 채워요');
  await state(page, '안 잠김');
  await expect(heading(s)).toHaveText('잠근 곳부터 닫아요');
  await expect(button(s, /^감초/)).toBeDisabled();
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
