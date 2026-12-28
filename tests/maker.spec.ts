import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 호텔 운영, 공예·만들기 16종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'room-board arrival-desk cleaning-round guest-request room-move guest-folio breakfast-count lost-found row-counter gauge-check stitch-chart yarn-stash pattern-size cutting-layout kiln-firing stripe-planner'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();

test('a room whose two records differ is settled by going to look', async ({ page }) => {
  const s = await open(page, 'room-board');
  await expect(heading(s)).toHaveText('가서 봐야 할 방 1곳');
  await expect(s.locator('.ho-rooms > li').first()).toContainText('504호');
  await go(s, '504호, 가 보니 손님이 있어요');
  await expect(s.getByRole('button', { name: '되돌리기' })).toBeFocused();
  await expect(heading(s)).toHaveText('곧 손님이 올 방 1곳이 아직이에요');
  await go(s, '503호, 청소됐어요');
  await expect(heading(s)).toHaveText('손님이 올 방이 모두 준비됐어요');
  await go(s, '되돌리기');
  await expect(heading(s)).toBeFocused();
  await s.getByLabel('보기').selectOption({ label: '바로 줄 수 있는 방' });
  await expect(s.locator('.ho-rooms > li')).toHaveCount(1);
  await expect(s.getByText(/ 님/)).toHaveCount(0);
});

test('guests with the same name are told apart and no ID number is kept', async ({ page }) => {
  const s = await open(page, 'arrival-desk');
  await s.getByLabel('이름이나 전화 끝 네 자리').fill('김가온');
  await expect(s.getByText('김가온 님, 끝자리 8830')).toBeVisible();
  await go(s, '김가온 님 0412, 맞기');
  await go(s, '열쇠 주기');
  await expect(s.getByRole('checkbox', { name: /신분증을 봤어요/ })).toBeFocused();
  await s.getByRole('checkbox', { name: /신분증을 봤어요/ }).check();
  await go(s, '열쇠 주기');
  await expect(heading(s)).toHaveText('오늘 올 손님 2팀');
  await expect(s.getByLabel('이름이나 전화 끝 네 자리')).toBeFocused();
  await state(page, '방이 아직');
  await expect(s.getByRole('button', { name: '열쇠 주기' })).toHaveCount(0);
  await go(s, '짐 맡고 전화로 알리기');
  await expect(s.getByText(/최봄이 님의 짐을 맡았어요/).first()).toBeVisible();
  await state(page, '예약을 못 찾음');
  await go(s, '모두 보기');
  await expect(heading(s)).toHaveText('오늘 올 손님 3팀');
});

test('the round starts with the room a guest is coming to and leaves quiet rooms alone', async ({ page }) => {
  const s = await open(page, 'cleaning-round');
  await expect(heading(s)).toHaveText('다음은 503호');
  await s.getByRole('checkbox', { name: '침대보 갈기' }).check();
  await go(s, '503호, 다 했어요');
  await expect(s.getByRole('checkbox', { name: '욕실 닦기' })).toBeFocused();
  await s.getByRole('checkbox', { name: '욕실 닦기' }).check();
  await s.getByRole('checkbox', { name: '아기 침대 놓기' }).check();
  await go(s, '503호, 문제 알리기');
  await go(s, '알리기');
  await expect(s.getByLabel('503호에 무슨 일이 있나요?')).toBeFocused();
  await s.getByLabel('503호에 무슨 일이 있나요?').fill('등이 안 켜져요');
  await go(s, '알리기');
  await expect(s.getByText('알렸어요: 등이 안 켜져요')).toBeVisible();
  await go(s, '503호, 다 했어요');
  await expect(heading(s)).toHaveText('다음은 501호');
  await state(page, '방해하지 마세요');
  await expect(s.getByRole('button', { name: /다 했어요/ })).toHaveCount(0);
  await go(s, '오후 2시 30분에 다시 보기');
  await expect(heading(s)).toHaveText('다음은 506호');
});

test('a request shows the price before it is sent and can be taken back', async ({ page }) => {
  const s = await open(page, 'guest-request');
  await go(s, '부탁하기');
  await expect(s.getByText('필요한 것을 하나라도 골라 주세요')).toBeVisible();
  await go(s, '칫솔 0개, 늘리기');
  await go(s, '칫솔 1개, 늘리기');
  await expect(s.getByText('3,000원이 방 계산서에 더해져요')).toBeVisible();
  await go(s, '3,000원, 부탁하기');
  await expect(heading(s)).toHaveText('오후 8시 50분쯤 도착해요');
  await go(s, '부탁 거두기');
  await expect(s.getByText('부탁을 거뒀어요')).toBeVisible();
  await state(page, '늦어짐');
  await expect(s.getByRole('button', { name: '부탁 거두기' })).toHaveCount(0);
  await state(page, '실패');
  await expect(s.getByText('보내지 못했어요')).toBeVisible();
});

test('a move for the hotel costs nothing and closes the old room', async ({ page }) => {
  const s = await open(page, 'room-move');
  await go(s, '옮기기');
  await expect(s.getByRole('radio', { name: /612호/ })).toBeFocused();
  await expect(s.getByRole('radio', { name: /410호/ })).toBeDisabled();
  await s.getByRole('radio', { name: /803호/ }).check();
  await expect(s.getByRole('row', { name: /하룻밤 더 낼 돈 0원 0원/ })).toBeVisible();
  await s.getByRole('radio', { name: /손님이 바라서/ }).check();
  await expect(s.getByRole('row', { name: /20,000원 \(다름\)/ })).toBeVisible();
  await go(s, '803호로 옮기기');
  await s.getByRole('checkbox', { name: /하룻밤 20,000원 더 내는 것에/ }).check();
  await go(s, '803호로 옮기기');
  await expect(heading(s)).toHaveText('803호로 옮겼어요. 남은 일 3가지');
  for (const b of await s.getByRole('checkbox').all()) await b.check();
  await expect(heading(s)).toHaveText('방 옮기기를 모두 마쳤어요');
});

test('an unknown cost leaves the bill while it is being asked about', async ({ page }) => {
  const s = await open(page, 'guest-folio');
  await expect(heading(s)).toHaveText('낼 돈 139,000원');
  await go(s, '냉장고 음료 6,000원, 이건 모르는 돈이에요');
  await expect(heading(s)).toHaveText('낼 돈 133,000원');
  await s.getByRole('switch', { name: /이름과 방 번호 가리기/ }).check();
  await expect(s.getByText(/김가온/)).toHaveCount(0);
  await s.getByRole('checkbox', { name: /방값은 회사가 내요/ }).check();
  await expect(heading(s)).toHaveText('낼 돈 38,000원');
  await go(s, '38,000원 내기');
  await expect(heading(s)).toHaveText('냈어요');
});

test('breakfast counts everyone and tells the price quietly', async ({ page }) => {
  const s = await open(page, 'breakfast-count');
  await s.getByLabel('방 번호').fill('999');
  await go(s, '세기');
  await expect(s.getByText(/묵고 있는 방이 아니에요/)).toBeVisible();
  await s.getByLabel('방 번호').fill('501');
  await go(s, '세기');
  await expect(s.getByLabel('몇 명이 왔나요?')).toBeFocused();
  await s.getByLabel('몇 명이 왔나요?').fill('3');
  await expect(s.getByText(/1명이 더 왔어요. 15,000원을 받아요/)).toBeVisible();
  await go(s, '값을 알리고 세기');
  await expect(heading(s)).toHaveText('42명 왔어요');
  await expect(s.getByLabel('방 번호')).toBeFocused();
  await go(s, '방금 센 것 빼기');
  await expect(heading(s)).toHaveText('39명 왔어요');
});

test('a lost thing goes back only when its looks match', async ({ page }) => {
  const s = await open(page, 'lost-found');
  await go(s, '우산, 주인이 왔어요');
  await go(s, '돌려주기');
  await expect(s.getByText('같은지 골라 주세요')).toBeVisible();
  await s.getByRole('radio', { name: '달라요' }).check();
  await go(s, '주지 않고 닫기');
  await expect(heading(s)).toHaveText('맡아 둔 물건 2개');
  await go(s, '우산, 주인이 왔어요');
  await s.getByRole('radio', { name: '같아요' }).check();
  await go(s, '돌려주기');
  await expect(heading(s)).toHaveText('맡아 둔 물건 1개');
  await go(s, '찾은 물건 넣기');
  await go(s, '맡아 두기');
  await expect(s.getByLabel('무엇인가요?')).toBeFocused();
  await s.getByLabel('무엇인가요?').fill('장갑');
  await s.getByLabel('어디서 찾았나요?').fill('엘리베이터');
  await go(s, '맡아 두기');
  await expect(heading(s)).toHaveText('맡아 둔 물건 2개');
});

test('rows go up with one big button and a wrong tap comes back', async ({ page }) => {
  const s = await open(page, 'row-counter');
  await go(s, '한 단 떴어요');
  await expect(heading(s)).toHaveText('이 단에서 코를 줄여요');
  await go(s, '하나 빼기');
  await expect(s.getByText('60단 가운데 41단')).toBeVisible();
  await go(s, '처음으로');
  await page.getByRole('button', { name: '처음으로' }).last().click();
  await expect(s.getByText('60단 가운데 0단')).toBeVisible();
  await go(s, '되돌리기');
  await expect(s.getByText('60단 가운데 41단')).toBeVisible();
});

test('gauge is told as the finished width', async ({ page }) => {
  const s = await open(page, 'gauge-check');
  await expect(heading(s)).toHaveText('너비가 45.8cm가 돼요');
  await expect(s.getByText(/한 치수 굵은 바늘로/)).toBeVisible();
  await s.getByLabel('10cm 안의 코').fill('20');
  await expect(heading(s)).toHaveText('너비가 55cm가 돼요');
  await expect(s.getByText(/한 치수 가는 바늘로/)).toBeVisible();
  await s.getByLabel('10cm 안의 코').fill('22');
  await expect(heading(s)).toHaveText('도안과 맞아요');
  await s.getByLabel('10cm 안의 단').fill('0');
  await expect(s.getByRole('button', { name: '이 조각 적어 두기' })).toBeDisabled();
});

test('the chart says the same row in words, both sides', async ({ page }) => {
  const s = await open(page, 'stitch-chart');
  await expect(heading(s)).toHaveText('3단, 겉면');
  await expect(s.locator('.of-ask')).toHaveText('안뜨기 2, 겉뜨기 3, 바늘비우기 1, 두 코 모아뜨기 1, 안뜨기 2');
  await s.getByRole('group', { name: /잎 무늬 도안 그림/ }).press('ArrowUp');
  await expect(heading(s)).toHaveText('4단, 안면');
  await expect(s.locator('.of-ask')).toHaveText('겉뜨기 2, 안뜨기 5, 겉뜨기 2');
  await expect(s.getByText('왼쪽에서 오른쪽으로 읽어요')).toBeVisible();
  await state(page, '마지막 단');
  await go(s, '1단부터 다시');
  await expect(heading(s)).toHaveText('1단, 겉면');
});

test('the stash says what is enough and what is already promised', async ({ page }) => {
  const s = await open(page, 'yarn-stash');
  await s.getByLabel('무엇을 만드나요?').selectOption({ label: '모자' });
  await expect(heading(s)).toHaveText('모자에 바로 쓸 수 있는 실 3가지');
  await s.getByRole('button', { name: '가는 면 벽돌, 모자에 쓰기로 하기' }).click();
  await expect(s.getByText('180m는 다른 것에 쓰기로 했어요')).toBeVisible();
  await state(page, '로트가 섞임');
  await expect(s.getByText(/로트 2214와 2307을 함께 쓰면 돼요/).first()).toBeVisible();
  await state(page, '찾은 것 없음');
  await go(s, '모두 보기');
  await expect(heading(s)).toHaveText('실 4가지');
});

test('a pattern is cut at the largest size and says where to take in', async ({ page }) => {
  const s = await open(page, 'pattern-size');
  await expect(heading(s)).toHaveText('옷본 크기 3번으로 잘라요');
  await expect(s.getByText(/가슴과 엉덩이는 작은 크기가 맞아요/)).toContainText('옆선에서 줄여 주세요');
  await s.getByLabel('허리 둘레').fill('68');
  await expect(heading(s)).toHaveText('옷본 크기 2번으로 잘라요');
  await s.getByLabel('허리 둘레').fill('80');
  await expect(heading(s)).toHaveText('이 옷본의 표보다 커요');
  await expect(s.getByRole('button', { name: /적어 두기/ })).toHaveCount(0);
});

test('cloth is not cut while it is short or unchecked', async ({ page }) => {
  const s = await open(page, 'cutting-layout');
  await go(s, '이제 자를게요');
  await expect(s.getByRole('checkbox', { name: '결 방향이 모두 세로예요' })).toBeFocused();
  await s.getByRole('checkbox', { name: /무늬에 위아래가 있어요/ }).check();
  await expect(heading(s)).toHaveText('천이 10cm 모자라요');
  await expect(s.getByRole('button', { name: '이제 자를게요' })).toHaveCount(0);
  await state(page, '확인 마침');
  await go(s, '이제 자를게요');
  await expect(heading(s)).toHaveText('잘랐다고 적었어요');
});

test('a kiln is called hot until it reaches the opening heat', async ({ page }) => {
  const s = await open(page, 'kiln-firing');
  await go(s, '가마 멈추기');
  await page.getByRole('button', { name: '멈추기', exact: true }).click();
  await expect(heading(s)).toHaveText(/아직 뜨거워요/);
  await state(page, '식는 중');
  await expect(heading(s)).toHaveText(/아직 뜨거워요/);
  await expect(s.getByText('60도 아래로 식을 때까지 열지 말아 주세요')).toBeVisible();
  await state(page, '다 식음');
  await expect(heading(s)).toHaveText('60도, 열어도 되는 온도예요');
  await state(page, '온도를 못 읽음');
  await expect(s.getByText('가마로 가서 직접 봐 주세요')).toBeVisible();
});

test('stripes move with buttons and count the yarn they need', async ({ page }) => {
  const s = await open(page, 'stripe-planner');
  await go(s, '1번째 줄, 숲 초록, 아래로');
  await expect(s.getByRole('button', { name: '2번째 줄, 숲 초록, 아래로' })).toBeFocused();
  await expect(s.getByRole('img', { name: /미리 보기.*모습. 크림 4단, 숲 초록 6단/ })).toBeVisible();
  await s.getByLabel('1번째 줄 색').selectOption({ label: '라 이끼' });
  await expect(s.getByText(/밝기가 비슷해서/)).toBeVisible();
  await go(s, '1번째 줄, 이끼, 빼기');
  await expect(s.getByRole('button', { name: '되돌리기' })).toBeFocused();
  await state(page, '실이 모자람');
  await expect(heading(s)).toHaveText('크림 실이 모자라요');
  await state(page, '줄 하나');
  await go(s, '1번째 줄, 숲 초록, 빼기');
  await expect(s.getByText('줄은 하나 이상 있어야 해요')).toBeVisible();
});

for (const part of [0, 1]) {
  test(`every state fits a 360px phone and stays readable (${part + 1}/2)`, async ({ page }) => {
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
            if (!r.width || n.closest('svg') || n.closest('.wc-visually-hidden') || getComputedStyle(n).clipPath !== 'none') continue;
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
