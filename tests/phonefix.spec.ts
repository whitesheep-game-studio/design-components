import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 휴대폰 수리점 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'puff-stop wet-halt code-free screw-map heat-lift part-tell twin-check trade-lock'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();
const chip = (s: Stage, group: RegExp, v: string) => s.getByRole('group', { name: group }).getByRole('button', { name: v, exact: true }).click();
const button = (s: Stage, name: string | RegExp) => s.getByRole('button', { name });

const said = (s: Stage, text: string) => expect(s.getByText(text, { exact: true }).first()).toBeVisible();

const tick = (s: Stage, name: string | RegExp) => s.getByRole('checkbox', { name }).check();

const more = async (s: Stage, name: RegExp, n: number) => { for (let i = 0; i < n; i++) await s.getByRole('button', { name }).click(); };

test('a swollen battery comes out only after three checks, and heat starts them again', async ({ page }) => {
  const s = await open(page, 'puff-stop');
  await go(s, '불룩하기만 해요');
  for (const x of ['충전기를 뺐어요', '모래를 담은 쇠통을 옆에 뒀어요', '플라스틱 도구와 장갑을 꺼냈어요']) { await expect(button(s, '배터리 꺼내기')).toBeDisabled(); await tick(s, x); }
  await go(s, '배터리 꺼내기');
  await go(s, '뜨거워졌어요');
  await expect(heading(s)).toHaveText('열지 말고 밖에 둬요');
  await expect(button(s, '배터리 꺼내기')).toHaveCount(0);
  await go(s, '식었고 냄새도 없어요');
  await expect(button(s, '배터리 꺼내기')).toBeDisabled();
});

test('smoke leaves only the way out and the call', async ({ page }) => {
  const s = await open(page, 'puff-stop');
  await go(s, '연기가 나요');
  await expect(heading(s)).toHaveText('모두 나가요');
  await expect(s.getByRole('link', { name: '119에 전화' })).toHaveAttribute('href', 'tel:119');
  await expect(button(s, '식었고 냄새도 없어요')).toHaveCount(0);
});

test('a wet phone is not tried before it was dry long enough', async ({ page }) => {
  const s = await open(page, 'wet-halt');
  await expect(button(s, '껐어요')).toBeDisabled();
  await chip(s, /무엇에 젖었나요/, '잘 몰라요');
  await go(s, '껐어요');
  await said(s, '소금과 설탕이 남으면 빨리 녹슬어요. 오늘 씻어요');
  await go(s, '선을 뗐어요');
  await go(s, '씻었어요');
  await more(s, /말린 시간.*늘리기|늘리기/, 3);
  await expect(button(s, '물기가 안 보여요')).toBeDisabled();
  await more(s, /늘리기/, 1);
  await go(s, '아직 젖었어요');
  await expect(button(s, '물기가 안 보여요')).toBeDisabled();
  await more(s, /늘리기/, 4);
  await go(s, '물기가 안 보여요');
  await go(s, '켜졌어요');
  await expect(heading(s)).toHaveText('자료부터 옮겨요');
});

test('a hot wet battery stops every step', async ({ page }) => {
  const s = await open(page, 'wet-halt');
  await go(s, '배터리가 뜨겁거나 불룩해요');
  await expect(heading(s)).toHaveText('여기서 멈춰요');
  await expect(s.getByRole('button')).toHaveText(['다음 폰 보기']);
});

test('no way asks for the code, and the data question comes first', async ({ page }) => {
  const s = await open(page, 'code-free');
  await expect(button(s, '수리 모드를 켤 수 있어요')).toBeDisabled();
  await chip(s, /자료/, '안 옮겼대요');
  await expect(heading(s)).toHaveText('지워질 수 있다고 말해요');
  await go(s, '비밀번호를 알려 줬어요');
  await expect(heading(s)).toHaveText('적지 않고 돌려줘요');
  await expect(s.locator('.wc input, .wc textarea')).toHaveCount(0);
  await go(s, '돌려줬어요');
  await go(s, '수리 모드를 켤 수 있어요');
  await expect(s.getByRole('img')).toHaveAttribute('aria-label', '사진과 문자가 가려진 폰과 손님');
  await go(s, '손님이 켰어요');
  await go(s, '손님에게 돌려주기');
  await expect(heading(s)).toHaveText('손님이 수리 모드를 꺼요');
});

test('a long screw never goes in', async ({ page }) => {
  const s = await open(page, 'screw-map');
  await go(s, '다 빼서 놓았어요');
  await expect(button(s, '돌려 넣기')).toBeDisabled();
  await chip(s, /잰 길이/, '2.4mm');
  await go(s, '돌려 넣기');
  await said(s, '2.4mm는 길어서 아래 기판을 뚫어요. 이 자리는 1.2mm예요');
  await expect(button(s, '돌려 넣기')).toHaveCount(0);
  await go(s, '빼서 제자리에 놓았어요');
  await expect(heading(s)).toHaveText('1번 자리에 넣어요');
  for (const x of ['1.2mm', '1.2mm', '2.4mm']) { await chip(s, /잰 길이/, x); await go(s, '돌려 넣기'); }
  await chip(s, /잰 길이/, '1.2mm');
  await go(s, '돌려 넣기');
  await expect(heading(s)).toHaveText('이 나사가 아니에요');
});

test('a missing screw is looked for before it is replaced', async ({ page }) => {
  const s = await open(page, 'screw-map');
  await state(page, '하나가 없음');
  await go(s, '못 찾았어요');
  await said(s, '1.2mm를 넣어요. 하나를 못 찾았다고 손님에게도 말해요');
  await go(s, '새 나사를 넣었어요');
  await chip(s, /잰 길이/, '2.4mm');
  await go(s, '돌려 넣기');
  await expect(heading(s)).toHaveText('모두 제자리에 들어갔어요');
});

test('the pick stops at the limit, and lower where the cable is', async ({ page }) => {
  const s = await open(page, 'heat-lift');
  await state(page, '다 봤음');
  await go(s, '아래부터 데우기');
  for (const lim of [3, 3, 3, 2]) {
    await go(s, '만지기에 조금 뜨거워요');
    await expect(button(s, '이쪽이 떨어졌어요')).toBeDisabled();
    await more(s, /늘리기/, lim);
    await expect(button(s, /늘리기/)).toBeDisabled();
    await expect(heading(s)).toHaveText('더 넣지 않아요');
    await go(s, '이쪽이 떨어졌어요');
  }
  await expect(heading(s)).toHaveText('책처럼 천천히 열어요');
});

test('an edge that does not come off is heated again', async ({ page }) => {
  const s = await open(page, 'heat-lift');
  await state(page, '깊이 한도');
  await go(s, '안 떨어져서 다시 데우기');
  await expect(heading(s)).toHaveText('오른쪽 가장자리를 데워요');
  await go(s, '손을 못 댈 만큼 뜨거워요');
  await expect(s.getByRole('button')).toHaveText(['식었어요']);
});

test('no answer is taken before everything was said, and more money is asked again', async ({ page }) => {
  const s = await open(page, 'part-tell');
  await expect(button(s, '다른 점 말하기')).toBeDisabled();
  await chip(s, /^부품/, '호환 부품');
  await go(s, '다른 점 말하기');
  for (const x of [/어떤 부품인지/, /화면 빛깔/, /물 막이/]) { await expect(button(s, '손님이 하기로 했어요')).toBeDisabled(); await tick(s, x); }
  await go(s, '손님이 하기로 했어요');
  await go(s, '돈이 더 들어요');
  await more(s, /늘리기/, 1);
  await go(s, '더 내고 하기로 했어요');
  await said(s, '110,000원보다 더 들면 먼저 물어요');
  await expect(button(s, '다 고쳤어요')).toBeDisabled();
  await chip(s, /뗀 부품/, '돌려받아요');
  await go(s, '다 고쳤어요');
  await said(s, '호환 부품, 110,000원, 보증 3개월');
});

test('a thing that worked before and does not now is opened again', async ({ page }) => {
  const s = await open(page, 'twin-check');
  for (const x of ['안 돼요', '돼요', '돼요', '지금은 못 봐요', '돼요', '돼요']) await go(s, x);
  await said(s, '안 되던 것 1가지, 못 본 것 1가지를 손님에게 보여 줘요');
  await go(s, '고친 다음 다시 보기');
  await said(s, '맡길 때도 안 됐어요');
  for (const x of ['돼요', '안 돼요', '돼요', '안 돼요', '돼요', '돼요']) await go(s, x);
  await said(s, '맡길 때는 됐는데 지금 안 되는 것: 카메라');
  await go(s, '고쳐서 처음부터 다시 보기');
  for (const x of ['돼요', '돼요', '돼요', '안 돼요', '돼요', '돼요']) await go(s, x);
  await said(s, '전부터 그랬는지 알 수 없다고 말할 것: 마이크');
});

test('a phone is bought only after the lookup, the lock and the wipe', async ({ page }) => {
  const s = await open(page, 'trade-lock');
  await go(s, '조회가 안 돼요');
  await expect(button(s, '걸린 것이 없어요')).toHaveCount(0);
  await go(s, '다시 조회하기');
  await go(s, '걸린 것이 없어요');
  await go(s, '아직 잠겨 있어요');
  await said(s, '잠금을 푸는 업체에 맡기지 않아요');
  await go(s, '이제 풀렸어요');
  for (const x of [/유심/, /자료를/, /처음 켜는/]) { await expect(button(s, '등급 정하기')).toBeDisabled(); await tick(s, x); }
  await go(s, '등급 정하기');
  await expect(button(s, '손님이 팔기로 했어요')).toBeDisabled();
  await chip(s, /등급/, 'C등급 120,000원');
  await go(s, '손님이 팔기로 했어요');
  await said(s, 'C등급, 120,000원. 손님 앞에서 지웠다고도 적어요');
});

test('a reported phone goes back without a word of blame', async ({ page }) => {
  const s = await open(page, 'trade-lock');
  await go(s, '분실이나 도난으로 나와요');
  await said(s, '훔쳤다고 말하지 않아요. 통신사에 물어보라고 알려요');
  await expect(s.getByRole('button')).toHaveText(['폰을 돌려줬어요']);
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
