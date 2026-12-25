import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 요리·중고거래·수업·날씨 32종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'recipe-card ingredient-scaler cooking-steps kitchen-timers pantry-list substitute-finder meal-planner shopping-list resale-item sell-form price-guide price-offer meetup-planner trade-status trade-review scam-check roll-call seat-chart group-maker hand-queue live-quiz homework-board grading-rubric grade-book weather-now hourly-forecast weekly-forecast rain-soon typhoon-track sun-moon tide-table activity-weather'.split(' ');
const heading = (s: ReturnType<Page['locator']>) => s.getByRole('heading', { level: 3 }).first();

test('recipes warn about food you cannot eat and name what is missing', async ({ page }) => {
  const s = await open(page, 'recipe-card');
  await expect(s.getByText('못 먹는 달걀이 들어가요')).toBeVisible();
  await expect(s.getByText('재료 5가지 가운데 애호박이 없어요')).toBeVisible();
  await s.getByLabel('있는 재료로 되는 것만').check();
  await expect(s.getByRole('heading', { level: 4 })).toHaveCount(1);
});

test('amounts become fractions a spoon can measure', async ({ page }) => {
  const s = await open(page, 'ingredient-scaler');
  await s.getByRole('button', { name: '한 사람 늘리기' }).click();
  await expect(s.getByRole('checkbox', { name: '두부 1과 2분의 1 모' })).toBeVisible();
  await expect(s.getByRole('checkbox', { name: '된장 3 큰술' })).toBeVisible();
  await expect(s.getByRole('checkbox', { name: '소금 조금' })).toBeVisible();
  await s.getByRole('button', { name: 'ml로 보기' }).click();
  await expect(s.getByRole('checkbox', { name: '된장 45밀리리터' })).toBeVisible();
});

test('a cooking timer keeps going on the next step', async ({ page }) => {
  const s = await open(page, 'cooking-steps');
  await s.getByRole('button', { name: '다음 걸음' }).click();
  await expect(heading(s)).toBeFocused();
  await s.getByRole('button', { name: '8분 재기' }).click();
  await s.getByRole('button', { name: '다음 걸음' }).click();
  await expect(s.getByRole('timer')).toHaveText(/^(8:00|7:5\d)$/);
  await expect(s.getByText('2번째 걸음', { exact: false })).toBeVisible();
});

test('kitchen timers put the soonest first and keep a finished one', async ({ page }) => {
  const s = await open(page, 'kitchen-timers');
  await expect(s.getByRole('timer').first()).toHaveAttribute('aria-label', /달걀 삶기/);
  await state(page, '하나가 끝남');
  await expect(heading(s)).toHaveText('다 된 것 1개');
  await s.getByRole('button', { name: '달걀 삶기 끄기' }).click();
  await expect(heading(s)).toBeFocused();
});

test('food past its day is never called safe or trash', async ({ page }) => {
  const s = await open(page, 'pantry-list');
  await expect(s.getByText('1일 지났어요', { exact: false })).toBeVisible();
  await expect(s.getByText('헷갈리면 먹지 마세요', { exact: false })).toBeVisible();
  await s.getByRole('button', { name: '우유 버림' }).click();
  await s.getByRole('button', { name: '되돌리기' }).click();
  await expect(s.getByRole('button', { name: '우유 버림' })).toBeVisible();
});

test('a swap you cannot eat has no button', async ({ page }) => {
  const s = await open(page, 'substitute-finder');
  await expect(s.getByText('못 먹는 견과류가 들어 있어요')).toBeVisible();
  await expect(s.getByRole('button', { name: /캐슈너트/ })).toHaveCount(0);
});

test('meals move by button and swap with the other day', async ({ page }) => {
  const s = await open(page, 'meal-planner');
  await s.getByRole('button', { name: '월요일 두부 된장찌개 옮기기' }).click();
  await s.getByRole('button', { name: /목요일 저녁으로 옮기기/ }).click();
  await expect(s.getByText('두부 된장찌개를 목요일로 옮겼어요. 달걀볶음밥은 월요일로 갔어요.')).toBeVisible();
  await expect(s.getByRole('button', { name: '목요일 두부 된장찌개 옮기기' })).toBeFocused();
});

test('adding the same thing raises the amount', async ({ page }) => {
  const s = await open(page, 'shopping-list');
  await s.getByLabel('더 살 것').fill('대파');
  await s.getByRole('button', { name: '넣기', exact: true }).click();
  await expect(s.getByText('이미 있어서 대파 2단으로 늘렸어요.')).toBeVisible();
});

test('a reserved item says so and blocks talking', async ({ page }) => {
  const s = await open(page, 'resale-item');
  await state(page, '예약됨');
  await expect(s.getByRole('button', { name: '다른 분이 예약했어요' })).toBeDisabled();
});

test('medicine cannot be listed, and a flaw must be answered', async ({ page }) => {
  const s = await open(page, 'sell-form');
  await s.getByLabel('무엇인가요?').fill('감기약');
  await expect(s.getByText('의약품은 올릴 수 없어요')).toBeVisible();
  await s.getByLabel('무엇인가요?').fill('나무 의자');
  await s.getByRole('button', { name: '쓴 자국이 조금 있어요' }).click();
  await s.getByRole('button', { name: '올리기', exact: true }).click();
  await expect(s.getByLabel('흠이나 빠진 것')).toBeFocused();
  await s.getByLabel('살펴봤는데 흠이 없어요').check();
  await s.getByLabel('값', { exact: true }).fill('12000');
  await expect(s.getByLabel('값', { exact: true })).toHaveValue('12,000');
  await s.getByRole('button', { name: '올리기', exact: true }).click();
  await expect(heading(s)).toHaveText('올렸어요');
});

test('few sales draw no range', async ({ page }) => {
  const s = await open(page, 'price-guide');
  await expect(s.getByText('많이 팔린 값은', { exact: false })).toBeVisible();
  await state(page, '몇 건뿐');
  await expect(s.getByText('3건뿐이라 범위는 알기 어려워요')).toBeVisible();
});

test('taking an offer asks once more, a late one is not a sale', async ({ page }) => {
  const s = await open(page, 'price-offer');
  await expect(s.getByText('9,000원(20%) 낮아요')).toBeVisible();
  await s.getByRole('button', { name: '다시 제안' }).click();
  await s.getByLabel('얼마면 좋을까요?').fill('30000');
  await s.getByRole('button', { name: '이 값으로 보내기' }).click();
  await expect(s.getByText('36,000원보다 높게 써 주세요', { exact: false })).toBeVisible();
  await s.getByRole('button', { name: '그만두기' }).click();
  await s.getByRole('button', { name: '받기', exact: true }).click();
  await page.getByRole('button', { name: '이 값에 팔기' }).click();
  await expect(heading(s)).toHaveText('36,000원에 팔기로 했어요');
  await state(page, '때가 지남');
  await expect(s.getByText('팔린 것은 아니에요', { exact: false })).toBeVisible();
});

test('a meeting is set only when both agree', async ({ page }) => {
  const s = await open(page, 'meetup-planner');
  await s.getByRole('button', { name: '이렇게 물어보기' }).click();
  await expect(s.getByText('구름 님도 좋다고 하면 약속이 돼요')).toBeVisible();
  await state(page, '만나러 가는 중');
  await expect(s.getByLabel('내 위치 보여 주기')).not.toBeChecked();
});

test('saying it arrived asks first and moves the money', async ({ page }) => {
  const s = await open(page, 'trade-status');
  await expect(s.getByText('별빛마켓이 맡음')).toBeVisible();
  await s.getByRole('button', { name: '잘 받았어요' }).click();
  await page.getByRole('alertdialog').getByRole('button', { name: '잘 받았어요' }).click();
  await expect(heading(s)).toHaveText('거래가 끝났어요');
});

test('a review with a phone number is stopped', async ({ page }) => {
  const s = await open(page, 'trade-review');
  await s.getByRole('button', { name: '좋았어요' }).click();
  await s.getByLabel(/한마디/).fill('010-0000-0000 으로 연락하세요');
  await s.getByRole('button', { name: '후기 남기기' }).click();
  await expect(s.getByLabel(/한마디/)).toBeFocused();
  await expect(s.getByText('전화번호가 들어 있어요. 지워 주세요')).toBeVisible();
});

test('no scam sign is not called safe', async ({ page }) => {
  const s = await open(page, 'scam-check');
  await expect(heading(s)).toHaveText('돈을 보내지 마세요');
  await state(page, '못 찾음');
  await expect(s.getByText('안전하다는 뜻은 아니에요', { exact: false })).toBeVisible();
});

test('roll call names who is not marked before saving', async ({ page }) => {
  const s = await open(page, 'roll-call');
  await s.getByRole('button', { name: '저장하기' }).click();
  await expect(s.getByText('4명을 아직 안 적었어요')).toBeVisible();
  await expect(s.getByRole('button', { name: '이바다 왔음' })).toBeFocused();
  await s.getByRole('button', { name: '안 적은 4명을 왔음으로' }).click();
  await s.getByRole('button', { name: '이바다 안 옴' }).click();
  await expect(s.getByLabel('안 온 까닭')).toHaveValue('아직 몰라요');
  await s.getByRole('button', { name: '저장하기' }).click();
  await expect(heading(s)).toHaveText('출석을 저장했어요');
});

test('seats swap, and the front seat stays in front', async ({ page }) => {
  const s = await open(page, 'seat-chart');
  await s.getByRole('button', { name: /김하늘/ }).click();
  await s.getByRole('button', { name: /정별/ }).click();
  await expect(s.getByText('김하늘과 정별의 자리를 바꿨어요.')).toBeVisible();
  await s.getByRole('button', { name: '섞기' }).click();
  await expect(s.getByRole('button', { name: /첫째 줄 .*한들/ })).toBeVisible();
  await s.getByRole('button', { name: /한들/ }).click();
  await s.getByRole('button', { name: /셋째 줄 첫째 자리/ }).click();
  await expect(s.getByText('한들은 앞줄에 앉아야 해서 바꾸지 않았어요.')).toBeVisible();
});

test('groups never leave one alone and keep two apart', async ({ page }) => {
  const s = await open(page, 'group-maker');
  await expect(s.getByText('3명 모둠 1개, 2명 모둠 3개')).toBeVisible();
  await s.getByRole('button', { name: '나누기', exact: true }).click();
  await expect(heading(s)).toHaveText('4모둠으로 나눴어요');
  const both = await s.locator('.dy-groups > li').evaluateAll((g) => g.some((x) => x.textContent!.includes('박구름') && x.textContent!.includes('이바다')));
  expect(both).toBe(false);
});

test('raising a hand says which place', async ({ page }) => {
  const s = await open(page, 'hand-queue');
  await s.getByRole('button', { name: '질문' }).click();
  await expect(heading(s)).toHaveText('내 차례는 4번째예요');
  await s.getByRole('button', { name: '손 내리기' }).click();
  await expect(heading(s)).toHaveText('3명이 기다려요');
});

test('votes stay hidden until the answer opens', async ({ page }) => {
  const s = await open(page, 'live-quiz');
  await s.getByLabel('햇빛을 되비춰요').check();
  await s.getByRole('button', { name: '답 내기' }).click();
  await expect(s.getByText('13명')).toHaveCount(0);
  await s.getByRole('button', { name: '답 열기' }).click();
  await expect(s.getByText('13명')).toBeVisible();
  await expect(s.getByText('맞는 답', { exact: true })).toBeVisible();
});

test('late homework stays and says what being late costs', async ({ page }) => {
  const s = await open(page, 'homework-board');
  await expect(s.getByText('늦으면 5점을 빼요', { exact: false })).toBeVisible();
  await s.getByRole('button', { name: '시 한 편 쓰기 내기' }).click();
  await s.getByRole('button', { name: '내기', exact: true }).click();
  await expect(heading(s)).toHaveText('낼 것이 1개 있어요');
});

test('the total waits until every rule is graded', async ({ page }) => {
  const s = await open(page, 'grading-rubric');
  await expect(s.getByText('합계는 아직이에요', { exact: false })).toBeVisible();
  await s.getByRole('button', { name: '돌려주기' }).click();
  await expect(s.getByRole('group', { name: /근거/ }).getByRole('radio').first()).toBeFocused();
  await s.getByRole('group', { name: /근거/ }).getByRole('radio').nth(1).check();
  await s.getByRole('group', { name: /문장/ }).getByRole('radio').first().check();
  await expect(s.getByText('합계 10점 / 12점')).toBeVisible();
});

test('a score above the top is refused, a failed save keeps the score', async ({ page }) => {
  const s = await open(page, 'grade-book');
  await s.getByRole('button', { name: /이바다 지도 안 매김/ }).click();
  await s.getByLabel('이바다 · 지도').fill('12');
  await s.getByRole('button', { name: '저장', exact: true }).click();
  await expect(s.getByText('만점은 10점이에요')).toBeVisible();
  await s.getByLabel('이바다 · 지도').fill('8');
  await s.getByRole('button', { name: '저장', exact: true }).click();
  await expect(heading(s)).toHaveText('다 매겼어요');
  await state(page, '실패');
  await expect(s.getByRole('button', { name: /이바다 지도 7점, 저장 못 함/ })).toBeVisible();
});

test('old weather is not called now', async ({ page }) => {
  const s = await open(page, 'weather-now');
  await expect(heading(s)).toHaveText('별빛동 지금');
  await state(page, '오래된 값');
  await expect(heading(s)).toHaveText('별빛동 오전 11시');
});

test('hours can be read as a table', async ({ page }) => {
  const s = await open(page, 'hourly-forecast');
  await expect(s.getByText('확률이 높아도 많이 온다는 뜻은 아니에요', { exact: false })).toBeVisible();
  await s.getByRole('button', { name: '표로 보기' }).click();
  await expect(s.getByRole('row')).toHaveCount(10);
});

test('a day opens into morning and afternoon', async ({ page }) => {
  const s = await open(page, 'weekly-forecast');
  await s.getByRole('button', { name: /^오늘/ }).click();
  await expect(s.getByText('비 · 80%', { exact: true })).toBeVisible();
  await expect(s.getByRole('button', { name: /목요일 31일.*바뀔 수 있어요/ })).toBeVisible();
});

test('old rain clouds give no time', async ({ page }) => {
  const s = await open(page, 'rain-soon');
  await expect(heading(s)).toHaveText('12분 뒤에 비가 와요');
  await state(page, '오래된 값');
  await expect(heading(s)).toHaveText('언제 올지 지금은 몰라요');
});

test('the typhoon area is explained and listed in words', async ({ page }) => {
  const s = await open(page, 'typhoon-track');
  await expect(s.getByText('범위 밖에도 비바람이 셀 수 있어요', { exact: false })).toBeVisible();
  await expect(s.getByText('제주 남쪽 420km', { exact: false })).toBeVisible();
});

test('a place where the sun does not set has no set time', async ({ page }) => {
  const s = await open(page, 'sun-moon');
  await s.getByRole('button', { name: '다음 날' }).click();
  await expect(s.getByText('오후 5:18')).toBeVisible();
  await state(page, '해가 안 지는 곳');
  await expect(s.getByText('해 지는 때')).toHaveCount(0);
});

test('the tide turning says to come out', async ({ page }) => {
  const s = await open(page, 'tide-table');
  await state(page, '나와야 함');
  await expect(s.getByRole('alert')).toContainText('지금 나오세요');
  await expect(s.getByText('119에 전화', { exact: false })).toBeVisible();
});

test('changing my limits changes the good time', async ({ page }) => {
  const s = await open(page, 'activity-weather');
  await expect(heading(s)).toHaveText('오전 9시부터 오후 1시까지 좋아요');
  await s.getByRole('button', { name: '내 기준 고치기' }).click();
  await s.getByRole('button', { name: '바람 기준 낮추기' }).click();
  await s.getByRole('button', { name: '바람 기준 낮추기' }).click();
  await expect(heading(s)).toHaveText('오전 9시부터 오전 11시까지 좋아요');
  await state(page, '좋은 때 없음');
  await expect(heading(s)).toHaveText('오늘은 좋은 때가 없어요');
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
            if (!r.width || n.closest('svg') || n.closest('.dy-hours') || n.closest('.wc-visually-hidden') || getComputedStyle(n).clipPath !== 'none') continue;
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
