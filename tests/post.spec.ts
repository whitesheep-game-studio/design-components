import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 우체국·택배 접수 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'parcel-intake goods-ask wrap-look address-read overseas-slip held-mail lost-parcel bulk-drop'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();

const chip = (s: Stage, group: RegExp, v: string) => s.getByRole('group', { name: group }).getByRole('button', { name: v, exact: true }).click();

test('nothing costs anything before it is measured, and the cheapest way is first', async ({ page }) => {
  const s = await open(page, 'parcel-intake');
  await go(s, '접수하기');
  await expect(s.getByLabel('무게')).toBeFocused();
  await expect(s.getByRole('radio')).toHaveCount(0);
  await go(s, '저울에서 받아 오기');
  await expect(s.getByRole('radio').first()).toHaveAccessibleName(/보통 소포, 4,000원/);
  await expect(s.locator('input:checked')).toHaveCount(0);
  await go(s, '접수하기');
  await expect(s.getByText('보내는 방법을 골라 주세요')).toBeVisible();
  await s.getByLabel(/더한 길이/).fill('115');
  await expect(s.getByText('이 상자는 크기로 값이 정해졌어요')).toBeVisible();
  await s.getByRole('radio', { name: /등기 소포/ }).check();
  await s.getByLabel(/물건 값/).fill('800000');
  await expect(s.getByText(/물어 주는 돈보다 300,000원 커요/)).toBeVisible();
  await s.getByLabel('무게').fill('23.5');
  await expect(s.getByText(/3\.5kg 무거워요/)).toBeVisible();
  await expect(s.locator('.is-filled')).toHaveCount(0);
  await s.getByLabel('무게').fill('2.4');
  await go(s, '8,000원 받고 접수하기');
  await expect(heading(s)).toHaveText('소포를 받았어요');
});

test('what must come out is told apart from what must be packed better', async ({ page }) => {
  const s = await open(page, 'goods-ask');
  await go(s, '다음으로 가기');
  await expect(s.getByText('손님의 대답을 골라 주세요')).toBeVisible();
  await chip(s, /부탄가스/, '있어요');
  await chip(s, /현금/, '없어요');
  await chip(s, /배터리/, '잘 모르겠어요');
  await chip(s, /국물/, '있어요');
  await expect(heading(s)).toHaveText('꺼내야 보낼 수 있어요');
  await go(s, /꺼냈어요/);
  await expect(heading(s)).toHaveText('상자를 열어 함께 봐요');
  await go(s, '다음으로 가기');
  await expect(s.getByText('함께 본 뒤에 다시 골라 주세요')).toBeVisible();
  await chip(s, /배터리/, '없어요');
  await go(s, '다음으로 가기');
  await expect(s.getByText('이렇게 쌌는지 표시해 주세요')).toBeVisible();
  await s.getByLabel(/새지 않는 통/).check();
  await go(s, '다음으로 가기');
  await expect(heading(s)).toHaveText('물어본 것을 적었어요');
  await expect(s.getByRole('definition').first()).toHaveText('부탄가스나 라이터');
});

test('a leak must be fixed, the rest is up to the customer', async ({ page }) => {
  const s = await open(page, 'wrap-look');
  await go(s, '살핀 것 적기');
  await expect(s.getByText('괜찮은지 골라 주세요')).toBeVisible();
  await chip(s, /위쪽 테이프/, '괜찮아요');
  await chip(s, /모서리$/, '괜찮아요');
  await chip(s, /안쪽 빈 곳/, '약해요');
  await chip(s, /젖은 자국/, '약해요');
  await expect(s.getByRole('button', { name: '그대로 보낼게요' })).toHaveCount(1);
  await go(s, '그대로 보낼게요');
  await go(s, '살핀 것 적기');
  await expect(s.getByText('고친 뒤에 받을 수 있어요')).toBeVisible();
  await go(s, '고쳤어요');
  await chip(s, /새 상자로/, '고쳤어요');
  await go(s, '살핀 것 적기');
  await expect(heading(s)).toHaveText('포장 살핀 것을 적었어요');
});

test('the customer picks between like addresses, and the address goes away', async ({ page }) => {
  const s = await open(page, 'address-read');
  await chip(s, /한여름/, '맞아요');
  await expect(s.getByRole('radio', { checked: true })).toHaveCount(0);
  await go(s, '주소 종이 뽑기');
  await expect(s.getByText('맞는 주소를 골라 주세요')).toBeVisible();
  await s.getByRole('radio', { name: /12번길/ }).check();
  await go(s, '주소 종이 뽑기');
  await expect(s.getByText('동과 호 칸이 비었어요')).toBeVisible();
  await s.getByLabel('동과 호 적기').fill('103동 1204호');
  await go(s, '동과 호, 손님과 맞춰 봤어요');
  await chip(s, /4417/, '맞아요');
  await go(s, '주소 가리기');
  await expect(s.getByText(/한여름|4417|12번길/)).toHaveCount(0);
  await go(s, '다시 보기');
  await go(s, '주소 종이 뽑기');
  await expect(heading(s)).toHaveText('주소 종이를 뽑았어요');
  await expect(s.getByText(/한여름|4417|12번길/)).toHaveCount(0);
});

test('a vague name gets examples, and the customer says it is true', async ({ page }) => {
  const s = await open(page, 'overseas-slip');
  await s.getByLabel('이름', { exact: true }).fill('옷');
  await go(s, '이 물건 더하기');
  await expect(s.getByText(/보기: 면 티셔츠/)).toBeVisible();
  const add = async (name: string, g: string) => { await s.getByLabel('이름', { exact: true }).fill(name); await s.getByLabel('모두 더한 무게').fill(g); await s.getByLabel('모두 더한 값').fill('10000'); await go(s, '이 물건 더하기'); };
  await add('면 티셔츠', '1500');
  await expect(s.getByText(/Cotton T-shirt/)).toBeVisible();
  await expect(heading(s)).toHaveText('적은 무게가 잰 무게보다 커요');
  await go(s, '면 티셔츠, 빼기');
  await add('면 티셔츠', '400');
  await add('육포', '150');
  await expect(heading(s)).toHaveText('보낼 수 없는 것이 들었어요');
  await go(s, '육포, 빼기');
  await go(s, '선물');
  await expect(s.getByLabel(/적은 것이 사실이에요/)).not.toBeChecked();
  await go(s, '신고서 내기');
  await expect(s.getByText('손님이 읽고 직접 눌러 주세요')).toBeVisible();
  await s.getByLabel(/적은 것이 사실이에요/).check();
  await go(s, '신고서 내기');
  await expect(heading(s)).toHaveText('신고서를 냈어요');
});

test('mail is handed over only to the right person, who then learns the sender', async ({ page }) => {
  const s = await open(page, 'held-mail');
  await expect(s.getByRole('radio').first()).toHaveAccessibleName(/등기 편지.*3일 남음/);
  await expect(s.getByText(/푸른시청|새봄책방/)).toHaveCount(0);
  await s.getByRole('radio').first().check();
  await go(s, '우편 내주기');
  await expect(s.getByText('누가 오셨는지 골라 주세요')).toBeVisible();
  await go(s, '대신 왔어요');
  await chip(s, /맡긴다고 쓴 글/, '없어요');
  await expect(s.getByRole('button', { name: '우편 내주기' })).toHaveCount(0);
  await go(s, '더 맡아 두기');
  await expect(heading(s)).toHaveText('1월 5일까지 맡아 둬요');
  await go(s, '되돌리기');
  await go(s, '본인이에요');
  await chip(s, /얼굴과 이름/, '맞아요');
  await expect(s.getByText(/푸른시청/)).toBeVisible();
  await go(s, '우편 내주기');
  await expect(heading(s)).toHaveText('우편을 내줬어요');
});

test('a broken parcel is kept first, and no money is promised', async ({ page }) => {
  const s = await open(page, 'lost-parcel');
  await go(s, '아직 안 왔어요');
  await expect(heading(s)).toHaveText('소포를 찾고 있어요');
  await go(s, '깨져서 왔어요');
  await expect(heading(s)).toHaveText('상자와 속을 버리지 마세요');
  await go(s, '받는 분');
  await expect(s.getByRole('button', { name: '물어 달라고 신청하기' })).toHaveCount(0);
  await go(s, '글 복사하기');
  await expect(s.getByRole('button', { name: '글을 복사했어요' })).toBeVisible();
  await go(s, '보낸 분');
  await go(s, '물어 달라고 신청하기');
  await expect(s.getByRole('textbox', { name: '물건 값' })).toBeFocused();
  await s.getByRole('textbox', { name: '물건 값' }).fill('80000');
  await go(s, '물어 달라고 신청하기');
  await expect(s.getByText(/얼마를 받을지는 아직 몰라요/)).toBeVisible();
});

test('a box scanned twice counts once, and an unlisted one stays apart', async ({ page }) => {
  const s = await open(page, 'bulk-drop');
  const scan = () => go(s, '상자 찍기');
  await scan(); await scan(); await scan();
  await expect(s.getByText('끝 번호 0172, 이미 찍었어요. 하나로 셌어요').first()).toBeVisible();
  await expect(s.getByRole('button', { name: '찍은 2개만 넘기기' })).toBeVisible();
  await scan();
  await expect(s.getByText('목록에 없는 것 1개')).toBeVisible();
  await scan(); await scan();
  await expect(heading(s)).toHaveText('아직 안 찍힌 것 1개');
  await scan();
  await go(s, '5개 모두 넘기기');
  await expect(heading(s)).toHaveText('5개를 넘겼어요');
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
