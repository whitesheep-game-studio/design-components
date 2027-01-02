import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 조경·나무 손질 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const IDS = 'saw-kick tree-fall hung-tree chip-pull line-branch hornet-nest mow-stone tree-hang'.split(' ');
type Stage = ReturnType<Page['locator']>;
const button = (s: Stage, name: string) => s.getByRole('button', { name, exact: true });
const go = async (s: Stage, ...names: string[]) => { for (const name of names) await button(s, name).first().click(); };
const more = async (s: Stage, name: string, n: number) => { for (let i = 0; i < n; i++) await s.getByRole('button', { name: new RegExp(`^${name} (늘리기|더하기)|^${name}.*\\+`) }).click(); };
const at = (s: Stage, label: string) => s.getByLabel('상태', { exact: true }).selectOption({ label });
const tick = async (s: Stage, ...names: string[]) => { for (const name of names) await s.getByRole('checkbox', { name, exact: true }).check(); };
const sees = (s: Stage, text: string) => expect(s).toContainText(text);
const none = (s: Stage, name: string) => expect(button(s, name)).toHaveCount(0);
const off = (s: Stage, name: string) => expect(button(s, name)).toBeDisabled();

test('the saw is checked first, and a stuck saw is not pulled out', async ({ page }) => {
  const s = await open(page, 'saw-kick');
  await sees(s, '켜기 전에 해요');
  await off(s, '켤게요');
  await tick(s, '체인 브레이크를 걸면 체인이 멈춰요', '체인이 잘 들고 늘어지지 않았어요', '안전모, 얼굴 가리개, 다리 보호대, 안전화를 했어요', '톱 둘레에 아무도 없어요');
  await sees(s, '켜도 돼요');
  await go(s, '켤게요');
  await sees(s, '톱 끝 위쪽이 나무에 닿지 않게 해요');
  await go(s, '톱이 끼었어요');
  await sees(s, '끄고, 잡아당기지 않아요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '톱 끝 위쪽이 나무에 닿지 않게 해요');
  await go(s, '톱이 끼었어요', '빠졌어요. 다시 해요');
  await sees(s, '톱 끝 위쪽이 나무에 닿지 않게 해요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '켜도 돼요');
  await go(s, '켤게요', '톱을 껐어요');
  await sees(s, '식은 다음 기름을 넣어요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '톱 끝 위쪽이 나무에 닿지 않게 해요');
  await go(s, '톱을 껐어요', '또 자르기');
  await sees(s, '켜기 전에 해요');
  await off(s, '켤게요');
});

test('a saw that jumped is turned off and looked at', async ({ page }) => {
  const s = await open(page, 'saw-kick');
  await at(s, '자르는 중');
  await go(s, '톱이 튀었어요');
  await sees(s, '끄고 몸부터 봐요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '톱 끝 위쪽이 나무에 닿지 않게 해요');
  await go(s, '톱이 튀었어요', '베였거나 맞았어요');
  await sees(s, '피 나는 데를 세게 눌러요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '끄고 몸부터 봐요');
  await go(s, '베였거나 맞았어요', '피가 멈췄어요');
  await sees(s, '오늘 병원에 가요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '피 나는 데를 세게 눌러요');
  await go(s, '안 멈추거나 모르겠어요');
  await sees(s, '119에 전화해요');
  await sees(s, '계속 누르고 높이 들어요. 무엇에 다쳤는지 말해요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '피 나는 데를 세게 눌러요');
  await go(s, '안 멈추거나 모르겠어요', '숨을 안 쉬거나 모르겠어요');
  await sees(s, '가슴을 눌러요');
  await go(s, '다시 숨을 쉬어요');
  await none(s, '잘못 눌렀어요');
  await go(s, '구조대에 맡겼어요');
  await sees(s, '아직 이 톱을 쓰지 않아요');
  await go(s, '다 봤어요. 처음부터');
  await sees(s, '켜기 전에 해요');
});

test('nobody is near when a tree is cut', async ({ page }) => {
  const s = await open(page, 'tree-fall');
  await sees(s, '나무 키의 두 배 안에 사람이 있나요?');
  await go(s, '그렇거나 모르겠어요');
  await sees(s, '내보내고 길을 막아요');
  await go(s, '잘못 봤어요');
  await sees(s, '나무 키의 두 배 안에 사람이 있나요?');
  await go(s, '그렇거나 모르겠어요', '나갔어요');
  await sees(s, '나무 키의 두 배 안에 사람이 있나요?');
  await go(s, '아니에요');
  await sees(s, '베기 전에 해요');
  await off(s, '벨게요');
  await go(s, '잘못 봤어요');
  await sees(s, '나무 키의 두 배 안에 사람이 있나요?');
  await go(s, '아니에요');
  await tick(s, '뒤쪽 비스듬히 비켜설 길을 치웠어요', '썩은 데, 죽은 가지, 기운 쪽을 봤어요', '전깃줄이 없고 바람이 세지 않아요', '서로 신호를 정했어요');
  await sees(s, '베어도 돼요');
  await go(s, '벨게요');
  await sees(s, '넘어가기 시작하면 비켜서요');
  await go(s, '사람이 들어왔어요');
  await sees(s, '톱을 멈추고 내보내요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '넘어가기 시작하면 비켜서요');
  await go(s, '사람이 들어왔어요', '나갔어요. 다시 해요');
  await sees(s, '넘어가기 시작하면 비켜서요');
  await go(s, '넘어갔어요');
  await sees(s, '다가가기 전에 위를 봐요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '넘어가기 시작하면 비켜서요');
  await go(s, '다른 나무에 걸렸어요');
  await sees(s, '아래로 가지 않아요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '넘어가기 시작하면 비켜서요');
  await go(s, '다른 나무에 걸렸어요', '아직 서 있거나 모르겠어요');
  await sees(s, '이 나무에 가까이 가지 않아요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '아래로 가지 않아요');
  await go(s, '기계로 내렸어요');
  await sees(s, '다가가기 전에 위를 봐요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '아래로 가지 않아요');
});

test('a tree that cracks means stepping away, and someone under it is a call', async ({ page }) => {
  const s = await open(page, 'tree-fall');
  await at(s, '베는 중');
  await go(s, '갈라지거나 다른 데로 기울어요');
  await sees(s, '톱을 두고 비켜서요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '넘어가기 시작하면 비켜서요');
  await go(s, '갈라지거나 다른 데로 기울어요', '아직 서 있거나 모르겠어요');
  await sees(s, '이 나무에 가까이 가지 않아요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '톱을 두고 비켜서요');
  await go(s, '저절로 넘어갔어요');
  await sees(s, '다가가기 전에 위를 봐요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '톱을 두고 비켜서요');
  await go(s, '나무에 깔렸어요');
  await sees(s, '119에 전화해요');
  await sees(s, '나무에 깔렸다고 말해요. 구조대 없이 굴리지 않아요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '톱을 두고 비켜서요');
  await go(s, '나무에 깔렸어요', '구조대에 맡겼어요');
  await sees(s, '이 나무에 가까이 가지 않아요');
  await none(s, '잘못 눌렀어요');
  await go(s, '베였거나 맞았어요', '안 멈추거나 모르겠어요');
  await sees(s, '계속 누르고 높이 들어요. 무엇에 다쳤는지 말해요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '피 나는 데를 세게 눌러요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '이 나무에 가까이 가지 않아요');
  await go(s, '내렸어요. 처음부터');
  await sees(s, '나무 키의 두 배 안에 사람이 있나요?');
});

test('a cut hand beside a cracked tree keeps everyone away from it', async ({ page }) => {
  const s = await open(page, 'tree-fall');
  await go(s, '베였거나 맞았어요', '피가 멈췄어요', '병원이나 구급대에 맡겼어요');
  await sees(s, '나무 키의 두 배 안에 사람이 있나요?');
  await go(s, '갈라지거나 다른 데로 기울어요', '베였거나 맞았어요', '피가 멈췄어요', '병원이나 구급대에 맡겼어요');
  await sees(s, '이 나무에 가까이 가지 않아요');
});

test('a hung tree is closed off and pulled from far away', async ({ page }) => {
  const s = await open(page, 'hung-tree');
  await sees(s, '아래로 가지 않아요');
  await off(s, '다 했어요');
  await tick(s, '나무 키의 두 배까지 막았어요', '톱을 끄고 모두 나왔어요', '어느 쪽으로 미끄러질지 봤어요', '다른 나무로 쳐서 내리지 않기로 했어요');
  await sees(s, '이제 내릴 방법을 정해요');
  await go(s, '다 했어요');
  await sees(s, '당길 윈치나 기계가 있나요?');
  await go(s, '잘못 봤어요');
  await sees(s, '이제 내릴 방법을 정해요');
  await go(s, '다 했어요', '없거나 모르겠어요');
  await sees(s, '막아 두고 기계를 불러요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '당길 윈치나 기계가 있나요?');
  await go(s, '둘 다 있어요');
  await sees(s, '멀리서 당겨요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '당길 윈치나 기계가 있나요?');
  await go(s, '둘 다 있어요', '안 움직여요');
  await sees(s, '막아 두고 기계를 불러요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '멀리서 당겨요');
  await go(s, '안 움직여요', '기계가 왔어요');
  await sees(s, '당길 윈치나 기계가 있나요?');
  await go(s, '둘 다 있어요', '땅에 내려왔어요');
  await sees(s, '구르지 않는 쪽에 서서 가지를 잘라요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '멀리서 당겨요');
  await go(s, '땅에 내려왔어요', '또 걸린 나무');
  await sees(s, '아래로 가지 않아요');
  await off(s, '다 했어요');
});

test('someone under a hung tree is called out, not followed', async ({ page }) => {
  const s = await open(page, 'hung-tree');
  await tick(s, '나무 키의 두 배까지 막았어요', '톱을 끄고 모두 나왔어요', '어느 쪽으로 미끄러질지 봤어요', '다른 나무로 쳐서 내리지 않기로 했어요');
  await go(s, '다 했어요', '없거나 모르겠어요', '아래로 들어간 분이 있어요');
  await sees(s, '나오라고 불러요. 따라 들어가지 않아요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '막아 두고 기계를 불러요');
  await go(s, '아래로 들어간 분이 있어요', '나무에 깔렸어요');
  await sees(s, '119에 전화해요');
  await sees(s, '나무에 깔렸고 더 떨어질 수 있다고 말해요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '나오라고 불러요. 따라 들어가지 않아요');
  await go(s, '나왔어요. 다시 봐요');
  await sees(s, '아래로 가지 않아요');
  await off(s, '다 했어요');
});

test('a jam is cleared only after the blade stands still', async ({ page }) => {
  const s = await open(page, 'chip-pull');
  await sees(s, '켜기 전에 해요');
  await off(s, '켤게요');
  await tick(s, '멈춤 막대를 눌러 보니 멈췄어요', '늘어진 소매, 끈, 목이 긴 장갑이 없어요', '멈춤 막대 옆에 한 분이 더 있어요', '발에 걸릴 것과 밧줄을 치웠어요');
  await sees(s, '켜도 돼요');
  await go(s, '켤게요');
  await sees(s, '굵은 쪽부터 넣고, 놓고 비켜서요');
  await go(s, '막혔어요');
  await sees(s, '끄고 열쇠를 빼요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '굵은 쪽부터 넣고, 놓고 비켜서요');
  await go(s, '막혔어요', '날이 다 멈췄어요');
  await sees(s, '날을 고정하고 꺼내요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '끄고 열쇠를 빼요');
  await go(s, '날이 다 멈췄어요', '뚫었어요. 처음부터');
  await sees(s, '켜기 전에 해요');
  await off(s, '켤게요');
});

test('someone pulled in means the stop bar and a call', async ({ page }) => {
  const s = await open(page, 'chip-pull');
  await at(s, '넣는 중');
  await go(s, '몸이 끌려 들어가요');
  await sees(s, '멈춤 막대를 쳐요. 당기지 않아요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '굵은 쪽부터 넣고, 놓고 비켜서요');
  await go(s, '몸이 끌려 들어가요', '멈췄어요. 전화해요');
  await sees(s, '119에 전화해요');
  await sees(s, '기계에 끼었다고 말해요. 잡아당기지 않아요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '멈춤 막대를 쳐요. 당기지 않아요');
  await go(s, '멈췄어요. 전화해요', '구조대에 맡겼어요');
  await sees(s, '켜기 전에 해요');
  await go(s, '베였거나 맞았어요', '안 멈추거나 모르겠어요');
  await sees(s, '계속 누르고 높이 들어요. 무엇에 다쳤는지 말해요');
  await go(s, '잘못 눌렀어요', '잘못 눌렀어요');
  await sees(s, '켜기 전에 해요');
});

test('a branch on the line means everyone away until the power company is done', async ({ page }) => {
  const s = await open(page, 'line-branch');
  await sees(s, '가지가 전깃줄에 닿았거나 3m 안인가요?');
  await go(s, '그렇거나 모르겠어요');
  await sees(s, '모두 10m 넘게 떨어져요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '가지가 전깃줄에 닿았거나 3m 안인가요?');
  await go(s, '그렇거나 모르겠어요', '전력 회사에 전화했어요');
  await sees(s, '전기를 끊었다고 할 때까지 기다려요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '모두 10m 넘게 떨어져요');
  await go(s, '전력 회사에 전화했어요', '다 치웠대요. 처음부터');
  await sees(s, '가지가 전깃줄에 닿았거나 3m 안인가요?');
  await go(s, '아니에요');
  await sees(s, '자르기 전에 해요');
  await off(s, '자를게요');
  await go(s, '잘못 봤어요');
  await sees(s, '가지가 전깃줄에 닿았거나 3m 안인가요?');
  await go(s, '아니에요');
  await tick(s, '가지가 줄 쪽으로 떨어질 수 없어요', '비가 안 오고 나무가 말랐어요', '아래에서 줄만 보는 분이 있어요', '쇠 사다리와 쇠 장대를 안 써요');
  await sees(s, '잘라도 돼요');
  await go(s, '자를게요');
  await sees(s, '가지를 줄로 묶어 내려요');
  await go(s, '가지가 줄에 닿았어요');
  await sees(s, '모두 10m 넘게 떨어져요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '가지를 줄로 묶어 내려요');
  await go(s, '다 내렸어요');
  await sees(s, '줄에 가까운 가지를 적어 둬요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '가지를 줄로 묶어 내려요');
  await go(s, '불꽃이 튀거나 불이 났어요');
  await sees(s, '멀리서 119에 전화해요');
  await none(s, '소방대가 돌아가도 된대요');
  await go(s, '전화했어요');
  await sees(s, '멀리서 소방대를 기다려요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '멀리서 119에 전화해요');
  await go(s, '전화했어요', '소방대가 돌아가도 된대요');
  await sees(s, '전기를 끊었다고 할 때까지 기다려요');
});

test('a cut hand leaves the half cut tree, the jam and the fallen tree where they are', async ({ page }) => {
  const s = await open(page, 'tree-fall');
  await at(s, '베는 중');
  await go(s, '베였거나 맞았어요', '피가 멈췄어요', '병원이나 구급대에 맡겼어요');
  await sees(s, '이 나무에 가까이 가지 않아요');
  await go(s, '내렸어요. 처음부터');
  await sees(s, '나무 키의 두 배 안에 사람이 있나요?');
});

test('a tree that is down stays down after the hospital', async ({ page }) => {
  const s = await open(page, 'hung-tree');
  await at(s, '내려옴');
  await go(s, '베였거나 맞았어요', '피가 멈췄어요', '병원이나 구급대에 맡겼어요');
  await sees(s, '구르지 않는 쪽에 서서 가지를 잘라요');
});

test('a jam is still there after the hospital', async ({ page }) => {
  const s = await open(page, 'chip-pull');
  await at(s, '막힘');
  await go(s, '베였거나 맞았어요', '피가 멈췄어요', '병원이나 구급대에 맡겼어요');
  await sees(s, '끄고 열쇠를 빼요');
});

test('a fire is still there after the shock', async ({ page }) => {
  const s = await open(page, 'line-branch');
  await at(s, '자르는 중');
  await go(s, '불꽃이 튀거나 불이 났어요', '전화했어요', '감전된 분이 있어요', '전화했어요', '전기를 끊었대요', '구조대에 맡겼어요');
  await sees(s, '멀리서 소방대를 기다려요');
});

test('an eye that got worse on the way is never pressed', async ({ page }) => {
  const s = await open(page, 'mow-stone');
  await at(s, '깎는 중');
  await go(s, '눈에 튀었어요', '가렸어요', '안 보이거나 피가 나거나 박혔어요');
  await sees(s, '119에 전화해요');
  await sees(s, '눈에 튀었다고 말해요. 가린 채 가만히 앉아요');
  await none(s, '안 멈추거나 모르겠어요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '지금 안과나 응급실에 가요');
  await go(s, '잘못 눌렀어요', '잘못 눌렀어요', '베였거나 맞았어요', '피가 멈췄어요', '안 멈추거나 모르겠어요');
  await sees(s, '119에 전화해요');
  await sees(s, '계속 누르고 높이 들어요. 무엇에 다쳤는지 말해요');
});

test('someone who can hardly breathe is a call at once', async ({ page }) => {
  const s = await open(page, 'hornet-nest');
  await at(s, '치우기 기다리기');
  await go(s, '벌이 덤벼요', '멀리 왔어요', '숨차거나 어지럽거나 두드러기예요');
  await sees(s, '119에 전화해요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '쏘인 분이 있나요?');
  await go(s, '숨차거나 어지럽거나 두드러기예요', '구조대에 맡겼어요');
  await sees(s, '건드리지 말고 천천히 물러나요');
});

test('nobody touches someone who got a shock before the line is off', async ({ page }) => {
  const s = await open(page, 'line-branch');
  await at(s, '자르는 중');
  await go(s, '감전된 분이 있어요');
  await sees(s, '그분도 나무도 만지지 않아요');
  await none(s, '전기를 끊었대요');
  await none(s, '구조대에 맡겼어요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '가지를 줄로 묶어 내려요');
  await go(s, '감전된 분이 있어요', '전화했어요');
  await sees(s, '전기를 끊을 때까지 기다려요');
  await none(s, '전화했어요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '그분도 나무도 만지지 않아요');
  await go(s, '전화했어요', '전기를 끊었대요');
  await sees(s, '119에 전화해요');
  await sees(s, '전깃줄에 감전됐다고 말해요. 멀쩡해 보여도 병원에 가요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '전기를 끊을 때까지 기다려요');
  await go(s, '전기를 끊었대요', '구조대에 맡겼어요');
  await sees(s, '전기를 끊었다고 할 때까지 기다려요');
});

test('a nest is left alone and reported', async ({ page }) => {
  const s = await open(page, 'hornet-nest');
  await sees(s, '벌이 한곳으로 드나드나요?');
  await go(s, '아니에요');
  await sees(s, '일해도 돼요. 계속 살펴요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '벌이 한곳으로 드나드나요?');
  await go(s, '아니에요', '벌집을 찾았어요');
  await sees(s, '건드리지 말고 천천히 물러나요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '일해도 돼요. 계속 살펴요');
  await go(s, '벌집을 찾았어요', '신고했어요');
  await sees(s, '치울 때까지 여기서 일하지 않아요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '건드리지 말고 천천히 물러나요');
  await go(s, '신고했어요', '치웠어요. 처음부터');
  await sees(s, '벌이 한곳으로 드나드나요?');
});

test('someone who was stung is watched', async ({ page }) => {
  const s = await open(page, 'hornet-nest');
  await at(s, '치우기 기다리기');
  await go(s, '벌이 덤벼요');
  await sees(s, '머리를 감싸고 20m 넘게 뛰어요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '치울 때까지 여기서 일하지 않아요');
  await go(s, '벌이 덤벼요', '멀리 왔어요');
  await sees(s, '쏘인 분이 있나요?');
  await go(s, '잘못 눌렀어요');
  await sees(s, '머리를 감싸고 20m 넘게 뛰어요');
  await go(s, '멀리 왔어요', '그렇거나 모르겠어요');
  await sees(s, '앉히고 혼자 두지 않아요');
  await off(s, '숨도 몸도 평소 같아요');
  await more(s, '지난 분', 6);
  await sees(s, '지금 어떤지 물어봐요');
  await go(s, '숨차거나 어지럽거나 두드러기예요');
  await sees(s, '119에 전화해요');
  await sees(s, '벌에 쏘였다고 말해요. 주사기 펜이 있으면 쓰고 눕혀요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '지금 어떤지 물어봐요');
  await go(s, '숨도 몸도 평소 같아요');
  await sees(s, '건드리지 말고 천천히 물러나요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '지금 어떤지 물어봐요');
  await go(s, '숨도 몸도 평소 같아요', '벌이 덤벼요', '멀리 왔어요', '그렇거나 모르겠어요');
  await sees(s, '앉히고 혼자 두지 않아요');
  await go(s, '여러 번이나 입, 목을 쏘였어요', '구조대에 맡겼어요');
  await sees(s, '건드리지 말고 천천히 물러나요');
});

test('the blade stops for people and for grass', async ({ page }) => {
  const s = await open(page, 'mow-stone');
  await sees(s, '켜기 전에 해요');
  await off(s, '켤게요');
  await tick(s, '돌, 병, 철사를 주웠어요', '덮개가 있고 날을 꽉 조였어요', '얼굴 가리개, 다리 보호대, 안전화를 했어요', '다른 분이 어디 있는지 알아요');
  await sees(s, '켜도 돼요');
  await go(s, '켤게요');
  await sees(s, '돌, 벽, 땅에 날을 대지 않아요');
  await sees(s, '15m 안에 사람이 오면 날을 멈춰요');
  await go(s, '사람이 들어왔어요');
  await sees(s, '날을 멈추고 기다려요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '돌, 벽, 땅에 날을 대지 않아요');
  await go(s, '사람이 들어왔어요', '나갔어요. 다시 해요');
  await sees(s, '돌, 벽, 땅에 날을 대지 않아요');
  await go(s, '풀이 감겼어요');
  await sees(s, '엔진부터 꺼요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '돌, 벽, 땅에 날을 대지 않아요');
  await go(s, '풀이 감겼어요', '뺐어요. 다시 해요');
  await sees(s, '돌, 벽, 땅에 날을 대지 않아요');
  await go(s, '엔진을 껐어요');
  await sees(s, '날에 덮개를 씌워요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '돌, 벽, 땅에 날을 대지 않아요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '켜도 돼요');
});

test('a hit eye is covered and goes to an eye doctor', async ({ page }) => {
  const s = await open(page, 'mow-stone');
  await at(s, '깎는 중');
  await go(s, '눈에 튀었어요');
  await sees(s, '비비지 말고 안 눌리게 가려요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '돌, 벽, 땅에 날을 대지 않아요');
  await go(s, '눈에 튀었어요', '가렸어요');
  await sees(s, '지금 안과나 응급실에 가요');
  await none(s, '안 멈추거나 모르겠어요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '비비지 말고 안 눌리게 가려요');
  await go(s, '안 보이거나 피가 나거나 박혔어요');
  await sees(s, '119에 전화해요');
  await sees(s, '눈에 튀었다고 말해요. 가린 채 가만히 앉아요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '비비지 말고 안 눌리게 가려요');
  await go(s, '가렸어요', '병원이나 구급대에 맡겼어요');
  await sees(s, '아직 예초기를 쓰지 않아요');
  await go(s, '베였거나 맞았어요', '피가 멈췄어요');
  await sees(s, '오늘 병원에 가요');
  await none(s, '안 보이거나 피가 나거나 박혔어요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '피 나는 데를 세게 눌러요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '아직 예초기를 쓰지 않아요');
  await go(s, '다 봤어요. 처음부터');
  await sees(s, '켜기 전에 해요');
});

test('someone who hangs and can talk is brought down', async ({ page }) => {
  const s = await open(page, 'tree-hang');
  await sees(s, '올라가기 전에 해요');
  await off(s, '올라갈게요');
  await tick(s, '썩지 않은 산 가지에 줄을 걸었어요', '줄과 안전대에 상한 데가 없어요', '올라와 구할 분과 장비가 아래에 있어요', '나무 아래를 막았어요');
  await sees(s, '올라가도 돼요');
  await go(s, '올라갈게요');
  await sees(s, '자르기 전에 줄 두 개를 걸어요');
  await go(s, '매달려서 못 내려와요');
  await sees(s, '말하고 움직일 수 있나요?');
  await go(s, '잘못 눌렀어요');
  await sees(s, '자르기 전에 줄 두 개를 걸어요');
  await go(s, '매달려서 못 내려와요', '둘 다 돼요');
  await sees(s, '다리를 들게 하고 바로 내려요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '말하고 움직일 수 있나요?');
  await go(s, '둘 다 돼요', '내려왔어요');
  await sees(s, '오늘 병원에 가요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '다리를 들게 하고 바로 내려요');
  await go(s, '내려왔어요', '병원이나 구급대에 맡겼어요');
  await sees(s, '아직 아무도 올라가지 않아요');
  await go(s, '다 봤어요. 처음부터');
  await sees(s, '올라가기 전에 해요');
});

test('no answer, or a fall, is a call at once', async ({ page }) => {
  const s = await open(page, 'tree-hang');
  await at(s, '올라가 있음');
  await go(s, '매달려서 못 내려와요', '안 되거나 모르겠어요');
  await sees(s, '119에 전화해요');
  await sees(s, '매달렸는지 떨어졌는지 말해요. 떨어졌으면 머리를 움직이지 않아요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '말하고 움직일 수 있나요?');
  await go(s, '잘못 눌렀어요');
  await sees(s, '자르기 전에 줄 두 개를 걸어요');
  await go(s, '나무에서 떨어졌어요');
  await sees(s, '119에 전화해요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '자르기 전에 줄 두 개를 걸어요');
  await go(s, '나무에서 떨어졌어요', '숨을 안 쉬거나 모르겠어요');
  await sees(s, '가슴을 눌러요');
  await go(s, '구조대에 맡겼어요');
  await sees(s, '아직 아무도 올라가지 않아요');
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
