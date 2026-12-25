import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 병원 업무·물류·구매·원가 관리 32종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'ward-board patient-check care-queue order-check med-round nursing-note surgery-check critical-result dispatch-board load-plan delivery-run delivery-proof failed-delivery return-intake dock-schedule cold-chain purchase-request reorder-point supplier-record bid-request price-history invoice-match supply-delay supply-contract unit-cost cost-variance bill-of-materials overhead-split break-even item-margin cost-scenario month-close'.split(' ');
const heading = (s: ReturnType<Page['locator']>) => s.getByRole('heading', { level: 3 }).first();

const go = (s: ReturnType<Page['locator']>, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();


test('a bed that needs care comes first and names stay masked', async ({ page }) => {
  const s = await open(page, 'ward-board');
  await expect(heading(s)).toHaveText('2곳을 먼저 살펴요');
  await expect(s.getByText('김나무')).toHaveCount(0);
  await go(s, '301-1호, 가 봤어요');
  await expect(s.getByRole('button', { name: '되돌리기' })).toBeFocused();
  await expect(heading(s)).toHaveText('1곳을 먼저 살펴요');
  await go(s, '되돌리기');
  await expect(heading(s)).toHaveText('2곳을 먼저 살펴요');
});

test('a patient check needs both answers and stops on a mismatch', async ({ page }) => {
  const s = await open(page, 'patient-check');
  await go(s, '약 드리기로 가기');
  await expect(s.getByRole('radio').first()).toBeFocused();
  await s.getByText('맞아요', { exact: true }).first().click();
  await s.getByText('달라요', { exact: true }).nth(1).click();
  await expect(heading(s)).toHaveText('멈추세요. 다른 환자일 수 있어요');
  await expect(s.getByRole('button', { name: '수간호사 부르기' })).toBeFocused();
  await expect(s.getByRole('button', { name: '약 드리기로 가기' })).toHaveCount(0);
});

test('moving someone ahead needs a reason and a missed call keeps the place', async ({ page }) => {
  const s = await open(page, 'care-queue');
  await go(s, '윤*늘 님 부르기');
  await go(s, '안 보여요');
  await expect(s.getByRole('button', { name: '윤*늘 님 다시 부르기' })).toBeVisible();
  await go(s, '한*솔 님, 먼저 보기');
  await go(s, '더 아파졌어요');
  await expect(heading(s)).toHaveText('다음은 한*솔 님이에요');
  await expect(s.getByText('앞으로 옮김: 더 아파졌어요', { exact: false })).toBeVisible();
});

test('an order that clashes needs a reason', async ({ page }) => {
  const s = await open(page, 'order-check');
  await go(s, '그래도 넣기');
  await go(s, '처방 넣기');
  await expect(s.getByLabel('왜 이 약이 필요한가요?')).toBeFocused();
  await s.getByLabel('왜 이 약이 필요한가요?').fill('다른 약 때문이었어요');
  await go(s, '처방 넣기');
  await expect(heading(s)).toHaveText('처방을 넣었어요');
  await state(page, '몸무게 없음');
  await go(s, '처방 넣기');
  await expect(s.getByLabel('오늘 잰 몸무게')).toBeFocused();
});

test('each medicine is scanned before it is given', async ({ page }) => {
  const s = await open(page, 'med-round');
  await expect(s.getByRole('button', { name: '푸른정 500mg, 줬어요' })).toHaveCount(0);
  await go(s, '푸른정 500mg 찍기');
  await go(s, '푸른정 500mg, 줬어요');
  await expect(heading(s)).toHaveText('오전 9시 약 2가지가 남았어요');
  await go(s, '맑은시럽, 못 줬어요');
  await go(s, '자고 있어요');
  await expect(s.getByText('자고 있어요. 의사에게 알려 주세요')).toBeVisible();
  await go(s, '되돌리기');
  await expect(s.getByRole('status')).toContainText('고친 기록이 남아요');
  await state(page, '다른 약');
  await expect(s.getByRole('button', { name: '푸른정 500mg 찍기' })).toBeDisabled();
});

test('a nursing note needs what was seen and done', async ({ page }) => {
  const s = await open(page, 'nursing-note');
  await go(s, '기록 적기');
  await expect(s.getByLabel('본 것')).toBeFocused();
  await s.getByLabel('본 것').fill('이마가 뜨거워요');
  await go(s, '저장하기');
  await expect(s.getByLabel('한 일')).toBeFocused();
  await s.getByLabel('한 일').fill('의사에게 알렸어요');
  await s.getByLabel('있었던 때').fill('07:10');
  await go(s, '저장하기');
  await expect(s.getByText('오전 9시 25분에 늦게 적음', { exact: false })).toBeVisible();
  await go(s, '전 글 보기');
  await expect(s.getByText('아침을 다 드셨어요', { exact: false })).toBeVisible();
});

test('surgery stops three times and never passes an open point', async ({ page }) => {
  const s = await open(page, 'surgery-check');
  await go(s, '마취 전 확인 끝내기');
  await expect(s.getByRole('checkbox').first()).toBeFocused();
  for (const stage of [0, 1, 2]) {
    for (const i of [0, 1, 2]) await s.getByRole('checkbox').nth(i).check();
    if (stage < 2) await s.getByRole('button', { name: /확인 끝내기/ }).click();
  }
  await s.getByLabel('처음에 센 수').fill('12');
  await s.getByLabel('지금 센 수').fill('11');
  await go(s, '확인 끝내기');
  await expect(heading(s)).toHaveText('모두 멈춰 주세요');
  await expect(s.getByText('앞 12, 지금 11', { exact: false })).toBeVisible();
});

test('a critical value counts as told only when it is read back', async ({ page }) => {
  const s = await open(page, 'critical-result');
  await go(s, '안 받아요');
  await go(s, '정강 의사에게 전화');
  await s.getByLabel('의사가 다시 말한 값').fill('5.8');
  await go(s, '알렸다고 남기기');
  await expect(s.getByText('6.8이 아니에요', { exact: false })).toBeVisible();
  await s.getByLabel('의사가 다시 말한 값').fill('6.8');
  await go(s, '알렸다고 남기기');
  await expect(heading(s)).toHaveText('정강 의사에게 알렸어요');
});

test('a load never goes on a full truck or a tired driver', async ({ page }) => {
  const s = await open(page, 'dispatch-board');
  await expect(s.getByRole('radio', { name: /1톤 차/ })).toBeDisabled();
  await expect(s.getByRole('radio', { name: /정노을/ })).toBeDisabled();
  await go(s, '맡기기');
  await expect(s.getByRole('radio', { name: /3톤/ })).toBeFocused();
  await s.getByRole('radio', { name: /3톤/ }).check();
  await go(s, '맡기기');
  await expect(heading(s)).toHaveText('맡길 짐이 2개 남았어요');
  await expect(s.getByText('2,100 / 3,000kg').first()).toBeVisible();
  await go(s, '되돌리기');
  await expect(heading(s)).toHaveText('맡길 짐이 3개 남았어요');
});

test('what comes off last goes on first', async ({ page }) => {
  const s = await open(page, 'load-plan');
  await expect(heading(s)).toHaveText('나무 상자 4개를 실어요');
  await go(s, '나무 상자 4개, 실었어요');
  await go(s, '유리병 6상자, 없어요');
  await go(s, '포장 상자 30개, 실었어요');
  await expect(heading(s)).toHaveText('없는 짐을 빼고 다 실었어요');
  await expect(s.getByText('660 / 1,000kg')).toBeVisible();
});

test('the door code shows only after arriving', async ({ page }) => {
  const s = await open(page, 'delivery-run', 'mobile');
  await expect(s.getByText('4827', { exact: false })).toHaveCount(0);
  await go(s, '도착했어요');
  await expect(s.getByText('4827', { exact: false })).toBeVisible();
  await go(s, '전했어요');
  await expect(heading(s)).toHaveText('하늘푸드');
  await expect(s.getByText('4827', { exact: false })).toHaveCount(0);
  await state(page, '쉴 때');
  await expect(s.getByRole('button', { name: '도착했어요' })).toHaveCount(0);
});

test('leaving a parcel at the door needs a photo', async ({ page }) => {
  const s = await open(page, 'delivery-proof');
  await go(s, '문 앞에 뒀어요');
  await go(s, '남기기');
  await expect(s.getByRole('button', { name: '사진 찍기' })).toBeFocused();
  await go(s, '사진 찍기');
  await s.getByLabel('전한 수').fill('1');
  await expect(s.getByText('1개가 모자라요')).toBeVisible();
  await go(s, '다르다고 남기기');
  await expect(heading(s)).toHaveText('전한 것을 남겼어요');
});

test('a wrong address is fixed before going again', async ({ page }) => {
  const s = await open(page, 'failed-delivery');
  await go(s, '정하고 알리기');
  await expect(s.getByRole('radio').first()).toBeFocused();
  await s.getByRole('radio').first().check();
  await go(s, '정하고 알리기');
  await expect(heading(s)).toHaveText('봄 님, 긴 상자 1개');
  await go(s, '정하고 알리기');
  await expect(s.getByLabel('맞는 주소')).toBeFocused();
  await state(page, '마지막');
  await expect(s.getByRole('radio')).toHaveCount(2);
});

test('a return says why the refund is smaller', async ({ page }) => {
  const s = await open(page, 'return-intake');
  await go(s, '열어 봤어요');
  await expect(s.getByText('포장값 3,000원 뺌', { exact: false })).toBeVisible();
  await expect(s.getByText('고객에게 갈 말')).toBeVisible();
  await go(s, '깨졌어요');
  await expect(s.getByRole('radio', { name: /다시 팔기/ })).toBeDisabled();
  await s.getByRole('radio', { name: '고치기' }).check();
  await go(s, '돈 돌려주기');
  await expect(heading(s)).toHaveText('28,000원을 돌려줘요');
});

test('two trucks at one door are named and moved', async ({ page }) => {
  const s = await open(page, 'dock-schedule');
  await expect(s.getByText('1번 문, 한빛운송과 맑음물류')).toBeVisible();
  await go(s, '맑음물류 옮기기');
  await expect(s.getByRole('button', { name: /3번 문/ })).toHaveCount(0);
  await go(s, '1번 문 오전 10시');
  await expect(heading(s)).toHaveText('겹친 차가 없어요');
  await go(s, '되돌리기');
  await expect(heading(s)).toHaveText('겹친 차가 1쌍 있어요');
});

test('a gap in the temperature is not called fine', async ({ page }) => {
  const s = await open(page, 'cold-chain');
  await state(page, '기록 끊김');
  await expect(s.getByText('그동안 몇 도였는지 몰라요')).toBeVisible();
  await go(s, '따로 두고 물어보기');
  await expect(heading(s)).toHaveText('따로 두고 답을 기다려요');
});

test('a request shows the stock and how far it is over budget', async ({ page }) => {
  const s = await open(page, 'purchase-request');
  await expect(s.getByText('창고에 12묶음이 있어요', { exact: false })).toBeVisible();
  await s.getByLabel('몇 묶음').fill('20');
  await expect(s.getByText('예산을 10,000원 넘어요')).toBeVisible();
  await go(s, '허락부터 부탁하기');
  await expect(s.getByLabel('왜 필요한가요?')).toBeFocused();
  await s.getByLabel('왜 필요한가요?').fill('1월 포장');
  await go(s, '허락부터 부탁하기');
  await expect(s.getByLabel('언제까지')).toBeFocused();
  await s.getByLabel('언제까지').fill('2027-01-08');
  await go(s, '허락부터 부탁하기');
  await expect(heading(s)).toHaveText('구매팀에 부탁했어요');
});

test('reordering rounds up to a pack and never orders by itself', async ({ page }) => {
  const s = await open(page, 'reorder-point');
  await expect(heading(s)).toContainText('1월 6일');
  await s.getByLabel('살 수').fill('1110');
  await go(s, '살 것에 1,200개 담기');
  await expect(s.getByText('아직 주문하지 않았어요', { exact: false })).toBeVisible();
  await state(page, '이미 늦음');
  await expect(s.getByText('4일 동안 테이프가 없을 거예요')).toBeVisible();
});

test('a supplier is counted, not scored', async ({ page }) => {
  const s = await open(page, 'supplier-record');
  await expect(s.getByText('10번 가운데 8번')).toBeVisible();
  await expect(s.getByText('2번, 가장 길게 6일')).toBeVisible();
  await go(s, '새 서류 부탁하기');
  await expect(s.getByRole('button', { name: '부탁했어요' })).toBeDisabled();
});

test('asking one firm needs a reason and prices stay closed', async ({ page }) => {
  const s = await open(page, 'bid-request');
  await s.getByRole('checkbox', { name: /든든쇠/ }).uncheck();
  await go(s, '1곳에 보내기');
  await expect(s.getByLabel('왜 한 곳에만 묻나요?')).toBeFocused();
  await s.getByRole('checkbox', { name: /새벽금속/ }).check();
  await go(s, '2곳에 보내기');
  await expect(heading(s)).toHaveText('2곳에 부탁했어요');
  await expect(s.getByText('값은 아직 안 보여요', { exact: false })).toBeVisible();
  await state(page, '물음이 옴');
  await s.getByLabel('모두에게 갈 답').fill('네, 칠까지 해 주세요');
  await go(s, '모두에게 답하기');
  await expect(s.getByRole('status')).toContainText('2곳 모두에게');
});

test('a price is compared with a purchase of the same size', async ({ page }) => {
  const s = await open(page, 'price-history');
  await expect(s.getByText('80원, 12.5% 올랐어요', { exact: false })).toBeVisible();
  await expect(s.getByText('많이 사서 쌌어요', { exact: false })).toBeVisible();
  await expect(s.getByText('오를지 내릴지는 여기서 알 수 없어요', { exact: false })).toBeVisible();
});

test('an invoice is paid only for what arrived', async ({ page }) => {
  const s = await open(page, 'invoice-match');
  await expect(heading(s)).toHaveText('1줄이 달라요, 31,000원');
  await go(s, '회계팀에 넘기기');
  await expect(s.getByRole('radio').first()).toBeFocused();
  await s.getByRole('radio').first().check();
  await go(s, '회계팀에 넘기기');
  await expect(heading(s)).toHaveText('1,180,000원을 주기로 했어요');
  await state(page, '값이 다름');
  await expect(s.getByText('하나에 1,400원 더 비싸요')).toBeVisible();
});

test('a delay says what stops and when', async ({ page }) => {
  const s = await open(page, 'supply-delay');
  await expect(heading(s)).toHaveText('1월 8일부터 서랍장을 못 만들어요');
  await go(s, '정하고 알리기');
  await expect(s.getByRole('radio').first()).toBeFocused();
  await s.getByRole('radio', { name: /반을 먼저/ }).check();
  await go(s, '정하고 알리기');
  await expect(heading(s)).toHaveText('반을 먼저 받기로 정했어요');
  await state(page, '새 날을 모름');
  await expect(s.getByRole('radio', { name: /반을 먼저/ })).toBeDisabled();
});

test('buying past the contract shows the other price', async ({ page }) => {
  const s = await open(page, 'supply-contract');
  await expect(s.getByText('580,000원')).toBeVisible();
  await s.getByLabel('이번에 살 수').fill('5000');
  await expect(s.getByText('1,200개는 정한 수를 넘어서', { exact: false })).toBeVisible();
  await expect(s.getByText('2,972,000원')).toBeVisible();
});

test('a missing cost makes it at least', async ({ page }) => {
  const s = await open(page, 'unit-cost');
  await expect(heading(s)).toHaveText('하나에 4,500원');
  await s.getByLabel('만든 수').fill('500');
  await expect(heading(s)).toHaveText('하나에 5,700원');
  await expect(s.getByText('하나마다 500원 모자라요', { exact: false })).toBeVisible();
  await state(page, '빠진 값');
  await expect(heading(s)).toHaveText('하나에 적어도 4,200원');
});

test('a variance is split into price and amount', async ({ page }) => {
  const s = await open(page, 'cost-variance');
  await expect(heading(s)).toHaveText('252,000원 더 들었어요');
  await expect(s.getByText('208,000원 더 듦')).toBeVisible();
  await expect(s.getByText('80,000원 더 듦', { exact: true })).toBeVisible();
  await s.getByLabel('나무판이 왜 달랐나요?').fill('나무 값이 올랐어요');
  await go(s, '까닭 저장하기');
  await expect(s.getByText('적은 까닭을 저장했어요')).toBeVisible();
});

test('parts include waste and say how many can be made', async ({ page }) => {
  const s = await open(page, 'bill-of-materials');
  await expect(heading(s)).toHaveText('지금은 85개까지 만들 수 있어요');
  await expect(s.getByText('나무판 210장')).toBeVisible();
  await go(s, '참나무판 60장 대신 쓰기');
  await expect(heading(s)).toHaveText('100개를 만들 수 있어요');
  await go(s, '서랍 묶음 펼치기');
  await expect(s.getByText('바닥판')).toBeVisible();
});

test('shared costs always add up and a new way needs a reason', async ({ page }) => {
  const s = await open(page, 'overhead-split');
  await expect(s.getByText('1,800,000원')).toBeVisible();
  await go(s, '재료값');
  await expect(s.getByText('3,000,000원')).toHaveCount(2);
  await go(s, '1월부터 이렇게 나누기');
  await expect(s.getByLabel('왜 바꾸나요?')).toBeFocused();
});

test('no number of sales helps when each one loses', async ({ page }) => {
  const s = await open(page, 'break-even');
  await expect(heading(s)).toHaveText('2,000개부터 남아요');
  await s.getByLabel('하나 파는 값').fill('3500');
  await expect(heading(s)).toHaveText('몇 개를 팔아도 남지 않아요');
  await go(s, '처음 값으로');
  await expect(heading(s)).toHaveText('2,000개부터 남아요');
  await s.getByLabel('하나 파는 값').fill('');
  await expect(heading(s)).toHaveText('세 칸을 모두 넣어 주세요');
});

test('an unknown cost is kept apart from the order', async ({ page }) => {
  const s = await open(page, 'item-margin');
  await expect(heading(s)).toHaveText('선반은 팔수록 모자라요');
  await expect(s.getByRole('listitem').first()).toContainText('서랍장');
  await go(s, '비율');
  await expect(s.getByRole('listitem').first()).toContainText('나무 쟁반');
  await expect(s.getByRole('heading', { name: '원가를 아직 몰라요' })).toBeVisible();
});

test('a scenario stays beside the first cost', async ({ page }) => {
  const s = await open(page, 'cost-scenario');
  await expect(heading(s)).toHaveText('하나에 240원 더 들어요');
  await expect(s.getByText('5,440원에 팔아야 해요', { exact: false })).toBeVisible();
  await go(s, '재료값 1% 올리기');
  await expect(heading(s)).toHaveText('하나에 264원 더 들어요');
  await go(s, '처음으로');
  await expect(heading(s)).toHaveText('처음 값과 같아요');
});

test('a month closes only when nothing is stuck and opens with a reason', async ({ page }) => {
  const s = await open(page, 'month-close');
  await expect(s.getByRole('button', { name: '12월 닫기' })).toBeDisabled();
  await go(s, '택배비 청구서 넣기, 했어요');
  await go(s, '함께 쓴 돈 나누기, 했어요');
  await go(s, '12월 닫기');
  await page.getByRole('alertdialog').getByRole('button', { name: '닫기', exact: true }).click();
  await expect(heading(s)).toHaveText('12월을 닫았어요');
  await go(s, '다시 열기');
  await go(s, '다시 열기');
  await expect(s.getByLabel('왜 다시 여나요?')).toBeFocused();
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
