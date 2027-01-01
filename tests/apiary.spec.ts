import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 양봉장 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const IDS = 'stinger-out smoker-out queen-seen mite-count honey-ripe strip-days swarm-box bee-loss'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string) => s.getByRole('button', { name, exact: true }).first().click();
const button = (s: Stage, name: string | RegExp) => s.getByRole('button', { name });
const more = async (s: Stage, name: RegExp, n: number) => { for (let i = 0; i < n; i++) await s.getByRole('button', { name }).click(); };

const at = (s: Stage, label: string) => s.getByLabel('상태', { exact: true }).selectOption({ label });
const all = async (s: Stage, locked: string) => { for (const x of await s.getByRole('checkbox').all()) { await expect(button(s, locked)).toBeDisabled(); await x.check(); } };

test('the sting comes out first, and trouble breathing can be said at every step', async ({ page }) => {
  const s = await open(page, 'stinger-out');
  await expect(heading(s)).toHaveText('침을 바로 긁어내요');
  await go(s, '숨이 차거나 두드러기가 났어요');
  await expect(heading(s)).toHaveText('119에 전화하고 눕혀요');
  await go(s, '잘못 눌렀어요');
  await expect(heading(s)).toHaveText('침을 바로 긁어내요');
  for (const label of ['쏘인 데 묻기', '지켜보는 중', '시간이 지남', '병원으로', '마침']) { await at(s, label); await expect(button(s, '숨이 차거나 두드러기가 났어요')).toBeVisible(); }
  await at(s, '숨 묻기');
  await go(s, '그렇거나 모르겠어요');
  await go(s, '숨을 안 쉬거나 모르겠어요');
  await go(s, '다시 숨을 쉬어요');
  await expect(button(s, '잘못 눌렀어요')).toHaveCount(0);
  await go(s, '구급대에 맡겼어요');
  await expect(heading(s)).toHaveText('맡겼어요');
  await go(s, '다음 분 보기');
  await expect(heading(s)).toHaveText('침을 바로 긁어내요');
});

test('a sting in the mouth goes to hospital, and the watch ends only when someone says so', async ({ page }) => {
  const s = await open(page, 'stinger-out');
  await go(s, '침이 안 보여요');
  await go(s, '쏘인 데만 아프대요');
  await go(s, '입 안이나 목이나 눈이에요');
  await expect(heading(s)).toHaveText('지금 응급실로 가요');
  await go(s, '잘못 눌렀어요');
  await go(s, '팔이나 다리 한두 군데예요');
  await more(s, /늘리기/, 5);
  await expect(button(s, '새로 생긴 증상은 없어요')).toBeDisabled();
  await more(s, /늘리기/, 1);
  await expect(heading(s)).toHaveText('정한 시간을 지켜봤어요');
  await go(s, '새로 생긴 증상은 없어요');
  await expect(s).toContainText('나중에 숨이 차거나 두드러기가 나면 바로 119예요');
});

test('a smoker that is still warm is timed again from the start', async ({ page }) => {
  const s = await open(page, 'smoker-out');
  await go(s, '땅이나 풀 위에 있어요');
  await expect(heading(s)).toHaveText('쇠통에 옮기고 그 자리에 물을 부어요');
  await go(s, '옮기고 물을 부었어요');
  await go(s, '막았어요');
  await more(s, /늘리기/, 6);
  await expect(s).toContainText('시간이 지났다고 꺼진 것은 아니에요');
  await go(s, '손등 대 보기');
  await go(s, '아직 따뜻해요');
  await expect(heading(s)).toHaveText('아직 따뜻해서 더 기다려요');
  await expect(button(s, '손등 대 보기')).toBeDisabled();
  await more(s, /늘리기/, 6);
  await go(s, '손등 대 보기');
  await go(s, '다 차가워요');
  await go(s, '재에서 연기가 나요');
  await expect(heading(s)).toHaveText('물을 더 붓고 저어요');
  await expect(button(s, '불이 옮겨붙었어요')).toBeVisible();
  await go(s, '연기가 멎었어요');
  await expect(heading(s)).toHaveText('재를 쇠통에 붓고 물로 적셔요');
  for (const label of ['풀 위에 있음', '식는 중', '대 보는 중', '적시는 중', '차에 실음']) { await at(s, label); await expect(button(s, '불이 옮겨붙었어요')).toBeVisible(); }
  await at(s, '적시는 중');
  await go(s, '불이 옮겨붙었어요');
  await go(s, '잘못 눌렀어요');
  await expect(heading(s)).toHaveText('재를 쇠통에 붓고 물로 적셔요');
  await go(s, '불이 옮겨붙었어요');
  await go(s, '불이 다 꺼졌어요');
  await expect(heading(s)).toHaveText('훈연기가 어디 있나요?');
});

test('eggs end the search, and not seeing the queen does not mean she is gone', async ({ page }) => {
  const s = await open(page, 'queen-seen');
  await go(s, '둘 다 안 보여요');
  await go(s, '앞 판 다시 보기');
  await expect(heading(s)).toHaveText('1번째 판에 무엇이 보이나요?');
  await go(s, '알이 보여요');
  await go(s, '여러 개 있어요');
  await expect(heading(s)).toHaveText('새 여왕벌을 넣지 않아요');
  await go(s, '잘못 봤어요');
  await go(s, '하나씩 있어요');
  await expect(s).toContainText('더 찾지 않고 벌통을 덮어요');
  await go(s, '덮고 다음 벌통 보기');
  await more(s, /둘 다 안 보여요/, 8);
  await expect(heading(s)).toHaveText('알이 든 판을 넣어 봐요');
  await go(s, '그 판을 넣었어요');
  await more(s, /늘리기/, 3);
  await expect(button(s, '그 판 보기')).toBeDisabled();
  await more(s, /늘리기/, 1);
  await go(s, '그 판 보기');
  await go(s, '안 지었어요');
  await expect(heading(s)).toHaveText('여왕벌이 있을 수 있어요');
  await go(s, '잘못 봤어요');
  await go(s, '지었어요');
  await expect(heading(s)).toHaveText('여왕벌이 없는 것으로 봐요');
});

test('mites are counted per 100 bees, and never with the queen in the jar', async ({ page }) => {
  const s = await open(page, 'mite-count');
  await go(s, '있거나 모르겠어요');
  await expect(s.getByRole('button')).toHaveText(['다른 판을 들었어요']);
  await go(s, '다른 판을 들었어요');
  await go(s, '앞뒤 모두 없어요');
  await go(s, '여왕벌이 들어갔어요');
  await expect(heading(s)).toHaveText('흔들지 말고 뚜껑을 열어요');
  await go(s, '모두 돌려보냈어요');
  await go(s, '앞뒤 모두 없어요');
  await go(s, '흔들었어요');
  await expect(s).toContainText('안 셈');
  await expect(button(s, '다 셌어요')).toBeDisabled();
  await more(s, /늘리기/, 9);
  await go(s, '다 셌어요');
  await expect(heading(s)).toHaveText('100마리당 2.7마리예요');
  await go(s, '잘못 셌어요');
  await more(s, /늘리기/, 1);
  await go(s, '다 셌어요');
  await expect(heading(s)).toHaveText('100마리당 3마리예요');
  await expect(s).toContainText('줄이는 일을 시작해요');
});

test('no honey is taken from a hive with medicine, and each frame is measured anew', async ({ page }) => {
  const s = await open(page, 'honey-ripe');
  await go(s, '들었거나 모르겠어요');
  await expect(heading(s)).toHaveText('이 벌통의 꿀은 뜨지 않아요');
  await go(s, '잘못 눌렀어요');
  await go(s, '안 들었고 뺀 지 오래됐어요');
  await all(s, '판마다 재기');
  await go(s, '판마다 재기');
  await expect(button(s, '쟀어요')).toBeDisabled();
  await more(s, /늘리기/, 5);
  await go(s, '쟀어요');
  await expect(heading(s)).toHaveText('2번째 판을 재요');
  await expect(button(s, '쟀어요')).toBeDisabled();
  await more(s, /늘리기/, 6);
  await go(s, '쟀어요');
  await expect(s).toContainText('20.5%라 덜 익었어요');
  await go(s, '돌려놨어요');
  await more(s, /늘리기/, 1);
  await go(s, '선이 흐려요');
  await go(s, '닦고 다시 올렸어요');
  await expect(button(s, '쟀어요')).toBeDisabled();
  for (let i = 0; i < 2; i++) { await more(s, /늘리기/, 1); await go(s, '쟀어요'); }
  await expect(heading(s)).toHaveText('3판을 떠요');
});

test('every strip that went in has to come out, and honey made meanwhile is set apart', async ({ page }) => {
  const s = await open(page, 'strip-days');
  await go(s, '얹혀 있어요');
  await go(s, '통을 내렸어요');
  await expect(button(s, '넣었어요')).toBeDisabled();
  await more(s, /늘리기/, 2);
  await go(s, '넣었어요');
  await more(s, /늘리기/, 5);
  await expect(s).toContainText('7일 남았어요');
  await go(s, '꿀 받을 통을 얹었어요');
  await expect(heading(s)).toHaveText('이 꿀은 먹지도 팔지도 않아요');
  await go(s, '내리고 표시했어요');
  await more(s, /늘리기/, 1);
  await expect(heading(s)).toHaveText('이제 스트립을 빼요');
  await more(s, /늘리기/, 3);
  await expect(heading(s)).toHaveText('너무 오래 뒀어요. 바로 빼요');
  await go(s, '빼기 시작했어요');
  await more(s, /늘리기/, 1);
  await expect(button(s, '다 뺐어요')).toBeDisabled();
  await go(s, '안 보이는 것이 있어요');
  await go(s, '찾았어요, 다시 세기');
  await more(s, /늘리기/, 1);
  await go(s, '다 뺐어요');
  await more(s, /늘리기/, 1);
  await expect(button(s, '약 봉투의 날도 지났어요')).toHaveCount(0);
  await more(s, /늘리기/, 1);
  await go(s, '약 봉투의 날도 지났어요');
  await go(s, '다음 벌통 보기');
  await expect(heading(s)).toHaveText('꿀 받을 통이 얹혀 있나요?');
});

test('a high swarm is left alone, and bees going back mean the queen is still outside', async ({ page }) => {
  const s = await open(page, 'swarm-box');
  await go(s, '높거나 전깃줄이 가까워요');
  await expect(heading(s)).toHaveText('담지 않고 사람만 물러나요');
  await go(s, '낮은 데로 옮겨 앉았어요');
  await go(s, '손이 닿아요');
  await all(s, '상자를 댔어요');
  await go(s, '상자를 댔어요');
  await go(s, '누가 쏘였어요');
  await go(s, '그렇거나 모르겠어요');
  await expect(heading(s)).toHaveText('119에 전화하고 눕혀요');
  await go(s, '숨을 안 쉬거나 모르겠어요');
  await expect(heading(s)).toHaveText('가슴을 눌러요');
  await go(s, '다시 숨을 쉬어요');
  await expect(button(s, '잘못 눌렀어요')).toHaveCount(0);
  await go(s, '구급대에 맡겼어요');
  await expect(heading(s)).toHaveText('가지를 한 번에 세게 털어요');
  await go(s, '털었어요');
  await go(s, '가지로 돌아가요');
  await expect(heading(s)).toHaveText('여왕벌이 아직 밖에 있어요');
  await go(s, '다시 털었어요');
  await go(s, '상자로 들어가요');
  await go(s, '저녁이 됐고 다 들어갔어요');
  await go(s, '떨어진 데로 옮겼어요');
  await expect(heading(s)).toHaveText('떼를 담았어요');
  for (const label of ['너무 높음', '둘레 보기', '터는 중', '틈 보기', '가지로 돌아감', '저녁 기다림', '옮기는 중', '담음']) { await at(s, label); await expect(button(s, '누가 쏘였어요')).toBeVisible(); }
});

test('a sting elsewhere is watched, and the last frame can be looked at again', async ({ page }) => {
  let s = await open(page, 'stinger-out');
  await at(s, '쏘인 데 묻기');
  await go(s, '그 밖의 한두 군데예요');
  await expect(button(s, '새로 생긴 증상은 없어요')).toBeDisabled();
  s = await open(page, 'queen-seen');
  await at(s, '다 봐도 없음');
  await go(s, '앞 판 다시 보기');
  await expect(heading(s)).toHaveText('8번째 판에 무엇이 보이나요?');
});

test('the frames that were put back are the ones shown at the end', async ({ page }) => {
  const s = await open(page, 'honey-ripe');
  await at(s, '덜 익음');
  await go(s, '돌려놨어요');
  for (let i = 0; i < 2; i++) { await more(s, /늘리기/, 1); await go(s, '쟀어요'); }
  await expect(s.getByRole('img').first()).toHaveAccessibleName(/돌려놓은 판 번호: 2$/);
});

test('a wrong number of strips can be corrected without losing the days', async ({ page }) => {
  const s = await open(page, 'strip-days');
  await go(s, '없어요');
  await more(s, /늘리기/, 1);
  await go(s, '넣었어요');
  await more(s, /늘리기/, 6);
  await go(s, '빼기 시작했어요');
  await go(s, '안 보이는 것이 있어요');
  await go(s, '넣은 수 고치기');
  await expect(heading(s)).toHaveText('넣은 수를 다시 적어요');
  await more(s, /늘리기/, 1);
  await go(s, '고쳤어요');
  await expect(heading(s)).toHaveText('넣은 수만큼 세며 빼요');
  await expect(button(s, '다 뺐어요')).toBeDisabled();
  await go(s, '잘못 눌렀어요');
  await expect(heading(s)).toHaveText('이제 스트립을 빼요');
});

test('people come first, then pictures, then the bees are frozen before anything is cleaned', async ({ page }) => {
  const s = await open(page, 'bee-loss');
  await go(s, '그렇거나 모르겠어요');
  await expect(heading(s)).toHaveText('바람을 등지고 모두 물러나요');
  await go(s, '물러났다가 다시 왔어요');
  await go(s, '아니에요, 냄새도 없어요');
  await all(s, '죽은 벌 담기');
  await go(s, '죽은 벌 담기');
  await expect(s).toContainText('안 셈');
  await more(s, /늘리기/, 2);
  await go(s, '어지럽거나 토하는 분이 있어요');
  await expect(heading(s)).toHaveText('119에 전화하고 옷을 갈아입혀요');
  await go(s, '구급대에 맡겼어요');
  await expect(s).toContainText('100마리');
  await go(s, '이만큼밖에 없어요');
  await expect(s).toContainText('적게 담았다고 통에 적어요');
  await go(s, '얼렸어요');
  await go(s, '알렸어요');
  await expect(s).toContainText('벌통을 치우지 않고 꿀도 뜨지 않아요');
  await go(s, '보러 왔다 갔어요');
  await go(s, '다음에 볼 때 처음부터');
  await expect(heading(s)).toHaveText('지금 둘레에서 약을 치고 있나요?');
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
