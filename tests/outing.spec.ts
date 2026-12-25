import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 미용실·세탁·공항·박물관 32종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'style-request stylist-picker service-menu hair-history patch-test service-change aftercare-plan visit-pass laundry-sorter stain-guide wash-course washer-status wash-timer cleaner-dropoff garment-pickup garment-claim airport-plan flight-status online-checkin bag-rules boarding-gate connection-plan flight-disruption bag-claim exhibit-finder visit-route gallery-map exhibit-label audio-guide artwork-zoom crowd-times visit-keepsake'.split(' ');
const heading = (s: ReturnType<Page['locator']>) => s.getByRole('heading', { level: 3 }).first();

test('a style request asks what is disliked and shows the note before sending', async ({ page }) => {
  const s = await open(page, 'style-request');
  await s.getByRole('button', { name: '보낼 글 보기' }).click();
  await expect(s.getByRole('button', { name: '끝의 물결' })).toBeFocused();
  await s.getByRole('button', { name: '끝의 물결' }).click();
  await s.getByRole('button', { name: '보낼 글 보기' }).click();
  await expect(s.getByRole('button', { name: '층이 많은 것' })).toBeFocused();
  await s.getByRole('button', { name: '딱히 없어요' }).click();
  await s.getByRole('button', { name: '보낼 글 보기' }).click();
  await expect(heading(s)).toHaveText('이렇게 전할게요');
  await s.getByRole('button', { name: '보내기', exact: true }).click();
  await expect(heading(s)).toHaveText('하늘 디자이너에게 보냈어요');
  await expect(heading(s)).toBeFocused();
});

test('a stylist with a higher price says so before picking, and an away one cannot be picked', async ({ page }) => {
  const s = await open(page, 'stylist-picker');
  await expect(s.getByText('20,000원 더')).toBeVisible();
  await expect(s.getByRole('radio', { name: /^달/ })).toBeDisabled();
  await s.getByRole('button', { name: '염색' }).click();
  await expect(s.getByRole('radio')).toHaveCount(2);
  await s.getByRole('radio', { name: /^별/ }).check();
  await s.getByRole('button', { name: '별로 고르기' }).click();
  await expect(s.getByText('값에 20,000원을 더해요', { exact: false })).toBeVisible();
});

test('the service total follows length and blocks a clash', async ({ page }) => {
  const s = await open(page, 'service-menu');
  await s.getByRole('checkbox', { name: /파마/ }).check();
  await expect(s.getByRole('status').filter({ hasText: '걸려요' })).toContainText('145,000원');
  await s.getByRole('button', { name: '어깨 아래' }).click();
  await expect(s.getByRole('status').filter({ hasText: '걸려요' })).toContainText('175,000원');
  await s.getByRole('checkbox', { name: /염색/ }).check();
  await expect(s.getByRole('alert')).toContainText('같은 날 하지 않아요');
  await expect(s.getByRole('button', { name: '이대로 예약하기' })).toBeDisabled();
});

test('removing a treatment can be undone and sharing can stop', async ({ page }) => {
  const s = await open(page, 'hair-history');
  await s.getByRole('button', { name: '8월 2일 일요일 염색 지우기' }).click();
  await expect(s.getByRole('button', { name: '되돌리기' })).toBeFocused();
  await s.getByRole('button', { name: '되돌리기' }).click();
  await expect(heading(s)).toHaveText('시술 기록 3번');
  await s.getByRole('switch').check();
  await expect(s.getByText('별빛 미용실에 보이고 있어요')).toBeVisible();
  await s.getByRole('button', { name: '집에서 한 것 적기' }).click();
  await s.getByRole('button', { name: '적기', exact: true }).click();
  await expect(s.getByRole('button', { name: '염색', exact: true })).toBeFocused();
});

test('a patch test gives no result before 48 hours', async ({ page }) => {
  const s = await open(page, 'patch-test');
  await s.getByRole('button', { name: '지금 발랐어요' }).click();
  await expect(s.getByRole('button', { name: '아무렇지 않아요' })).toHaveCount(0);
  await s.getByRole('checkbox', { name: '가려워요' }).check();
  await s.getByRole('button', { name: '이상해요' }).click();
  await expect(heading(s)).toHaveText('이 약은 쓰지 마세요');
  await state(page, '볼 때가 됨');
  await s.getByRole('button', { name: '아무렇지 않아요' }).click();
  await expect(s.getByText('바로 말해 주세요', { exact: false })).toBeVisible();
});

test('a price change keeps the first plan just as easy', async ({ page }) => {
  const s = await open(page, 'service-change');
  const no = s.getByRole('button', { name: '처음대로 하기, 120,000원' }), yes = s.getByRole('button', { name: '바꾸기, 140,000원' });
  const a = await no.boundingBox(), b = await yes.boundingBox();
  expect(Math.abs(a!.width - b!.width)).toBeLessThan(2);
  await no.click();
  await expect(heading(s)).toHaveText('처음 정한 대로 해요');
});

test('a pass says what is left before use and shows the refund sum', async ({ page }) => {
  const s = await open(page, 'visit-pass');
  await s.getByRole('button', { name: '한 번 쓰기 (쓰면 3번 남아요)' }).click();
  await expect(s.getByText('한 번 썼어요. 3번 남았어요')).toBeVisible();
  await s.getByRole('button', { name: '되돌리기' }).click();
  await s.getByRole('button', { name: '그만두고 돌려받기' }).click();
  const ask = page.getByRole('alertdialog').or(page.getByRole('dialog'));
  await expect(ask).toContainText('56,000원');
  await ask.getByRole('button', { name: '신청하기' }).click();
  await expect(heading(s)).toHaveText('돌려받기를 신청했어요');
});

test('new jeans in the light pile are warned about but not blocked', async ({ page }) => {
  const s = await open(page, 'laundry-sorter');
  await s.getByLabel('새 청바지 묶음').selectOption({ label: '밝은 옷' });
  await expect(s.getByRole('alert')).toContainText('물이 빠질 수 있어요');
  await s.getByRole('button', { name: '밝은 옷 묶음 빨기' }).click();
  await expect(s.getByRole('checkbox', { name: /주머니/ })).toBeFocused();
  await s.getByRole('checkbox', { name: /주머니/ }).check();
  await s.getByRole('button', { name: '밝은 옷 묶음 빨기' }).click();
  await expect(heading(s)).toHaveText('밝은 옷을 넣어 주세요');
});

test('stain advice waits for both answers and puts the do-not first', async ({ page }) => {
  const s = await open(page, 'stain-guide');
  await s.getByRole('button', { name: '피', exact: true }).click();
  await expect(s.getByText('뜨거운 물을 쓰지 마세요', { exact: false })).toHaveCount(0);
  await s.getByRole('button', { name: '면', exact: true }).click();
  await expect(s.getByText('뜨거운 물을 쓰지 마세요', { exact: false })).toBeVisible();
  await s.getByRole('button', { name: '모르겠어요' }).first().click();
  await expect(s.getByText('무엇인지 모르면', { exact: false })).toBeVisible();
});

test('a wash course shows when it ends and blocks a bad fit', async ({ page }) => {
  const s = await open(page, 'wash-course');
  await expect(s.getByText('오후 3시 23분')).toBeVisible();
  await s.getByRole('checkbox', { name: /한 번 더 헹구기/ }).check();
  await expect(s.getByText('오후 3시 35분')).toBeVisible();
  await s.getByRole('radio', { name: /이불/ }).check();
  await expect(s.getByRole('button', { name: '시작하기' })).toBeDisabled();
});

test('a finished washer that is not emptied is not free', async ({ page }) => {
  const s = await open(page, 'washer-status');
  await expect(heading(s)).toHaveText('빈 세탁기 1대');
  await expect(s.getByText('다 돌았는데 안 꺼냈어요')).toBeVisible();
  await s.getByRole('button', { name: '3번 10분 맡아 두기' }).click();
  await expect(s.getByText('맡아 뒀어요, 오후 2시 35분까지')).toBeVisible();
});

test('no signal never means done', async ({ page }) => {
  const s = await open(page, 'wash-timer');
  await state(page, '신호 없음');
  await expect(heading(s)).toHaveText('지금 어디까지 왔는지 몰라요');
  await expect(s.getByRole('button', { name: '꺼냈어요' })).toHaveCount(0);
});

test('dropping off asks for flaws first and gives the slip after the shop takes it', async ({ page }) => {
  const s = await open(page, 'cleaner-dropoff');
  await s.getByRole('button', { name: '맡기기', exact: true }).click();
  await expect(s.getByLabel('이미 있는 흠').nth(1)).toBeFocused();
  await s.getByRole('checkbox', { name: '살펴봤고 흠이 없어요' }).check();
  await s.getByRole('checkbox', { name: /비단은 색이/ }).check();
  await s.getByRole('button', { name: '맡기기', exact: true }).click();
  await expect(s.getByText('인수증 번호', { exact: false })).toHaveCount(0);
  await expect(heading(s)).toHaveText('별빛 세탁소가 받았어요');
  await expect(s.getByText('인수증 번호 1225-07')).toBeVisible();
});

test('clothes are taken only after each one is looked at', async ({ page }) => {
  const s = await open(page, 'garment-pickup');
  await s.getByRole('button', { name: '찾으러 왔어요' }).click();
  await s.getByRole('checkbox', { name: /겨울 코트/ }).check();
  await s.getByRole('button', { name: '받았어요' }).click();
  await expect(s.getByRole('checkbox', { name: /회색 바지/ })).toBeFocused();
  await s.getByRole('checkbox', { name: /회색 바지/ }).check();
  await s.getByRole('button', { name: '받았어요' }).click();
  await expect(heading(s)).toHaveText('옷 2벌을 받았어요');
});

test('a claim shows how the estimate is made', async ({ page }) => {
  const s = await open(page, 'garment-claim');
  await expect(s.getByText('어림한 값 48,000원')).toBeVisible();
  await s.getByRole('checkbox', { name: /보일 것이 없어요/ }).check();
  await expect(s.getByText('어림한 값 180,000원')).toBeVisible();
  await s.getByRole('button', { name: '가게에 알리기' }).click();
  await expect(s.getByRole('checkbox', { name: '색이 빠졌어요' })).toBeFocused();
});

test('leaving time follows the minutes and the bag', async ({ page }) => {
  const s = await open(page, 'airport-plan');
  await expect(heading(s)).toHaveText('오후 5시 35분에 나서요');
  await s.getByLabel('집에서 공항까지에 잡은 때').selectOption({ label: '1시간 30분' });
  await expect(heading(s)).toHaveText('오후 5시 15분에 나서요');
  await s.getByRole('checkbox', { name: '맡길 짐이 있어요' }).uncheck();
  await expect(heading(s)).toHaveText('오후 5시 45분에 나서요');
});

test('a delay shows both times and a cancel leads on', async ({ page }) => {
  const s = await open(page, 'flight-status');
  await state(page, '늦어짐');
  await expect(s.getByText('오후 8시 40분에서 9시 40분으로 1시간 늦어졌어요')).toBeVisible();
  await state(page, '취소됨');
  await expect(s.getByText('까닭은 아직 받지 못했어요', { exact: false })).toBeVisible();
  await expect(s.getByRole('button', { name: '고를 수 있는 길 보기' })).toBeVisible();
});

test('check-in stops on a missing name and hides the passport number', async ({ page }) => {
  const s = await open(page, 'online-checkin');
  await expect(s.getByText('M****0937')).toBeVisible();
  await s.getByRole('button', { name: '수속 끝내기' }).click();
  await expect(s.getByLabel('여권에 적힌 영문 이름').nth(1)).toBeFocused();
  await s.getByLabel('여권에 적힌 영문 이름').nth(1).fill('han byeol');
  await s.getByRole('button', { name: '수속 끝내기' }).click();
  await expect(s.getByRole('checkbox', { name: /보조배터리/ })).toBeFocused();
  await s.getByRole('checkbox', { name: /보조배터리/ }).check();
  await s.getByRole('button', { name: '수속 끝내기' }).click();
  await expect(heading(s)).toHaveText('두 사람 모두 끝났어요');
});

test('bag rules answer twice and never guess', async ({ page }) => {
  const s = await open(page, 'bag-rules');
  await s.getByLabel('물건 이름').fill('배터리');
  await expect(s.getByText('안 돼요')).toHaveCount(1);
  await s.getByLabel('물건 이름').fill('로션');
  await expect(s.getByText('이만큼만 돼요')).toBeVisible();
  await s.getByRole('button', { name: '국내선' }).click();
  await expect(s.getByText('국내선은 양을 재지 않아요')).toBeVisible();
  await s.getByLabel('물건 이름').fill('드론');
  await expect(s.getByText('짐작해서 알려 드리지 않아요', { exact: false })).toBeVisible();
});

test('a moved gate keeps the old number and the new walk', async ({ page }) => {
  const s = await open(page, 'boarding-gate');
  await state(page, '탑승구 바뀜');
  await expect(s.getByText('여기서 걸어서 14분', { exact: false })).toBeVisible();
  await expect(s.getByText('전에는', { exact: false }).first()).toBeAttached();
  await state(page, '내 차례');
  await expect(heading(s)).toHaveText('지금 타세요');
});

test('a connection says bags first', async ({ page }) => {
  const s = await open(page, 'connection-plan');
  await expect(s.getByText('짐은 삿포로까지 저절로 가요')).toBeVisible();
  await state(page, '짐을 다시 맡김');
  await expect(s.getByText('오사카에서 짐을 찾아 다시 맡겨요')).toBeVisible();
  await expect(s.getByText('바꿔 주지 않을 수 있어요', { exact: false })).toBeVisible();
});

test('after a cancel money back is offered beside new flights', async ({ page }) => {
  const s = await open(page, 'flight-disruption');
  await expect(s.getByRole('radio')).toHaveCount(3);
  await s.getByRole('button', { name: '이 길로 정하기' }).click();
  await expect(s.getByRole('radio').first()).toBeFocused();
  await s.getByRole('radio', { name: /돈 돌려받기/ }).check();
  await s.getByRole('button', { name: '이 길로 정하기' }).click();
  await page.getByRole('button', { name: '돌려받기', exact: true }).click();
  await expect(heading(s)).toHaveText('돈을 돌려 달라고 했어요');
});

test('a missing bag is reported before leaving', async ({ page }) => {
  const s = await open(page, 'bag-claim');
  await s.getByRole('checkbox', { name: '파란 큰 가방 찾았어요' }).check();
  await s.getByRole('button', { name: '안 나왔어요' }).click();
  await expect(s.getByRole('radio', { name: /갈색 작은 가방/ })).toBeChecked();
  await s.getByRole('button', { name: '알리기', exact: true }).click();
  await expect(s.getByLabel('오늘 묵는 곳')).toBeFocused();
  await s.getByLabel('오늘 묵는 곳').fill('별빛 호텔');
  await s.getByRole('button', { name: '알리기', exact: true }).click();
  await expect(s.getByText('KIX 4471')).toBeVisible();
});

test('exhibits can be filtered by help and say the last entry', async ({ page }) => {
  const s = await open(page, 'exhibit-finder');
  await expect(s.getByText('오후 5시까지 들어가야 해요')).toBeVisible();
  await s.getByRole('button', { name: '수어 해설' }).click();
  await expect(s.getByRole('heading', { level: 4 })).toHaveText(['손으로 쓴 편지']);
  await s.getByRole('button', { name: '무료' }).click();
  await s.getByRole('button', { name: '거른 것 풀기' }).click();
  await expect(s.getByRole('heading', { level: 4 })).toHaveCount(3);
});

test('a route fits the time and can skip', async ({ page }) => {
  const s = await open(page, 'visit-route');
  await s.getByRole('radio', { name: /세 층 모두/ }).check();
  await expect(s.getByText('22분 모자라요', { exact: false })).toBeVisible();
  await s.getByRole('radio', { name: /쉬면서 천천히/ }).check();
  await s.getByRole('button', { name: '이 길로 보기' }).click();
  await s.getByRole('button', { name: '건너뛰기' }).click();
  await expect(heading(s)).toHaveText('금으로 만든 관');
});

test('the map says the way in words and avoids stairs', async ({ page }) => {
  const s = await open(page, 'gallery-map');
  await s.getByRole('button', { name: '2층', exact: true }).click();
  await expect(s.getByText('가운데 계단으로 2층, 바로 앞')).toBeVisible();
  await s.getByRole('switch').check();
  await expect(s.getByText('승강기로 2층, 내려서 왼쪽 두 번째')).toBeVisible();
  await s.getByRole('searchbox').fill('도서관');
  await expect(s.getByText('이 건물에 없어요', { exact: false })).toBeVisible();
});

test('a label says unknown when unknown', async ({ page }) => {
  const s = await open(page, 'exhibit-label');
  await expect(s.getByText('모름', { exact: true })).toBeVisible();
  await s.getByRole('button', { name: '자세한 글' }).click();
  await expect(s.getByText('산화코발트', { exact: false })).toBeVisible();
  await state(page, '찍을 수 없음');
  await expect(s.getByText('찍을 수 없어요')).toBeVisible();
});

test('the audio guide asks before playing aloud and has the words', async ({ page }) => {
  const s = await open(page, 'audio-guide');
  await s.getByLabel('작품 번호').fill('999');
  await s.getByRole('button', { name: '찾기' }).click();
  await expect(s.getByRole('alert')).toContainText('999번은 없어요');
  await expect(s.getByLabel('작품 번호')).toBeFocused();
  await state(page, '이어폰 없음');
  await s.getByRole('button', { name: '듣기', exact: true }).click();
  await expect(s.getByRole('alert')).toContainText('이어폰이 없어요');
  await s.getByRole('button', { name: '글로 보기' }).first().click();
  await expect(s.getByText('물이나 간장을 담아 두던', { exact: false })).toBeVisible();
});

test('zoom works with buttons and keys and gives the real size', async ({ page }) => {
  const s = await open(page, 'artwork-zoom');
  expect(await s.locator('.ou-room small').evaluateAll((all) => all.every((e) => e.getBoundingClientRect().right <= e.closest('button')!.getBoundingClientRect().right + 1))).toBe(true);
  await s.getByRole('button', { name: '크게' }).click();
  await expect(s.getByRole('status')).toContainText('2배로 보고 있어요. 화면 너비가 실제 25cm');
  await s.getByRole('group', { name: /그림, 2배/ }).press('+');
  await expect(s.getByRole('status')).toContainText('3배');
  await s.getByRole('button', { name: /가는 금/ }).click();
  await expect(s.getByRole('status')).toContainText('가는 금, 4배');
});

test('crowd times say the quiet hours and that it is a past record', async ({ page }) => {
  const s = await open(page, 'crowd-times');
  await expect(heading(s)).toHaveText('토요일은 오전 10시와 오후 4시가 한산해요');
  await expect(s.getByText('지난 네 주의 기록이에요', { exact: false })).toBeVisible();
  await s.getByRole('radio', { name: /오후 2시/ }).check();
  await expect(s.getByText('오후 2시에는 20분쯤 기다려요')).toBeVisible();
  await state(page, '지금 잰 것');
  await expect(heading(s)).toHaveText('지금은 붐벼요');
});

test('a keepsake shows what will be seen before sharing', async ({ page }) => {
  const s = await open(page, 'visit-keepsake');
  await s.getByLabel('한 줄 느낌', { exact: false }).fill('물고기가 웃는 것 같다');
  await s.getByRole('button', { name: '적어 두기' }).click();
  await s.getByRole('button', { name: '나누기' }).click();
  await expect(s.getByText('물고기가 웃는 것 같다')).toHaveCount(0);
  await s.getByRole('checkbox', { name: '한 줄 느낌도 보이기' }).check();
  await expect(s.getByText('물고기가 웃는 것 같다')).toBeVisible();
  await s.getByRole('button', { name: '바다에게 보내기' }).click();
  await expect(heading(s)).toHaveText('바다에게 보냈어요');
});

for (const part of [0, 1, 2, 3]) {
  test(`every state fits a 360px phone and stays readable (${part + 1}/4)`, async ({ page }) => {
    test.setTimeout(120_000);
    await page.setViewportSize({ width: 360, height: 800 });
    for (const id of IDS.slice(part * 8, part * 8 + 8)) {
      const s = await open(page, id, 'mobile');
      const pick = s.getByLabel('상태', { exact: true });
      const labels = await pick.locator('option').allTextContents();
      for (const label of labels) {
        await pick.selectOption({ label });
        const bad = await s.evaluate((el) => {
          const out: string[] = [];
          const edge = el.getBoundingClientRect().right + 1;
          for (const n of el.querySelectorAll<HTMLElement>('*')) {
            const r = n.getBoundingClientRect();
            if (!r.width || n.closest('svg') || n.matches('.ou-zoom > div') || n.closest('.wc-visually-hidden') || getComputedStyle(n).clipPath !== 'none') continue;
            if (r.right > edge) out.push(`wide ${n.tagName}.${n.className}`);
            const own = [...n.childNodes].some((c) => c.nodeType === 3 && c.textContent!.trim());
            if (own && n.textContent !== '9:41' && parseFloat(getComputedStyle(n).fontSize) < 12) out.push(`small ${n.tagName} ${n.textContent}`);
          }
          return out.slice(0, 4);
        });
        expect(bad, `${id} · ${label}`).toEqual([]);
      }
    }
  });
}
