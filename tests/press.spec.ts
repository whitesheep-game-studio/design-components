import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 연구·실험, 뉴스 16종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'lab-notebook protocol-run chemical-label sample-tracker instrument-booking reading-entry paper-list study-consent news-article headline-list correction-notice live-updates story-so-far article-limit topic-follow news-tip'.split(' ');
const heading = (s: ReturnType<Page['locator']>) => s.getByRole('heading', { level: 3 }).first();

const go = (s: ReturnType<Page['locator']>, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();


const dialog = (page: Page, name: string) => page.getByRole('alertdialog').getByRole('button', { name, exact: true }).click();

test('a corrected note keeps the old words and asks why', async ({ page }) => {
  const s = await open(page, 'lab-notebook');
  await go(s, '오전 9시 40분 글 고치기');
  await go(s, '고친 글로 남기기');
  await expect(s.getByLabel('맞는 글')).toBeFocused();
  await s.getByLabel('맞는 글').fill('용액 A를 35도에서 섞음');
  await go(s, '고친 글로 남기기');
  await expect(s.getByLabel('왜 고치나요?')).toBeFocused();
  await s.getByLabel('왜 고치나요?').fill('잘못 옮겨 적음');
  await go(s, '고친 글로 남기기');
  await expect(s.locator('del')).toContainText('25도에서 10분');
  await expect(s.getByText('용액 A를 35도에서 섞음')).toBeVisible();
  await state(page, '확인하고 잠김');
  await expect(s.getByRole('button', { name: /글 고치기/ })).toHaveCount(0);
  await expect(s.getByLabel('덧붙이기')).toBeVisible();
});

test('a step that was done differently stays beside the plan', async ({ page }) => {
  const s = await open(page, 'protocol-run');
  await expect(s.getByText('보안경과 장갑을 먼저 껴 주세요', { exact: false })).toBeVisible();
  await go(s, '다르게 했어요');
  await go(s, '남기기');
  await expect(s.getByLabel('어떻게 다르게 했나요?')).toBeFocused();
  await s.getByLabel('어떻게 다르게 했나요?').fill('4.8g만 넣음');
  await go(s, '남기기');
  await go(s, '했어요, 다음');
  await expect(heading(s)).toHaveText('10분 기다리기');
  await expect(heading(s)).toBeFocused();
  await expect(s.getByText('한 것: 4.8g만 넣음')).toBeVisible();
  await state(page, '때가 지남');
  await expect(s.getByText('7분 지났어요', { exact: false })).toBeVisible();
  await expect(heading(s)).toHaveText('10분 기다리기');
});

test('the signal word is written and a bottle without a sheet is not to be used', async ({ page }) => {
  const s = await open(page, 'chemical-label');
  await expect(heading(s)).toContainText('위험');
  await expect(s.getByText('물로 오래 씻고 병원에 가요')).toBeVisible();
  await state(page, '안전 자료 없음');
  await expect(s.getByText('쓰지 말아 주세요', { exact: false })).toBeVisible();
  await expect(s.getByText('만지기 전에 갖출 것')).toHaveCount(0);
});

test('putting a sample back counts the thaw and can be undone', async ({ page }) => {
  const s = await open(page, 'sample-tracker');
  await go(s, '강물 2번, 넣기');
  await s.getByLabel('다른 자리').check();
  await go(s, '넣었어요');
  await expect(s.getByLabel('새 자리')).toBeFocused();
  await s.getByLabel('새 자리').fill('1번 냉장고, A2');
  await go(s, '넣었어요');
  await expect(s.getByText('강물 2번을 넣었어요. 2번 녹았어요')).toBeVisible();
  await expect(heading(s)).toHaveText('모두 제자리에 있어요');
  await go(s, '되돌리기');
  await expect(heading(s)).toHaveText('밖에 있는 시료 1개');
});

test('an overlap says with whom and offers a free time', async ({ page }) => {
  const s = await open(page, 'instrument-booking');
  await go(s, '잡기');
  await expect(s.getByLabel('쓰기 시작하는 때')).toBeFocused();
  await expect(s.getByText('서준 님과 20분 겹쳐요')).toBeVisible();
  await go(s, '오후 12시로 바꾸기');
  await go(s, '잡기');
  await expect(heading(s)).toHaveText('오후 12시부터 쓸 수 있어요');
  await go(s, '안 쓰게 됐어요, 내놓기');
  await expect(heading(s)).toHaveText('언제 쓸까요?');
});

test('a value far away stays until somebody says why', async ({ page }) => {
  const s = await open(page, 'reading-entry');
  await expect(heading(s)).toHaveText('평균 13.5mg/L');
  await go(s, '3번째 값 빼기');
  await go(s, '평균에서 빼기');
  await expect(s.getByLabel('3번째 값을 왜 빼나요?')).toBeFocused();
  await s.getByLabel('3번째 값을 왜 빼나요?').fill('병이 흔들림');
  await go(s, '평균에서 빼기');
  await expect(heading(s)).toHaveText(/평균 12\.[23]mg/);
  await expect(s.locator('del')).toHaveText('15.9mg/L');
  await s.getByLabel('4번째 값 (mg/L)').fill('열둘');
  await go(s, '보내기');
  await expect(s.getByLabel('4번째 값 (mg/L)')).toBeFocused();
});

test('a copied citation says that the paper was taken back', async ({ page }) => {
  const s = await open(page, 'paper-list');
  await go(s, '흙에서 꺼낸 물이 맑아지는 빠르기, 인용 글 복사');
  await expect(s.getByText('[거둬들인 논문]', { exact: false }).first()).toBeVisible();
  await s.getByRole('switch', { name: /안 읽은 것만 보기/ }).click();
  await expect(s.getByText('읽은 1편을 가렸어요')).toBeVisible();
});

test('saying no is as large as saying yes and leaving is possible', async ({ page }) => {
  const s = await open(page, 'study-consent');
  const [a, b] = await Promise.all(['참여할게요', '안 할게요'].map((n) => s.getByRole('button', { name: n, exact: true }).boundingBox()));
  expect(Math.abs(a!.width - b!.width)).toBeLessThan(2);
  expect(Math.abs(a!.height - b!.height)).toBeLessThan(2);
  for (const c of await s.getByRole('checkbox').all()) await expect(c).not.toBeChecked();
  await go(s, '참여할게요');
  await expect(s.getByRole('checkbox').first()).toBeFocused();
  await s.getByRole('checkbox').first().check();
  await go(s, '참여할게요');
  await expect(heading(s)).toHaveText('참여하기로 했어요');
  await go(s, '그만두기');
  await dialog(page, '그만두기');
  await expect(heading(s)).toHaveText('그만뒀어요');
});

test('an article says if it is news, a view or an advert, and what was changed', async ({ page }) => {
  const s = await open(page, 'news-article');
  await expect(s.getByText('기사', { exact: true })).toBeVisible();
  await state(page, '의견');
  await expect(s.getByText('의견, 쓴 사람의 생각이에요')).toBeVisible();
  await state(page, '광고');
  await expect(s.getByText('광고, 하늘가구가 돈을 냈어요')).toBeVisible();
  await state(page, '고친 글');
  await expect(s.getByText('1,000명에서 1,200명으로', { exact: false })).toBeVisible();
  await state(page, '인공지능 그림');
  await expect(s.getByText('인공지능으로 만들었고', { exact: false })).toBeVisible();
});

test('new headlines wait until they are asked for', async ({ page }) => {
  const s = await open(page, 'headline-list');
  await state(page, '새 기사가 옴');
  await expect(s.getByText('가온역 2번 출구, 1월 말까지 닫는다')).toHaveCount(0);
  await go(s, '새 기사 1편 보기');
  await expect(s.getByText('가온역 2번 출구, 1월 말까지 닫는다')).toBeVisible();
  await expect(s.getByText('여기까지 봤어요')).toBeVisible();
  await s.getByRole('link', { name: /영하 8도/ }).click();
  await expect(s.getByRole('link', { name: /영하 8도/ })).toContainText('읽음');
});

test('a correction shows the wrong words beside the right ones', async ({ page }) => {
  const s = await open(page, 'correction-notice');
  await expect(s.locator('del')).toHaveText('시민 1,000명에게 물었다');
  await go(s, '틀린 것 알리기');
  await go(s, '바로잡아 달라고 보내기');
  await expect(s.getByLabel('무엇이 틀렸나요?')).toBeFocused();
  await s.getByLabel('무엇이 틀렸나요?').fill('네 곳이에요');
  await s.getByLabel('어떻게 알 수 있나요?').fill('시청 누리집');
  await go(s, '바로잡아 달라고 보내기');
  await expect(heading(s)).toHaveText('알려 주신 것을 받았어요');
});

test('live news does not push the page and names who said it', async ({ page }) => {
  const s = await open(page, 'live-updates');
  await expect(s.getByText('근처를 지나던 사람의 말')).toBeVisible();
  await expect(s.locator('.pr-flow > li')).toHaveCount(3);
  await go(s, '새 소식 1개 보기');
  await expect(s.locator('.pr-flow > li')).toHaveCount(4);
  await expect(s.locator('.pr-flow > li').first()).toBeFocused();
  await state(page, '바로잡은 글');
  await expect(s.getByText('물이 발목까지 찼다”고 쓴 것은 틀렸어요', { exact: false })).toBeVisible();
});

test('the story says what is not known yet and opens words in place', async ({ page }) => {
  const s = await open(page, 'story-so-far');
  await expect(s.getByText('아직 모르는 것')).toBeVisible();
  await go(s, '순회 사서');
  await expect(s.getByText('여러 도서관을 돌며 일하는 사서')).toBeVisible();
  await state(page, '정리한 지 오래됨');
  await expect(s.getByText('석 달 전에 정리했어요', { exact: false })).toBeVisible();
});

test('the price after the first month is as large as the first', async ({ page }) => {
  const s = await open(page, 'article-limit');
  await expect(heading(s)).toHaveText('이번 달에 2편 더 읽을 수 있어요');
  await state(page, '다 읽음');
  const [a, b] = await s.locator('.pr-pair dd').evaluateAll((l) => l.map((x) => getComputedStyle(x).fontSize));
  expect(a).toBe(b);
  await expect(s.getByText('도서관에서 볼 수 있어요', { exact: false })).toBeVisible();
  await go(s, '닫기');
  await expect(s.getByRole('button', { name: '더 읽는 길 다시 보기' })).toBeFocused();
});

test('a topic can rest for a week and says when it comes back', async ({ page }) => {
  const s = await open(page, 'topic-follow');
  await go(s, '사고와 재난, 일주일 쉬기');
  await expect(s.getByText('쉬는 중. 1월 4일에 다시 보여요')).toBeVisible();
  await expect(s.getByRole('button', { name: '되돌리기' })).toBeFocused();
  await go(s, '되돌리기');
  await expect(s.getByRole('switch', { name: '사고와 재난 보기' })).toBeChecked();
  await s.getByRole('switch', { name: '고른 주제 먼저 보기' }).click();
  await expect(s.getByText('모든 기사를 시간 차례로 보여요')).toBeVisible();
});

test('a tip asks about the name first and about the place in the photo', async ({ page }) => {
  const s = await open(page, 'news-tip');
  await go(s, '보내기');
  await expect(s.getByRole('radio').first()).toBeFocused();
  await expect(s.getByLabel('이름과 전화번호', { exact: true })).toHaveCount(0);
  await s.getByLabel(/밝히지 않을래요/).check();
  await s.getByLabel('무슨 일인가요?').fill('계단에 물이 고여요');
  await s.getByLabel('어떻게 알게 됐나요?').selectOption('saw');
  await go(s, /사진 넣기/);
  await go(s, '보내기');
  await expect(s.getByRole('alert')).toContainText('지울지 먼저');
  await go(s, '지우고 넣기');
  await go(s, '보내기');
  await expect(heading(s)).toContainText('받았어요');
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
