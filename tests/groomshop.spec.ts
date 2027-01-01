import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 애견 미용실 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const state = (page: Page, label: string) => page.locator('.stage .kit-view').getByLabel('상태', { exact: true }).selectOption({ label });
const IDS = 'mat-call blade-heat nail-quick loop-guard dry-watch stress-stop pen-apart nick-tell'.split(' ');
type Stage = ReturnType<Page['locator']>;
const heading = (s: Stage) => s.getByRole('heading', { level: 3 }).first();
const go = (s: Stage, name: string | RegExp) => s.getByRole('button', { name, exact: typeof name === 'string' }).first().click();
const chip = (s: Stage, group: RegExp, v: string) => s.getByRole('group', { name: group }).getByRole('button', { name: v, exact: true }).click();
const button = (s: Stage, name: string | RegExp) => s.getByRole('button', { name });

const said = (s: Stage, text: string) => expect(s.getByText(text, { exact: true }).first()).toBeVisible();

const tick = (s: Stage, name: string | RegExp) => s.getByRole('checkbox', { name }).check();

const more = async (s: Stage, name: RegExp, n: number) => { for (let i = 0; i < n; i++) await s.getByRole('button', { name }).click(); };

test('a mat tight to the skin is clipped only after the owner agrees', async ({ page }) => {
  const s = await open(page, 'mat-call');
  await expect(button(s, '이렇게 정하기')).toBeDisabled();
  await chip(s, /깊이/, '안 들어가요');
  await expect(heading(s)).toHaveText('가위 대신 클리퍼로 밀어요');
  await expect(button(s, '이렇게 정하기')).toHaveCount(0);
  await go(s, '보호자에게 묻기');
  await go(s, '밀지 말래요');
  await said(s, '당겨서 풀지 않아요. 동물병원에서도 볼 수 있다고 알려요');
  await go(s, '적고 다음 자리 보기');
  for (let i = 0; i < 3; i++) { await chip(s, /깊이/, '살까지'); await go(s, '이렇게 정하기'); }
  await chip(s, /깊이/, '안 들어가요');
  await go(s, '보호자에게 묻기');
  await go(s, '밀어도 된대요');
  await said(s, '미는 자리 1곳, 그대로 두는 자리 1곳이에요');
});

test('a sore under the coat stops the grooming', async ({ page }) => {
  const s = await open(page, 'mat-call');
  await go(s, '털 아래에 상처가 있어요');
  await expect(s.getByRole('link', { name: /동물병원/ })).toBeVisible();
});

test('a warm blade is swapped and two warm blades mean a rest', async ({ page }) => {
  const s = await open(page, 'blade-heat');
  await more(s, /민 시간 늘리기/, 2);
  await expect(heading(s)).toHaveText('날을 대어 볼 때예요');
  await expect(button(s, /민 시간 늘리기/)).toBeDisabled();
  await go(s, '대어 보기');
  await go(s, '조금이라도 따뜻해요');
  await expect(heading(s)).toHaveText('2번 날로 바꿔요');
  await go(s, '바꿨어요');
  await go(s, '대어 보기');
  await go(s, '조금이라도 따뜻해요');
  await expect(heading(s)).toHaveText('두 날이 식을 때까지 쉬어요');
  await go(s, '다시 대어 보기');
  await go(s, '시원해요');
  await expect(heading(s)).toHaveText('5분 뒤에 대어 봐요');
});

test('a nail stops at the oval and also when nobody is sure', async ({ page }) => {
  const s = await open(page, 'nail-quick');
  await chip(s, /빛깔/, '검은 발톱');
  await expect(s.locator('.grm-quick')).toHaveCount(0);
  await go(s, '깎고 자른 면 보기');
  await go(s, '하얀 가루 같아요');
  await expect(heading(s)).toHaveText('조금 더 깎아요');
  await go(s, '깎고 자른 면 보기');
  await go(s, '회색이나 분홍 동그라미가 보여요');
  await expect(heading(s)).toHaveText('여기서 멈춰요');
  await expect(button(s, '깎고 자른 면 보기')).toHaveCount(0);
  await go(s, '다음 발톱 보기');
  await said(s, '앞발 2번째 발톱');
  await go(s, '깎고 자른 면 보기');
  await go(s, '잘 모르겠어요');
  await said(s, '잘 모르겠으면 더 깎지 않아요. 거친 끝만 갈아요');
});

test('a bleeding nail is pressed, then the vet', async ({ page }) => {
  const s = await open(page, 'nail-quick');
  await go(s, '깎고 자른 면 보기');
  await go(s, '피가 나요');
  await said(s, '5분 동안 떼어 보지 않아요');
  await go(s, '아직 피가 나요');
  await expect(s.getByRole('link', { name: /동물병원/ })).toBeVisible();
});

test('leaving the table needs the floor or another hand', async ({ page }) => {
  const s = await open(page, 'loop-guard');
  await expect(button(s, '미용대에 올리기')).toBeDisabled();
  for (const x of [/미끄럼/, /손가락/, /쓸 것을/]) await tick(s, x);
  await go(s, '미용대에 올리기');
  await go(s, '가 봐야 해요');
  await expect(s.getByRole('button')).toHaveCount(2);
  await go(s, '동료에게 넘겼어요');
  await go(s, '돌아왔어요');
  await go(s, '가 봐야 해요');
  await go(s, '내려서 대기장에 넣었어요');
  await go(s, '돌아왔어요');
  await expect(button(s, '미용대에 올리기')).toBeDisabled();
});

test('a hanging dog is held up first and seen by a vet', async ({ page }) => {
  const s = await open(page, 'loop-guard');
  await state(page, '매달림');
  await expect(heading(s)).toHaveText('몸을 받쳐 올려요');
  await go(s, '받치고 고리를 풀었어요');
  await expect(heading(s)).toHaveText('멀쩡해 보여도 병원에 보여요');
});

test('a short-nosed dog or an unsure answer closes the box', async ({ page }) => {
  const s = await open(page, 'dry-watch');
  await tick(s, '잘 몰라요');
  await expect(heading(s)).toHaveText('손으로 말려요');
  await expect(button(s, /상자에서 말리기/)).toHaveCount(0);
  await go(s, '손 건조기 켜기');
  await expect(heading(s)).toHaveText('손등에 바람을 대 보며 말려요');
});

test('the box is watched and one sign takes the dog out', async ({ page }) => {
  const s = await open(page, 'dry-watch');
  await go(s, /상자에서 말리기/);
  await more(s, /지난 시간 늘리기/, 5);
  await expect(heading(s)).toHaveText('지금 들여다봐요');
  await expect(button(s, /지난 시간 늘리기/)).toBeDisabled();
  await go(s, '들여다보기');
  await tick(s, /잇몸/);
  await expect(button(s, '아무것도 안 보여요')).toHaveCount(0);
  await go(s, '꺼내서 식히기');
  await said(s, '입과 코는 피해요. 바람을 쐬고 젖은 수건은 덮지 않아요');
  await go(s, '숨이 편해졌어요');
  await expect(heading(s)).toHaveText('나아 보여도 병원에 가요');
});

test('the strongest sign decides, not how many', async ({ page }) => {
  const s = await open(page, 'stress-stop');
  await chip(s, /신호/, '하품');
  await chip(s, /신호/, '입술 핥기');
  await expect(heading(s)).toHaveText('천천히 해요');
  await chip(s, /신호/, '으르렁');
  await expect(heading(s)).toHaveText('오늘은 여기까지 해요');
  await said(s, '멈춰 달라는 말이에요. 혼내지 않아요');
  await go(s, '남은 것 나누기');
  await expect(button(s, '보호자에게 말할 것 보기')).toBeDisabled();
  await chip(s, /남은 것/, '발톱');
  await chip(s, /다시 올 날/, '1주 뒤');
  await go(s, '보호자에게 말할 것 보기');
  await said(s, '본 것: 하품, 입술 핥기, 으르렁. 남은 것: 발톱. 1주 뒤에 이어서 해요');
});

test('two breaks that do not help end the day', async ({ page }) => {
  const s = await open(page, 'stress-stop');
  for (let i = 0; i < 2; i++) { await chip(s, /신호/, '떨림'); await go(s, '쉬기 시작하기'); await go(s, '10분 쉬었어요'); }
  await chip(s, /신호/, '떨림');
  await said(s, '2번 쉬었는데도 이어져요');
  await expect(button(s, '쉬기 시작하기')).toHaveCount(0);
});

test('one animal a pen, cats on their side, a pair only when the owner agrees', async ({ page }) => {
  const s = await open(page, 'pen-apart');
  await chip(s, /칸/, '개 1번');
  await expect(heading(s)).toHaveText('이미 다른 동물이 있어요');
  await expect(button(s, '칸 문 열기 전에 보기')).toBeDisabled();
  await chip(s, /칸/, '고양이 2번');
  await expect(heading(s)).toHaveText('고양이 쪽 칸이에요');
  await chip(s, /칸/, '개 3번');
  await go(s, '칸 문 열기 전에 보기');
  await tick(s, /바깥문/);
  await expect(button(s, '칸에 넣기')).toBeDisabled();
  await tick(s, /줄을/);
  await go(s, '칸에 넣기');
  await go(s, '다음 동물 보기');
  await chip(s, /칸/, '개 3번');
  await expect(heading(s)).toHaveText('보호자에게 물어요');
  await go(s, '같이 둬도 된대요');
  await tick(s, /바깥문/);
  await tick(s, /줄을/);
  await go(s, '칸에 넣기');
  await expect(s.getByRole('img', { name: /개 3번 콩이·두부/ })).toBeVisible();
});

test('a dog that slips out: the outer door first', async ({ page }) => {
  const s = await open(page, 'pen-apart');
  await chip(s, /칸/, '개 2번');
  await go(s, '칸 문 열기 전에 보기');
  await go(s, '빠져나갔어요');
  await expect(heading(s)).toHaveText('바깥문부터 닫아요');
  await go(s, '밖으로 나갔어요');
  await expect(s.getByRole('link', { name: /보호자/ })).toBeVisible();
});

test('a cut on the ear goes to the vet and the owner hears at once', async ({ page }) => {
  const s = await open(page, 'nick-tell');
  await chip(s, /자리/, '귀');
  await go(s, '누르기 시작하기');
  await go(s, '5분 눌렀더니 멎었어요');
  await expect(heading(s)).toHaveText('동물병원부터 불러요');
  await go(s, '병원에 말했어요');
  await go(s, '안 받아요');
  await said(s, '병원은 기다리지 않고 가요');
  await go(s, '통화했어요');
  for (const x of [/때와/, /도구/, /누른/]) await tick(s, x);
  await expect(button(s, '적기 마치기')).toBeDisabled();
  await tick(s, /사진/);
  await go(s, '적기 마치기');
  await expect(heading(s)).toHaveText('상처를 보호자와 같이 봐요');
});

test('a small cut on the belly skips the vet but not the call', async ({ page }) => {
  const s = await open(page, 'nick-tell');
  await chip(s, /자리/, '배');
  await go(s, '누르기 시작하기');
  await go(s, '5분 눌렀더니 멎었어요');
  await expect(heading(s)).toHaveText('지금 보호자에게 전화해요');
  await said(s, '할 말: 미용하다 제가 배 쪽을 베었어요. 5분 눌렀어요. 죄송해요.');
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
