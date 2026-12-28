import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 사진관 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'id-photo-fit shot-list group-rows card-copy proof-pick retouch-note photo-consent baby-shoot'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();
const chip = (s: Stage, group: RegExp, v: string) => s.getByRole('group', { name: group }).getByRole('button', { name: v, exact: true }).click();

test('the head length says bigger or smaller, and never says passed', async ({ page }) => {
  const s = await open(page, 'id-photo-fit');
  await go(s, '이 사진으로 저장');
  await expect(s.getByText('쓸 곳을 먼저 골라 주세요')).toBeVisible();
  await chip(s, /쓸 곳/, '여권');
  await expect(heading(s)).toHaveText('머리를 더 크게 찍어요');
  await expect(s.getByRole('button', { name: '이 사진으로 저장' })).toHaveCount(0);
  await go(s, '0.1cm 크게');
  await go(s, '0.1cm 크게');
  await expect(heading(s)).toHaveText('머리 길이는 맞아요');
  await go(s, '이 사진으로 저장');
  await expect(s.getByText('눈으로 보고 골라 주세요')).toHaveCount(3);
  await chip(s, /안경/, '빛이 비쳐요');
  await expect(heading(s)).toHaveText('다시 찍어요');
  await go(s, '다시 찍기');
  for (const [g, v] of [[/안경/, '빛이 없어요'], [/^입$/, '다물었어요'], [/배경/, '고른 흰색이에요']] as const) await chip(s, g, v);
  await expect(s.getByText('마지막은 받는 곳이 보고 정해요', { exact: true })).toBeVisible();
  await expect(s.getByText(/통과/)).toHaveCount(0);
  await go(s, '이 사진으로 저장');
  await expect(heading(s)).toHaveText('저장했어요');
  await state(page, '오래된 사진');
  await expect(s.getByText('5월 20일에 찍어서 11월 20일까지 쓸 수 있었어요', { exact: true })).toBeVisible();
});

test('an absent person moves the photo back, and what is left is shown before the end', async ({ page }) => {
  const s = await open(page, 'shot-list');
  await chip(s, /자리를 비운/, '둘째');
  await expect(heading(s)).toHaveText('부모님 두 분');
  await go(s, '찍었어요');
  await go(s, '찍었어요');
  await expect(heading(s)).toHaveText('둘째 님을 기다려요');
  await go(s, '촬영 끝내기');
  await expect(heading(s)).toHaveText('3장이 남았어요');
  await expect(s.getByRole('listitem')).toHaveCount(3);
  await go(s, '이어서 찍기');
  await chip(s, /자리를 비운/, '둘째');
  await expect(heading(s)).toHaveText('온 가족');
  await go(s, '나중에 찍기');
  await expect(heading(s)).toHaveText('할머니와 아이들');
  for (let i = 0; i < 3; i++) await go(s, '찍었어요');
  await expect(heading(s)).toHaveText('모두 찍었어요');
  await go(s, '온 가족 다시 찍기');
  await expect(heading(s)).toHaveText('온 가족');
  await go(s, '찍었어요');
  await go(s, '촬영 끝내기');
  await expect(heading(s)).toHaveText('촬영을 끝냈어요');
});

test('two taps trade places, and a covered face says who to trade with', async ({ page }) => {
  const s = await open(page, 'group-rows');
  await go(s, /^이모, 뒷줄/);
  await go(s, /^둘째, 앞줄/);
  await expect(heading(s)).toHaveText('둘째 얼굴이 가려요');
  await expect(s.getByRole('button', { name: '둘째, 뒷줄 왼쪽에서 2번째, 얼굴이 가려요' })).toBeVisible();
  await expect(s.getByRole('button', { name: '이 자리로 하기' })).toHaveCount(0);
  await expect(s.getByText(/\d{3}cm|키/)).toHaveCount(0);
  await go(s, '이모 자리와 바꾸기');
  await expect(heading(s)).toHaveText('모두 얼굴이 보여요');
  await go(s, /^할머니, 앞줄/);
  await go(s, /^아버지, 뒷줄/);
  await expect(heading(s)).toHaveText('할머니 자리를 앞줄에 둬요');
  await go(s, '앞줄로 옮기기');
  await chip(s, /찍는 곳/, '어두워요');
  await expect(s.getByText(/적어도 4장을 찍어요/)).toBeVisible();
  await go(s, '이 자리로 하기');
  await expect(heading(s)).toHaveText('이 자리로 찍어요');
});

test('a card is cleared by hand, only after two places match and were opened', async ({ page }) => {
  const s = await open(page, 'card-copy');
  await expect(s.getByRole('button', { name: /비우기/ })).toHaveCount(0);
  await go(s, '밖에 두는 저장 장치로 옮기기');
  await expect(heading(s)).toHaveText('옮기는 중이에요');
  await expect(heading(s)).toHaveText('두 곳의 장수가 같아요');
  await expect(s.getByRole('button', { name: '카드 비우기' })).toHaveCount(0);
  await s.getByRole('checkbox').check();
  await go(s, '카드 비우기');
  await expect(s.getByText('비우면 카드에서는 되돌릴 수 없어요')).toBeVisible();
  await go(s, '그대로 두기');
  await expect(heading(s)).toHaveText('카드는 그대로 있어요');
  await state(page, '장수가 모자람');
  await expect(heading(s)).toHaveText('12장이 모자라요');
  await expect(s.getByRole('button', { name: /비우기/ })).toHaveCount(0);
  await state(page, '비우기 전');
  await go(s, '카드 1 비우기');
  await expect(heading(s)).toHaveText('카드 1을 비웠어요');
});

test('one more photo tells the price at once, and home is as big', async ({ page }) => {
  const s = await open(page, 'proof-pick');
  await expect(s.getByText('원본 파일도 처음 값에 들어 있어요')).toBeVisible();
  for (const n of [1, 3, 4]) await go(s, new RegExp(`^${n}번`));
  await go(s, '이 사진으로 하기');
  await expect(s.getByRole('alert')).toHaveText('1장을 덜 골랐어요. 이대로 하셔도 돼요');
  await go(s, /^5번/);
  await expect(heading(s)).toHaveText('4장을 다 골랐어요');
  await go(s, /^2번/);
  await expect(heading(s)).toHaveText('1장 더 골라서 10,000원이 더해져요');
  await expect(s.getByText('모두 90,000원이에요', { exact: true })).toBeVisible();
  await expect(s.getByText('2번에는 눈을 감은 분이 있어요. 그대로 고르셔도 돼요')).toBeVisible();
  await expect(s.getByText(/추천|인기/)).toHaveCount(0);
  const [a, b] = await Promise.all(['이 사진으로 하기', '집에서 고를게요'].map((x) => s.getByRole('button', { name: x }).boundingBox()));
  expect(Math.abs(a!.width - b!.width)).toBeLessThan(2);
  await go(s, '집에서 고를게요');
  await go(s, '지금 고르기');
  await expect(heading(s)).toHaveText('1장 더 골라서 10,000원이 더해져요');
  await go(s, '이 사진으로 하기');
  await expect(heading(s)).toHaveText('고른 사진을 적었어요');
});

test('nothing is suggested, keeping is a note too, and a passport is not touched', async ({ page }) => {
  const s = await open(page, 'retouch-note');
  await go(s, '이대로 부탁하기');
  await expect(s.getByText(/한 곳을 고르거나/)).toBeVisible();
  await chip(s, /어디/, '볼');
  await chip(s, /어떻게/, '그대로 두기');
  await chip(s, /어디/, '이마');
  await chip(s, /어떻게/, '옅게 하기');
  await expect(s.getByRole('img')).toHaveAccessibleName('사진. 1 볼 그대로 두기, 2 이마 옅게 하기');
  await go(s, '이대로 부탁하기');
  await go(s, '고친 사진 보기');
  await expect(s.getByRole('img')).toHaveCount(2);
  await go(s, '다시 부탁하기');
  await expect(heading(s)).toHaveText('2곳을 적었어요');
  await state(page, '여권 사진');
  await expect(s.getByRole('group')).toHaveCount(0);
  await expect(heading(s)).toHaveText('얼굴을 고치지 않는 사진이에요');
});

test('nothing is on at first, and only a place everyone agreed to is used', async ({ page }) => {
  const s = await open(page, 'photo-consent');
  await expect(s.getByRole('checkbox', { checked: true })).toHaveCount(0);
  await s.getByRole('checkbox', { name: '가게 안 액자' }).check();
  await s.getByRole('checkbox', { name: '광고지' }).check();
  await go(s, '이 2곳은 괜찮아요');
  await s.getByRole('checkbox', { name: '가게 안 액자' }).check();
  await go(s, '이 1곳은 괜찮아요');
  await expect(heading(s)).toHaveText('지안 보호자께 여쭤요');
  await s.getByRole('checkbox', { name: '가게 안 액자' }).check();
  await go(s, '이 1곳은 괜찮아요');
  await expect(s.getByText('아이에게도 묻고 나서 눌러 주세요')).toBeVisible();
  await s.getByRole('checkbox', { name: /지안에게도/ }).check();
  await go(s, '이 1곳은 괜찮아요');
  await expect(heading(s)).toHaveText('1곳에만 써요');
  await go(s, '이대로 적기');
  await go(s, '그만 쓰기');
  await expect(heading(s)).toHaveText('바로 내릴게요');
  await state(page, '정상');
  for (let i = 0; i < 3; i++) await go(s, '모두 안 돼요');
  await expect(heading(s)).toHaveText('아무 데도 쓰지 않아요');
  await expect(s.getByText(/왜|까닭/)).toHaveCount(0);
});

test('someone holds the baby first, and stopping comes before the reason', async ({ page }) => {
  const s = await open(page, 'baby-shoot');
  await expect(s.getByRole('button', { name: '김하늘' })).toHaveCount(0);
  await go(s, '찍기 시작');
  await expect(s.getByText('찍는 사람 말고 한 사람을 골라 주세요')).toBeVisible();
  await chip(s, /붙잡는/, '박서연');
  await chip(s, /자세/, '턱 괴기');
  await go(s, '찍기 시작');
  await expect(s.getByText('먼저 알리고 나서 눌러 주세요')).toBeVisible();
  await s.getByRole('checkbox').check();
  await go(s, '찍기 시작');
  await expect(heading(s)).toHaveText('박서연 님이 붙잡고 있어요');
  await go(s, '멈추기');
  await expect(heading(s)).toHaveText('멈췄어요');
  await expect(s.getByText(/\d+장/)).toHaveCount(0);
  await chip(s, /지금 아기는/, '울어요');
  await expect(heading(s)).toHaveText('보호자께 안겨 드려요');
  await go(s, '다시 찍기');
  await go(s, '이 자세 다 찍었어요');
  await expect(heading(s)).toHaveText('누가 붙잡나요?');
  await state(page, '방이 추움');
  await expect(s.getByRole('button', { name: '찍기 시작' })).toBeDisabled();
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
