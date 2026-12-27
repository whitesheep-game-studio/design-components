import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 인사·근태·재고 관리 24종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'hiring-request work-contract pay-change payroll-run staff-transfer required-training workplace-concern leaving-steps time-correction overtime-request week-hours leave-balance flexible-hours work-away attendance-close long-leave stock-transfer stock-hold putaway slow-stock stock-recall asset-loan item-label stock-bundle'.split(' ');
const heading = (s: ReturnType<Page['locator']>) => s.getByRole('heading', { level: 3 }).first();

const go = (s: ReturnType<Page['locator']>, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();


const dialog = (page: Page, name: string) => page.getByRole('alertdialog').getByRole('button', { name, exact: true }).click();

test('a hire asks for the kind of seat, the work and a pay range that makes sense', async ({ page }) => {
  const s = await open(page, 'hiring-request');
  await go(s, '부탁하기');
  await expect(s.getByRole('radio').first()).toBeFocused();
  await s.getByRole('radio').nth(1).check();
  await expect(s.getByText('한결 본부장의 허락이 더 필요해요')).toBeVisible();
  await go(s, '부탁하기');
  await expect(s.getByLabel('무슨 일을 하나요?')).toBeFocused();
  await s.getByLabel('무슨 일을 하나요?').fill('짐 세기');
  await s.getByLabel('한 해 급여, 가장 적게').fill('50000000');
  await go(s, '부탁하기');
  await expect(s.getByLabel('한 해 급여, 가장 적게')).toBeFocused();
  await s.getByLabel('한 해 급여, 가장 적게').fill('30000000');
  await go(s, '부탁하기');
  await expect(heading(s)).toHaveText('인사팀에 부탁했어요');
});

test('a contract with a hole cannot be sent', async ({ page }) => {
  const s = await open(page, 'work-contract');
  await state(page, '빠진 것');
  await go(s, '서명 부탁하기');
  await expect(s.getByLabel('쉬는 날', { exact: true })).toBeFocused();
  await s.getByLabel('쉬는 날', { exact: true }).fill('일요일');
  await go(s, '서명 부탁하기');
  await expect(heading(s)).toHaveText('노을 님에게 보냈어요');
});

test('a big pay change is asked twice and a cut needs a written promise', async ({ page }) => {
  const s = await open(page, 'pay-change');
  await state(page, '크게 바뀜');
  await go(s, '보내기');
  await expect(page.getByRole('alertdialog')).toContainText('950%');
  await dialog(page, '다시 볼게요');
  await expect(s.getByLabel('새 급여, 한 달')).toBeFocused();
  await state(page, '내림');
  await go(s, '보내기');
  await expect(s.getByRole('checkbox')).toBeFocused();
  await s.getByRole('checkbox').check();
  await go(s, '보내기');
  await expect(heading(s)).toHaveText('이강 님에게 보냈어요');
});

test('payroll goes out only after every changed person is checked', async ({ page }) => {
  const s = await open(page, 'payroll-run');
  await expect(s.getByText('152,300,000원')).toHaveCount(0);
  await expect(s.getByRole('button', { name: '은행에 넘기기' })).toBeDisabled();
  for (const n of ['정강', '노을', '봄이']) await go(s, `${n} 님, 확인했어요`);
  await go(s, '은행에 넘기기');
  await expect(page.getByRole('alertdialog')).toContainText('152,300,000원');
  await dialog(page, '넘기기');
  await expect(heading(s)).toHaveText('48명 몫을 은행에 넘겼어요');
  await state(page, '통장 없음');
  for (const n of ['정강', '노을', '봄이']) await go(s, `${n} 님, 확인했어요`);
  await expect(s.getByRole('button', { name: '은행에 넘기기' })).toBeDisabled();
});

test('a person is asked before the teams hear of a move', async ({ page }) => {
  const s = await open(page, 'staff-transfer');
  await go(s, '하늘 님에게 묻기');
  await expect(heading(s)).toHaveText('하늘 님의 답을 기다려요');
  await expect(s.getByRole('button', { name: '정하고 두 팀에 알리기' })).toHaveCount(0);
  await state(page, '좋다고 함');
  await go(s, '정하고 두 팀에 알리기');
  await expect(s.getByRole('checkbox').first()).toBeFocused();
  await s.getByRole('checkbox').first().check();
  await s.getByRole('checkbox').nth(1).check();
  await go(s, '정하고 두 팀에 알리기');
  await expect(heading(s)).toHaveText('2월 1일에 구매팀으로 옮겨요');
});

test('training says what stops when it is late, without blame', async ({ page }) => {
  const s = await open(page, 'required-training');
  await state(page, '날이 지남');
  await expect(s.getByText('들을 때까지 지게차를 몰 수 없어요', { exact: false })).toBeVisible();
  await go(s, '지게차 안전, 듣기');
  await go(s, '고객 정보 지키기, 이어 듣기');
  await expect(heading(s)).toHaveText('꼭 들을 교육을 다 들었어요');
});

test('a concern says who sees it, can be shut at once and keeps the draft here', async ({ page }) => {
  const s = await open(page, 'workplace-concern');
  await s.getByLabel('있었던 일').fill('큰 소리로 꾸짖어요');
  await go(s, '바로 닫기');
  await expect(s.getByText('꾸짖어요')).toHaveCount(0);
  await go(s, '다시 열기');
  await expect(s.getByLabel('있었던 일')).toHaveValue('큰 소리로 꾸짖어요');
  await go(s, '알리기');
  await expect(s.getByRole('radio').first()).toBeFocused();
  await s.getByRole('radio').first().check();
  await expect(s.getByText('인사팀 이강 님만 봐요', { exact: false })).toBeVisible();
  await go(s, '알리기');
  await expect(heading(s)).toHaveText('알려 주셔서 고마워요');
});

test('leaving splits my work from the company work', async ({ page }) => {
  const s = await open(page, 'leaving-steps');
  await expect(s.getByText('4일을 돈으로 받아요')).toBeVisible();
  await s.getByRole('radio').nth(1).check();
  await expect(s.getByText('4일을 1월 12일부터 써요')).toBeVisible();
  for (const i of [0, 1, 2]) await s.getByRole('checkbox').nth(i).check();
  await expect(heading(s)).toHaveText('내가 할 일을 다 했어요');
});

test('a corrected time keeps the first record and knows the next morning', async ({ page }) => {
  const s = await open(page, 'time-correction');
  await go(s, '고쳐 달라고 하기');
  await expect(s.getByRole('button', { name: '찍는 것을 잊었어요' })).toBeFocused();
  await s.getByLabel('퇴근', { exact: true }).fill('00:30');
  await expect(s.getByText('다음 날 오전 12시 30분', { exact: false })).toBeVisible();
  await expect(s.getByText('오전 9시 2분 ~ 없음')).toBeVisible();
  await go(s, '찍는 것을 잊었어요');
  await go(s, '고쳐 달라고 하기');
  await expect(heading(s)).toHaveText('정강 팀장에게 보냈어요');
});

test('overtime past the weekly limit is not sent, and a no needs no reason', async ({ page }) => {
  const s = await open(page, 'overtime-request');
  await s.getByLabel('몇 시간').fill('9');
  await go(s, '물어보기');
  await expect(s.getByLabel('몇 시간')).toBeFocused();
  await expect(s.getByText('8시간까지 넣을 수 있어요', { exact: false })).toBeVisible();
  await state(page, '회사가 부탁함');
  await go(s, '안 할게요');
  await expect(heading(s)).toHaveText('안 하기로 했어요');
  await expect(s.getByRole('textbox')).toHaveCount(0);
});

test('a missing day is not counted as zero', async ({ page }) => {
  const s = await open(page, 'week-hours');
  await expect(heading(s)).toHaveText('36시간 30분 일했어요');
  await state(page, '기록 빠짐');
  await expect(heading(s)).toHaveText('적어도 26시간 30분 일했어요');
  await expect(s.getByRole('cell', { name: '모름' })).toBeVisible();
});

test('leave left adds up', async ({ page }) => {
  const s = await open(page, 'leave-balance');
  await expect(heading(s)).toHaveText('6.5일 남았어요');
  await state(page, '더 씀');
  await expect(heading(s)).toHaveText('1일을 더 썼어요');
});

test('own hours keep the shared hours and the weekly sum', async ({ page }) => {
  const s = await open(page, 'flexible-hours');
  await go(s, '수요일 바꾸기');
  await s.getByLabel('시작', { exact: true }).fill('11:00');
  await go(s, '1월 4일부터 바꾸기');
  await expect(s.getByLabel('시작', { exact: true })).toBeFocused();
  await s.getByLabel('시작', { exact: true }).fill('09:00');
  await go(s, '1월 4일부터 바꾸기');
  await expect(s.getByText('지금은 1시간 모자라요', { exact: false })).toBeVisible();
  await s.getByLabel('끝', { exact: true }).fill('18:00');
  await go(s, '1월 4일부터 바꾸기');
  await expect(heading(s)).toHaveText('1월 4일부터 이렇게 일해요');
});

test('a day that needs the office cannot be spent away', async ({ page }) => {
  const s = await open(page, 'work-away');
  await s.getByLabel('날', { exact: true }).fill('2026-12-30');
  await go(s, '이날로 정하기');
  await expect(s.getByLabel('날', { exact: true })).toBeFocused();
  await s.getByLabel('날', { exact: true }).fill('2026-12-31');
  await go(s, '이날로 정하기');
  await expect(heading(s)).toHaveText('12월 31일 목요일은 밖에서 일해요');
});

test('a month of attendance is asked about, not guessed', async ({ page }) => {
  const s = await open(page, 'attendance-close');
  await go(s, '하늘 님, 12월 9일 수요일, 본인에게 묻기');
  await expect(s.getByText('답을 기다려요')).toBeVisible();
  await expect(s.getByRole('button', { name: '12월 닫기' })).toBeDisabled();
  for (let i = 0; i < 3; i++) {
    await go(s, /, 그대로 두기$/);
    await go(s, '그대로 두기');
    await expect(s.getByLabel('왜 그대로 두나요?')).toBeFocused();
    await s.getByLabel('왜 그대로 두나요?').fill('쉼');
    await go(s, '그대로 두기');
  }
  await go(s, '12월 닫기');
  await dialog(page, '닫기');
  await expect(heading(s)).toHaveText('12월 근태를 닫았어요');
});

test('a long leave counts days and starts with no calls', async ({ page }) => {
  const s = await open(page, 'long-leave');
  await expect(s.getByRole('radio', { name: '안 받기' })).toBeChecked();
  await s.getByLabel('끝', { exact: true }).fill('2027-02-26');
  await expect(heading(s)).toHaveText('26일을 쉬어요');
  await expect(s.getByText('3월 1일 월요일에 돌아와요')).toBeVisible();
  await s.getByLabel('끝', { exact: true }).fill('2027-01-26');
  await go(s, '인사팀에 보내기');
  await expect(s.getByLabel('시작', { exact: true })).toBeFocused();
});

test('goods on the way are in neither store and a gap is told to both', async ({ page }) => {
  const s = await open(page, 'stock-transfer');
  await s.getByLabel('보낼 수').fill('91');
  await go(s, '보내기');
  await expect(s.getByText('90개까지 보낼 수 있어요', { exact: false })).toBeVisible();
  await s.getByLabel('보낼 수').fill('40');
  await go(s, '보내기');
  await expect(heading(s)).toHaveText('40개가 판교로 가는 중이에요');
  await s.getByLabel('받은 수').fill('38');
  await go(s, '판교에서 받기');
  await expect(heading(s)).toHaveText('38개를 받았어요. 2개가 모자라요');
});

test('a hold needs an end and freeing another hold needs a reason', async ({ page }) => {
  const s = await open(page, 'stock-hold');
  await go(s, '별빛상사 몫 풀기');
  await go(s, '풀고 알리기');
  await expect(s.getByLabel('왜 푸나요?')).toBeFocused();
  await s.getByLabel('왜 푸나요?').fill('주문이 없어졌어요');
  await go(s, '풀고 알리기');
  await expect(heading(s)).toHaveText('60개를 더 쓸 수 있어요');
  await s.getByLabel('누구 몫').fill('새벽가게');
  await s.getByLabel('언제까지').fill('');
  await go(s, '잡아 두기');
  await expect(s.getByLabel('언제까지')).toBeFocused();
  await s.getByLabel('언제까지').fill('2027-01-05');
  await go(s, '잡아 두기');
  await expect(heading(s)).toHaveText('50개를 더 쓸 수 있어요');
});

test('goods are put away only by scanning the right place', async ({ page }) => {
  const s = await open(page, 'putaway');
  await go(s, '넣었어요');
  await expect(s.getByLabel('자리 찍기')).toBeFocused();
  await s.getByLabel('자리 찍기').fill('b-3-9');
  await go(s, '넣었어요');
  await expect(s.getByRole('button', { name: '맞는 자리 찍기' })).toBeFocused();
  await go(s, '맞는 자리 찍기');
  await s.getByLabel('자리 찍기').fill('b-3-1');
  await go(s, '넣었어요');
  await expect(heading(s)).toHaveText('B-1-4');
});

test('throwing stock away needs a reason and a second look', async ({ page }) => {
  const s = await open(page, 'slow-stock');
  await go(s, '이렇게 정하기');
  await expect(s.getByRole('radio').first()).toBeFocused();
  await s.getByRole('radio').nth(3).check();
  await go(s, '이렇게 정하기');
  await expect(s.getByLabel('왜 버리나요?')).toBeFocused();
  await s.getByLabel('왜 버리나요?').fill('깨졌어요');
  await go(s, '이렇게 정하기');
  await dialog(page, '버리기로 정하기');
  await expect(heading(s)).toHaveText('버리기로 정했어요');
  await state(page, '산 값 모름');
  await expect(heading(s)).toHaveText('묶인 돈을 아직 몰라요');
});

test('a recall stops the stock first and shows what is not found', async ({ page }) => {
  const s = await open(page, 'stock-recall');
  await expect(s.getByRole('button', { name: /알리기$/ })).toHaveCount(0);
  await go(s, '지금 멈추기');
  await go(s, '산 280명에게 알리기');
  await expect(heading(s)).toHaveText('214명에게 닿았어요');
  await state(page, '수가 안 맞음');
  await expect(s.getByText('12개가 어디 있는지 몰라요', { exact: false })).toBeVisible();
});

test('a loan writes down old marks and shows new ones', async ({ page }) => {
  const s = await open(page, 'asset-loan');
  await go(s, '빌려주기');
  await expect(s.getByRole('button', { name: '하늘', exact: true })).toBeFocused();
  await go(s, '하늘');
  await go(s, '빌려주기');
  await expect(heading(s)).toHaveText('하늘 님이 쓰고 있어요');
  await s.getByRole('checkbox', { name: /화면에 금/ }).check();
  await go(s, '돌려받기');
  await expect(s.getByText('새로 생긴 흠: 화면에 금')).toBeVisible();
});

test('a label that is cut off is not printed', async ({ page }) => {
  const s = await open(page, 'item-label');
  await state(page, '이름이 김');
  await go(s, '24장 뽑기');
  await expect(s.getByLabel('이름', { exact: true })).toBeFocused();
  await go(s, '크게 60×40');
  await go(s, '24장 뽑기');
  await expect(heading(s)).toHaveText('24장을 뽑았어요');
});

test('bundles move both counts and can be undone', async ({ page }) => {
  const s = await open(page, 'stock-bundle');
  await s.getByLabel('몇 묶음').fill('20');
  await go(s, /묶음 만들기$/);
  await go(s, '20묶음 만들기');
  await expect(s.getByText('찻잔이 4개 모자라요', { exact: false })).toBeVisible();
  await s.getByLabel('몇 묶음').fill('10');
  await go(s, '10묶음 만들기');
  await expect(s.getByRole('button', { name: '되돌리기' })).toBeFocused();
  await expect(s.getByRole('row', { name: '찻잔 36 16' })).toBeVisible();
  await go(s, '되돌리기');
  await expect(heading(s)).toHaveText('18묶음까지 만들 수 있어요');
});

for (const part of [0, 1, 2]) {
  test(`every state fits a 360px phone and stays readable (${part + 1}/3)`, async ({ page }) => {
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
