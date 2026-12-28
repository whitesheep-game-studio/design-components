import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 꽃집 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'bouquet-ask stem-picker ribbon-write flower-swap wreath-order surprise-drop vase-care flower-cooler'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();

const chip = (s: Stage, group: RegExp, v: string) => s.getByRole('group', { name: group }).getByRole('button', { name: v, exact: true }).click();

test('nothing is picked for the buyer, and a cat keeps lilies out', async ({ page }) => {
  const s = await open(page, 'bouquet-ask');
  await expect(s.locator('.wc input:checked, .wc [aria-pressed=true]')).toHaveCount(0);
  await go(s, '꽃다발 맡기기');
  await expect(s.getByText('누구에게 드릴지 골라 주세요')).toBeVisible();
  await chip(s, /누구에게/, '부모님');
  await s.getByRole('radio', { name: /20,000원/ }).check();
  await expect(s.getByText(/작은 한 손 꽃을 만들어요/)).toBeVisible();
  await chip(s, /빛깔/, '가게에 맡길게요');
  await go(s, /꽃다발 맡기기/);
  await expect(s.getByText(/고양이가 있는지 골라 주세요/)).toBeVisible();
  await chip(s, /고양이/, '잘 모르겠어요');
  await expect(s.getByText(/백합 종류는 넣지 않아요\. /)).toBeVisible();
  await chip(s, /언제/, '내일 오후 3시');
  await go(s, '20,000원 꽃다발 맡기기');
  await expect(heading(s)).toHaveText('꽃다발을 맡겼어요');
  await expect(s.getByText('백합 종류', { exact: true })).toBeVisible();
});

test('the wrapping cost is there from the start and stock is the limit', async ({ page }) => {
  const s = await open(page, 'stem-picker');
  await expect(s.locator('.gg-sum b')).toHaveText('5,000원');
  await go(s, '묶어 주세요');
  await expect(s.getByText('꽃을 한 송이라도 담아 주세요')).toBeVisible();
  for (let i = 0; i < 3; i++) await go(s, '카네이션 담은 수 더하기');
  await expect(s.getByRole('button', { name: '카네이션 담은 수 더하기' })).toBeDisabled();
  await expect(s.getByText('남은 3송이를 다 담았어요')).toBeVisible();
  await expect(s.locator('.gg-sum b')).toHaveText('11,000원');
  await expect(s.getByText('다 팔렸어요')).toBeVisible();
  await expect(s.getByText(/이틀쯤 볼 수 있어요/)).toBeVisible();
});

test('changing the occasion clears the words, and names are read before printing', async ({ page }) => {
  const s = await open(page, 'ribbon-write');
  await chip(s, /어떤 자리/, '축하');
  await s.getByRole('radio', { name: '축 결혼' }).check();
  await chip(s, /어떤 자리/, '조문');
  await expect(s.locator('.wc input:checked')).toHaveCount(0);
  await expect(s.getByRole('radio', { name: '축 결혼' })).toHaveCount(0);
  await s.getByRole('radio', { name: /깊은 위로/ }).check();
  await s.getByLabel('보내는 분').fill('한여름');
  await go(s, '리본 뽑기');
  await expect(s.getByText('한 글자씩 본 뒤에 눌러 주세요')).toBeVisible();
  await s.getByLabel(/받아 적은 것과/).check();
  await s.getByLabel('보내는 분').fill('한여름 일동');
  await expect(s.getByLabel(/받아 적은 것과/)).not.toBeChecked();
  await expect(s.getByRole('img', { name: '오른쪽 리본 깊은 위로를 드립니다. 왼쪽 리본 한여름 일동' })).toBeVisible();
  await s.getByLabel(/받아 적은 것과/).check();
  await go(s, '리본 뽑기');
  await expect(heading(s)).toHaveText('리본을 뽑았어요');
  await go(s, '고쳐서 다시 뽑기');
  await expect(s.getByLabel('보내는 분')).toHaveValue('한여름 일동');
});

test('a swap is asked, never picked, and the money back is one of the ways', async ({ page }) => {
  const s = await open(page, 'flower-swap');
  await expect(s.locator('.wc input:checked')).toHaveCount(0);
  await go(s, '답 보내기');
  await expect(s.getByText('하나를 골라 주세요')).toBeVisible();
  await s.getByRole('radio', { name: /장미로 바꾸기/ }).check();
  await go(s, '분홍 장미로 바꾸기로 답하기');
  await expect(heading(s)).toHaveText('바꿔서 만들게요');
  await go(s, '다시 고르기');
  await s.getByRole('radio', { name: /돈 돌려받기/ }).check();
  await go(s, '돈 돌려받기로 답하기');
  await expect(heading(s)).toHaveText('돈을 돌려드려요');
  await expect(s.getByText('50,000원', { exact: true })).toBeVisible();
  await state(page, '답이 없음');
  await go(s, '다시 고르기');
  await expect(s.getByRole('radio')).toHaveCount(4);
});

test('the hall comes first, and a reused wreath says so by its name', async ({ page }) => {
  const s = await open(page, 'wreath-order');
  await go(s, '화환 보내기');
  await expect(s.getByText('식장을 골라 주세요')).toBeVisible();
  await chip(s, /식장/, '별빛 예식장');
  await s.getByRole('radio', { name: /3단 화환/ }).check();
  await chip(s, /식장/, '하늘 장례식장');
  await expect(s.getByRole('radio', { name: /3단 화환/ })).toBeDisabled();
  await expect(s.locator('.wc input:checked')).toHaveCount(0);
  await s.getByRole('radio', { name: /1단 화환, 재사용 화환/ }).check();
  await go(s, '50,000원 화환 보내기');
  await expect(s.getByText('받는 분 이름을 적어 주세요')).toBeVisible();
  await s.getByRole('textbox', { name: '받는 분' }).fill('한가을');
  await s.getByLabel('빈소').fill('3호실');
  await go(s, '50,000원 화환 보내기');
  await expect(s.getByText('1단 화환, 재사용 화환, 50,000원')).toBeVisible();
  await state(page, '너무 늦음');
  await expect(s.getByRole('radio')).toHaveCount(0);
  await go(s, '위로 카드 보내기');
  await expect(s.getByText(/오늘 문자로 보내요/)).toBeVisible();
});

test('the giver is not named, nobody lies, and the address goes away', async ({ page }) => {
  const s = await open(page, 'surprise-drop');
  await expect(s.getByText(/1204호/)).toBeVisible();
  await go(s, /전화하기/);
  await go(s, '누가 보냈는지 물으세요');
  await expect(s.getByText(/말하지 않기로 약속했어요/)).toBeVisible();
  await go(s, '집에 안 계신대요');
  await go(s, '여기에 두었어요');
  await expect(s.getByText('받는 분께 여쭤 보고 골라 주세요')).toBeVisible();
  await s.getByRole('radio', { name: /경비실/ }).check();
  await go(s, '여기에 두었어요');
  await expect(heading(s)).toHaveText('말씀하신 곳에 두었어요');
  await expect(s.getByText(/1204호/)).toHaveCount(0);
  await state(page, '받지 않음');
  await expect(s.getByText(/더 권하지 않아요/)).toBeVisible();
});

test('a cat and a lily go to the vet at once, and nothing counts streaks', async ({ page }) => {
  const s = await open(page, 'vase-care');
  await s.getByLabel(/물을 새로 갈기/).check();
  await expect(heading(s)).toHaveText('오늘 할 것 2가지');
  await chip(s, /고양이/, '있어요');
  await go(s, '먹었거나 꽃가루가 묻었어요');
  await expect(heading(s)).toHaveText('지금 동물병원에 전화하세요');
  await expect(s.getByRole('link', { name: /동물병원에 전화하기/ })).toHaveAttribute('href', /^tel:/);
  await state(page, '시듦');
  await expect(s.getByText(/잘못이 아니에요/)).toBeVisible();
  await expect(s.getByText(/연속/)).toHaveCount(0);
});

test('a warm cooler comes first, and a person decides on each bucket', async ({ page }) => {
  const s = await open(page, 'flower-cooler');
  await expect(s.locator('.wc h4').first()).toHaveText('거베라');
  await expect(s.locator('.wc [aria-pressed=true]')).toHaveCount(0);
  await go(s, '다 살폈어요');
  await expect(s.getByText('꽃을 보고 골라 주세요')).toBeVisible();
  await chip(s, /거베라, 보니/, '빼기');
  await go(s, '거베라 뺄 송이 더하기');
  await chip(s, /장미, 보니/, '싸게 팔기');
  await chip(s, /카네이션, 보니/, '괜찮아요');
  await go(s, '다 살폈어요');
  await expect(s.getByText('거베라 2송이')).toBeVisible();
  await expect(s.getByText('아직 안 갈았어요')).toBeVisible();
  await state(page, '냉장고가 따뜻함');
  await expect(heading(s)).toHaveText('냉장고가 9도예요. 따뜻해요');
  await go(s, '다시 쟀어요, 4도');
  await expect(heading(s)).toHaveText('살필 통 3개');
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
