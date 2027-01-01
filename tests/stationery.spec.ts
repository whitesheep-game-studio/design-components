import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 문구점 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'class-list copy-scale copy-ask refill-match laminate-sheet toy-age bind-page stamp-text'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();
const chip = (s: Stage, group: RegExp, v: string) => s.getByRole('group', { name: group }).getByRole('button', { name: v, exact: true }).click();
const button = (s: Stage, name: string | RegExp) => s.getByRole('button', { name });

const said = (s: Stage, text: string) => expect(s.getByText(text, { exact: true }).first()).toBeVisible();

const tick = (s: Stage, name: string | RegExp) => s.getByRole('checkbox', { name }).check();

const more = async (s: Stage, name: RegExp, n: number) => { for (let i = 0; i < n; i++) await s.getByRole('button', { name }).click(); };

test('a missing item is swapped only when the notice says so', async ({ page }) => {
  const s = await open(page, 'class-list');
  await go(s, '1학년 2반');
  await expect(heading(s)).toHaveText('4가지 남았어요');
  await go(s, '삼각 연필 없음');
  await go(s, '둥근 연필 담음');
  await go(s, '색종이 없음');
  await said(s, '안내문이 정한 물건이라 바꾸지 않아요');
  await expect(button(s, '다 챙겼어요')).toBeDisabled();
  await go(s, '8칸 공책 담음');
  await go(s, '딱풀 담음');
  await go(s, '다 챙겼어요');
  await expect(heading(s)).toHaveText('못 산 것 1가지');
  await said(s, '색종이 1묶음. 적어서 드려요');
});

test('an old notice is told before packing and a missing one is not guessed', async ({ page }) => {
  const s = await open(page, 'class-list');
  await go(s, '1학년 3반');
  await expect(heading(s)).toHaveText('지난해 안내문이에요');
  await go(s, '올해 안내문 보여 달라고 하기');
  await said(s, '다른 반 것으로 짐작해서 담지 않아요');
});

test('the ratio is worked out and one sheet comes before many', async ({ page }) => {
  const s = await open(page, 'copy-scale');
  await expect(heading(s)).toHaveText('141%로 늘려요');
  await chip(s, /원본/, 'B4');
  await expect(heading(s)).toHaveText('115%로 늘려요');
  await chip(s, /뽑을 종이/, 'A4');
  await expect(heading(s)).toHaveText('81%로 줄여요');
  await go(s, '한 장 먼저 뽑기');
  await expect(button(s, /장 뽑기$/)).toHaveCount(0);
  await go(s, '끝이 잘렸어요');
  await expect(heading(s)).toHaveText('78%로 줄여요');
  await go(s, '한 장 먼저 뽑기');
  await go(s, '다 나왔어요');
  await go(s, '10장 뽑기');
  await expect(heading(s)).toHaveText('78%로 10장 뽑았어요');
});

test('a size over what the machine takes is split in two', async ({ page }) => {
  const s = await open(page, 'copy-scale');
  await chip(s, /원본/, 'A6');
  await expect(heading(s)).toHaveText('두 번에 나눠 늘려요');
  await expect(button(s, '한 장 먼저 뽑기')).toBeDisabled();
  await go(s, 'A4 크기로 먼저 늘리기');
  await expect(heading(s)).toHaveText('200%로 늘려요');
});

test('a book needs leave and an identity card is covered and given back', async ({ page }) => {
  const s = await open(page, 'copy-ask');
  await go(s, '책이나 문제집');
  await go(s, '없거나 모르겠어요');
  await expect(heading(s)).toHaveText('이 책은 복사하지 않아요');
  await go(s, '다음 부탁 받기');
  await go(s, '신분증');
  await go(s, '아니거나 몰라요. 가려요');
  await expect(s.getByRole('img', { name: /뒷자리는 가렸어요/ })).toBeVisible();
  await go(s, '복사했어요');
  await tick(s, /원본을/);
  await expect(button(s, '끝내기')).toBeDisabled();
  await tick(s, /잘못 나온/);
  await go(s, '끝내기');
  await expect(heading(s)).toHaveText('원본까지 돌려줬어요');
});

test('a refill is found by its size and tried in the pen', async ({ page }) => {
  const s = await open(page, 'refill-match');
  await state(page, '둘이 비슷함');
  await expect(heading(s)).toHaveText('2가지가 비슷해요');
  await go(s, '젤 심 끼워 보기');
  await tick(s, /들어가요/);
  await expect(button(s, '이 심으로 드리기')).toBeDisabled();
  await go(s, '안 되는 것이 있어요');
  await said(s, '심을 자르거나 스프링을 늘리지 않아요');
  await go(s, '심 재기');
  await more(s, /길이 줄이기/, 9);
  await expect(heading(s)).toHaveText('비슷한 심이 없어요');
});

test('thermal paper and an only original are not laminated', async ({ page }) => {
  const s = await open(page, 'laminate-sheet');
  await go(s, '영수증이나 번호표');
  await expect(heading(s)).toHaveText('이 종이는 넣지 않아요');
  await go(s, '안 하기로 했어요');
  await go(s, '증서나 하나뿐인 사진');
  await go(s, '복사본으로 하기');
  await more(s, /남은 폭 줄이기/, 3);
  await expect(heading(s)).toHaveText('큰 코팅지로 바꿔요');
  await expect(button(s, '종이를 넣었어요')).toBeDisabled();
  await more(s, /남은 폭 늘리기/, 1);
  await go(s, '종이를 넣었어요');
  await tick(s, /막힌 쪽/);
  await tick(s, /한 장만/);
  await expect(button(s, '코팅하기')).toBeDisabled();
  await tick(s, /데워졌/);
  await go(s, '코팅하기');
  await said(s, '원본도 함께 돌려줘요');
});

test('the youngest child counts and a loose battery door is not sold', async ({ page }) => {
  const s = await open(page, 'toy-age');
  await go(s, '둘 다 있어요');
  await more(s, /어린 아이 줄이기/, 3);
  await expect(heading(s)).toHaveText('다른 장난감을 보여 줘요');
  await expect(button(s, '이 나이로 보기')).toHaveCount(0);
  await more(s, /어린 아이 늘리기/, 1);
  await go(s, '이 나이로 보기');
  await go(s, '손으로 열려요');
  await expect(heading(s)).toHaveText('팔지 않고 따로 둬요');
});

test('a swallowed battery stops every other question', async ({ page }) => {
  const s = await open(page, 'toy-age');
  await go(s, /삼켰대요/);
  await expect(s.getByRole('link', { name: '119에 전화' })).toHaveAttribute('href', 'tel:119');
  await said(s, '토하게 하지 않고, 아픈지 기다리지 않아요');
  await expect(button(s, '둘 다 있어요')).toHaveCount(0);
});

test('the ring follows the sheets and nothing is punched before the order is seen', async ({ page }) => {
  const s = await open(page, 'bind-page');
  await expect(heading(s)).toHaveText('10mm 링이 맞아요');
  await more(s, /종이 늘리기/, 2);
  await expect(heading(s)).toHaveText('16mm 링이 맞아요');
  await go(s, '이 링으로 하기');
  await tick(s, /첫 장/);
  await tick(s, /쪽 번호/);
  await expect(button(s, '뚫기 시작하기')).toBeDisabled();
  await tick(s, /묶는 쪽/);
  await go(s, '뚫기 시작하기');
  await more(s, /한 묶음 뚫었어요/, 4);
  await expect(heading(s)).toHaveText('처음부터 끝까지 넘겨 봐요');
  await state(page, '너무 많음');
  await expect(heading(s)).toHaveText('2권으로 나눠요');
});

test('the customer reads every letter before it is carved', async ({ page }) => {
  const s = await open(page, 'stamp-text');
  await go(s, '주민센터에 신고할 도장');
  await chip(s, /재료/, '고무');
  await expect(button(s, '글자 보기')).toBeDisabled();
  await chip(s, /재료/, '나무');
  await go(s, '글자 보기');
  await go(s, '읽었어요: 한');
  await expect(button(s, '새기기')).toHaveCount(0);
  await go(s, '글자가 달라요');
  await s.getByLabel('새길 글자').fill('한소단');
  await go(s, '처음부터 다시 읽기');
  await more(s, /^읽었어요/, 3);
  await go(s, '새기기');
  await expect(heading(s)).toHaveText('종이에 찍어 보여 줘요');
});

test('a carving order that did not go keeps what was read', async ({ page }) => {
  const s = await open(page, 'stamp-text');
  await state(page, '실패');
  await said(s, '새기라는 말이 안 갔어요. 읽은 것은 그대로 있어요');
  await expect(heading(s)).toHaveText('이대로 새길까요?');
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
