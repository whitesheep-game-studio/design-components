import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 건설 현장, 대학 생활 16종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'site-diary drawing-viewer punch-list concrete-pour toolbox-talk site-entry lift-plan progress-photo course-signup timetable-builder degree-check syllabus-view team-project tuition-bill absence-excuse dorm-pass'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();

test('a site diary asks for each crew and only takes additions once sent', async ({ page }) => {
  const s = await open(page, 'site-diary');
  await go(s, '일보 보내기');
  await expect(s.getByText('아직 안 본 줄이 있어요')).toBeVisible();
  await expect(s.getByRole('checkbox', { name: /철근 8명/ })).toBeFocused();
  await go(s, '철근 8명, 늘리기');
  await expect(heading(s)).toHaveText('오늘 온 사람 17명');
  await s.getByRole('checkbox', { name: /거푸집/ }).check();
  await s.getByRole('checkbox', { name: /전기/ }).check();
  await s.getByLabel('오늘 한 일과 자리').fill('3층 바닥 철근 깔기');
  await s.getByRole('checkbox', { name: /일이 멈춘 때가 있어요/ }).check();
  await s.getByLabel('몇 시까지').fill('13:00');
  await go(s, '일보 보내기');
  await expect(s.getByText('시작보다 늦어야 해요')).toBeVisible();
  await s.getByLabel('몇 시까지').fill('15:00');
  await go(s, '일보 보내기');
  await expect(s.getByLabel('왜 멈췄나요?')).toBeFocused();
  await s.getByLabel('왜 멈췄나요?').fill('바람이 셈');
  await go(s, '일보 보내기');
  await expect(heading(s)).toHaveText('일보를 보냈어요');
  await expect(s.getByText('14:00~15:00, 바람이 셈')).toBeVisible();
  await expect(s.getByRole('button', { name: '일보 보내기' })).toHaveCount(0);
  await s.getByLabel('덧붙이기').fill('자재가 더 들어옴');
  await go(s, '덧붙이기');
  await expect(s.getByText('오후 6시에 덧붙임: 자재가 더 들어옴')).toBeVisible();
});

test('an old drawing says so and leads to the new one', async ({ page }) => {
  const s = await open(page, 'drawing-viewer');
  await go(s, '2번 바뀐 곳 보기');
  await expect(s.getByRole('group', { name: /2층 평면 그림, 2배/ })).toBeFocused();
  await go(s, '도면에 없는 것 물어보기');
  await go(s, '설계한 곳에 묻기');
  await expect(s.getByLabel('무엇이 궁금한가요?')).toBeFocused();
  await state(page, '옛 판');
  await expect(heading(s)).toHaveText('3번째 판, 옛 도면이에요');
  await expect(s.getByRole('button', { name: '도면에 없는 것 물어보기' })).toHaveCount(0);
  await go(s, '4번째 판 열기');
  await expect(heading(s)).toHaveText('4번째 판, 지금 쓰는 도면');
  await expect(heading(s)).toBeFocused();
});

test('a repair is closed only by the person who checks it', async ({ page }) => {
  const s = await open(page, 'punch-list');
  await go(s, '2층 욕실, 문 왼쪽 벽, 다시 고쳐 주세요');
  await go(s, '돌려보내기');
  await expect(s.getByLabel('무엇이 아직인가요?')).toBeFocused();
  await s.getByLabel('무엇이 아직인가요?').fill('금이 남아 있음');
  await go(s, '돌려보내기');
  await expect(s.getByText('다시 고칠 까닭: 금이 남아 있음')).toBeVisible();
  await expect(s.getByRole('button', { name: '되돌리기' })).toBeFocused();
  await s.getByLabel('누구로 보나요?').selectOption({ label: '고치는 곳' });
  await expect(s.getByRole('button', { name: /확인했어요/ })).toHaveCount(0);
  await go(s, '2층 욕실, 문 왼쪽 벽, 고쳤어요');
  await expect(heading(s)).toHaveText('고칠 곳 3곳 남음');
  await s.getByLabel('누구로 보나요?').selectOption({ label: '확인하는 사람' });
  await go(s, '2층 욕실, 문 왼쪽 벽, 확인했어요');
  await expect(heading(s)).toHaveText('고칠 곳 2곳 남음');
});

test('concrete that is late or wrong cannot simply be accepted', async ({ page }) => {
  const s = await open(page, 'concrete-pour');
  await go(s, '이 차 받기');
  await expect(s.getByLabel('재 본 슬럼프')).toBeFocused();
  await s.getByLabel('재 본 슬럼프').fill('190');
  await go(s, '이 차 받기');
  await expect(s.getByText('정한 폭을 벗어났어요', { exact: false })).toBeVisible();
  await expect(heading(s)).not.toHaveText('받았어요');
  await s.getByLabel('재 본 슬럼프').fill('160');
  await go(s, '이 차 받기');
  await expect(heading(s)).toHaveText('받았어요');
  await state(page, '때가 지남');
  await expect(s.getByRole('button', { name: '이 차 받기' })).toHaveCount(0);
  await expect(s.getByRole('link', { name: '책임 기술자에게 전화' })).toBeVisible();
  await state(page, '다른 것이 옴');
  await expect(s.getByText('21MPa (다름)')).toBeVisible();
  await expect(s.getByRole('button', { name: '이 차 받기' })).toHaveCount(0);
  await go(s, '돌려보내기');
  await go(s, '돌려보내기');
  await expect(heading(s)).toHaveText('돌려보냈어요');
});

test('a talk needs every risk said and never asks why someone is unwell', async ({ page }) => {
  const s = await open(page, 'toolbox-talk');
  await go(s, 'English');
  await expect(s.getByText('Stay outside the rope')).toBeVisible();
  await go(s, '한국말로 보기');
  await s.getByRole('checkbox', { name: /3층 끝에서/ }).check();
  await go(s, '이야기 마치기');
  await expect(s.getByRole('checkbox', { name: /크레인 아래로/ })).toBeFocused();
  await s.getByRole('checkbox', { name: /크레인 아래로/ }).check();
  await go(s, '이야기 마치기');
  await expect(s.getByText('함께한 사람을 표시해 주세요')).toBeVisible();
  await s.getByRole('checkbox', { name: '가온 님' }).check();
  await go(s, '가온 님, 몸이 안 좋아요');
  await expect(s.getByRole('textbox')).toHaveCount(0);
  await go(s, '이야기 마치기');
  await expect(heading(s)).toHaveText('이야기를 마쳤어요');
  await expect(s.getByText('따로 말할 사람')).toBeVisible();
});

test('the gate never shows others what is missing', async ({ page }) => {
  const s = await open(page, 'site-entry');
  await go(s, '들어가기');
  await expect(heading(s)).toHaveText('들어왔어요');
  await state(page, '빠진 것 있음');
  await expect(heading(s)).toHaveText('안내소로 와 주세요');
  await expect(s.getByText('안전모')).toHaveCount(0);
  await expect(s.getByRole('button', { name: '들어가기' })).toHaveCount(0);
  await s.getByLabel('어느 화면인가요?').selectOption({ label: '내 전화' });
  await expect(s.getByText('안내소에서 빌릴 수 있어요')).toBeVisible();
});

test('a lift over the limit has no start and anyone can stop', async ({ page }) => {
  const s = await open(page, 'lift-plan');
  await expect(heading(s)).toHaveText('들 수 있는 무게의 73%');
  await go(s, '들기 시작');
  await expect(s.getByRole('checkbox', { name: /신호하는 사람/ })).toBeFocused();
  await s.getByLabel('크레인에서 내려놓을 곳까지').selectOption({ label: '16m' });
  await expect(heading(s)).toHaveText('180kg 넘어요');
  await expect(s.getByRole('button', { name: '들기 시작' })).toHaveCount(0);
  await s.getByLabel('크레인에서 내려놓을 곳까지').selectOption({ label: '12m' });
  for (const n of [/신호하는 사람/, /아래에 사람이/, /줄과 고리를/]) await s.getByRole('checkbox', { name: n }).check();
  await expect(s.getByText('안전', { exact: false })).toHaveCount(0);
  await go(s, '들기 시작');
  await go(s, '멈춤');
  await expect(heading(s)).toHaveText('멈췄어요');
  await expect(s.getByText('나중에 써도 돼요', { exact: false }).first()).toBeVisible();
});

test('faces are covered before a photo goes up', async ({ page }) => {
  const s = await open(page, 'progress-photo');
  await go(s, '찍기');
  await go(s, '올리기');
  await expect(heading(s)).toHaveText('같은 자리 사진 3장');
  await state(page, '얼굴이 찍힘');
  await expect(s.getByRole('button', { name: '올리기' })).toHaveCount(0);
  await go(s, '얼굴 가리기');
  await expect(s.getByRole('button', { name: '올리기' })).toBeVisible();
  await state(page, '덮기 전 사진 없음');
  await expect(s.getByText('벽을 덮기 전에 찍어 주세요')).toBeVisible();
});

test('each course has its own answer', async ({ page }) => {
  const s = await open(page, 'course-signup');
  await go(s, '물리의 첫걸음, 신청');
  await expect(s.getByText('신청됨')).toBeVisible();
  await expect(heading(s)).toHaveText('12학점, 18학점까지');
  await expect(s.getByText('물리의 첫걸음과 45분 겹쳐요')).toBeVisible();
  await expect(s.getByRole('button', { name: '글쓰기, 신청' })).toHaveCount(0);
  await go(s, '통계 읽기, 기다리기');
  await expect(s.getByText('대기 3번째. 자리가 나면', { exact: false })).toBeVisible();
  await go(s, '물리의 첫걸음, 빼기');
  await expect(page.getByRole('alertdialog').getByText('자리는 바로 다른 사람에게 가요', { exact: false })).toBeVisible();
  await page.getByRole('alertdialog').getByRole('button', { name: '빼기', exact: true }).click();
  await expect(s.getByRole('button', { name: '글쓰기, 신청' })).toBeVisible();
  await state(page, '실패');
  await expect(s.getByText('신청됐는지 모르겠어요', { exact: false }).first()).toBeVisible();
  await expect(s.getByText('신청됨')).toHaveCount(0);
});

test('a timetable names the minutes that overlap', async ({ page }) => {
  const s = await open(page, 'timetable-builder', 'mobile');
  await expect(s.getByText('물리의 첫걸음과 글쓰기가 45분 겹쳐요')).toBeVisible();
  await expect(s.getByText('걸어서 12분인데 5분뿐', { exact: false })).toBeVisible();
  await s.getByRole('checkbox', { name: /글쓰기/ }).uncheck();
  await expect(heading(s)).toHaveText('옮겨 갈 시간이 모자라요');
  await s.getByLabel('보는 방법').selectOption({ label: '요일마다 목록' });
  await expect(s.getByRole('heading', { name: '월요일' })).toBeVisible();
  await s.getByLabel('어느 안').selectOption({ label: '둘째 안' });
  await expect(heading(s)).toHaveText('겹치는 곳이 없어요');
  await s.getByLabel('어느 안').selectOption({ label: '첫째 안' });
  await expect(s.getByRole('checkbox', { name: /글쓰기/ })).not.toBeChecked();
});

test('credits in progress are not counted as done, and the school decides', async ({ page }) => {
  const s = await open(page, 'degree-check');
  await expect(heading(s)).toHaveText('15학점이 더 필요해요');
  await expect(s.getByText('60학점 가운데 42학점')).toBeVisible();
  await expect(s.getByText('듣는 중 6학점. 남은 12학점', { exact: false })).toBeVisible();
  await state(page, '모두 채움');
  await expect(s.getByText('졸업은 학교가 확인한 뒤에 정해져요', { exact: false })).toBeVisible();
});

test('a syllabus shows this week first and what moved', async ({ page }) => {
  const s = await open(page, 'syllabus-view');
  await expect(s.locator('[aria-current="step"]')).toContainText('3주, 이번 주');
  await go(s, '5주 모두 보기');
  await expect(s.getByText('힘이란 무엇인가')).toBeVisible();
  await expect(s.getByText('100%')).toBeVisible();
  await state(page, '날이 바뀜');
  await expect(s.getByText('1월 11일에서 1월 13일로', { exact: false })).toBeVisible();
});

test('team work shows the empty job first and is handed in only when done', async ({ page }) => {
  const s = await open(page, 'team-project');
  await expect(s.getByRole('listitem').first()).toContainText('그림 그리기');
  await expect(s.getByRole('button', { name: '과제 내기' })).toBeDisabled();
  await s.getByLabel('그림 그리기, 맡은 사람').selectOption({ label: '서준 님' });
  await expect(heading(s)).toHaveText('남은 일 4개');
  await go(s, '자료 찾기, 막혔어요');
  await expect(s.getByRole('listitem').filter({ hasText: '자료 찾기' }).getByText('막힘', { exact: true })).toBeVisible();
  await state(page, '모두 마침');
  await go(s, '과제 내기');
  await expect(heading(s)).toHaveText('과제를 냈어요');
});

test('optional fees start off and the split adds up', async ({ page }) => {
  const s = await open(page, 'tuition-bill');
  await expect(heading(s)).toHaveText('2,650,000원');
  await expect(s.getByRole('checkbox', { name: /학생회비/ })).not.toBeChecked();
  await s.getByRole('checkbox', { name: /학생회비/ }).check();
  await expect(heading(s)).toHaveText('2,665,000원');
  await s.getByRole('radio', { name: /3번에 나눠서/ }).check();
  await expect(heading(s)).toHaveText('889,000원');
  await expect(s.getByText('888,000원')).toHaveCount(2);
  await state(page, '날이 지남');
  await expect(s.getByText('학생 지원실에 말해 주세요', { exact: false })).toBeVisible();
});

test('an absence note goes to every class without the illness', async ({ page }) => {
  const s = await open(page, 'absence-excuse');
  await go(s, '3과목에 보내기');
  await expect(s.getByRole('radio', { name: /몸이 아파요/ })).toBeFocused();
  await s.getByRole('checkbox', { name: /그림 보는 법/ }).uncheck();
  await s.getByRole('radio', { name: /몸이 아파요/ }).check();
  await expect(s.getByRole('textbox')).toHaveCount(0);
  await go(s, '2과목에 보내기');
  await expect(heading(s)).toHaveText('2과목에 보냈어요');
  await expect(s.getByText('기다림')).toHaveCount(2);
  await state(page, '답이 서로 다름');
  await expect(s.getByRole('button', { name: '서류 다시 내기' })).toBeVisible();
});

test('a dorm pass asks for a contact, not the place', async ({ page }) => {
  const s = await open(page, 'dorm-pass');
  await s.getByLabel('돌아오는 날').fill('2026-12-30');
  await go(s, '알리기');
  await expect(s.getByText('나가는 날보다 뒤여야 해요')).toBeVisible();
  await s.getByLabel('돌아오는 날').fill('2027-01-03');
  await expect(heading(s)).toHaveText('3일 밤 나가 자요');
  await go(s, '알리기');
  await expect(s.getByLabel('급할 때 연락할 곳')).toBeFocused();
  await s.getByLabel('급할 때 연락할 곳').fill('010-0000-0000');
  await go(s, '알리기');
  await expect(heading(s)).toHaveText('나가 자는 날을 알렸어요');
  await go(s, '거두기');
  await expect(s.getByRole('button', { name: '되돌리기' })).toBeFocused();
  await state(page, '마감이 지남');
  await expect(s.getByRole('link', { name: '사무실에 전화' })).toBeVisible();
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
