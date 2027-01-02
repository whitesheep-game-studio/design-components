import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 목공소 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const IDS = 'saw-ready blade-swap finger-lost dust-bin oil-rag old-wood wood-dry spray-room'.split(' ');
type Stage = ReturnType<Page['locator']>;
const button = (s: Stage, name: string) => s.getByRole('button', { name, exact: true });
const go = async (s: Stage, ...names: string[]) => { for (const name of names) await button(s, name).first().click(); };
const more = async (s: Stage, name: string, n: number) => { for (let i = 0; i < n; i++) await s.getByRole('button', { name: new RegExp(`^${name} (늘리기|더하기)|^${name}.*\\+`) }).click(); };
const at = (s: Stage, label: string) => s.getByLabel('상태', { exact: true }).selectOption({ label });
const tick = async (s: Stage, ...names: string[]) => { for (const name of names) await s.getByRole('checkbox', { name, exact: true }).check(); };
const sees = (s: Stage, text: string) => expect(s).toContainText(text);
const none = (s: Stage, name: string) => expect(button(s, name)).toHaveCount(0);
const off = (s: Stage, name: string) => expect(button(s, name)).toBeDisabled();

test('the piece is measured and the saw looked at before it runs', async ({ page }) => {
  const s = await open(page, 'saw-ready');
  await sees(s, '기준대 쪽 나무 폭이 얼마예요?');
  await sees(s, '안 잼');
  await off(s, '다음: 톱 보기');
  await more(s, '기준대 쪽 폭', 1);
  await sees(s, '이제 톱을 봐요');
  await go(s, '다음: 톱 보기');
  await sees(s, '켜기 전에 봐요');
  await off(s, '자르기 시작하기');
  await tick(s, '덮개와 쪼갬날이 붙어 있어요', '장갑을 벗고 소매와 끈을 여몄어요', '밀대가 손 닿는 데 있어요', '톱날 앞뒤로 서 있는 분이 없어요');
  await sees(s, '켜도 돼요');
  await go(s, '자르기 시작하기');
  await sees(s, '톱날 옆으로 비켜서서 밀어요');
  await go(s, '끼었거나 타거나 소리가 나요');
  await sees(s, '나무를 잡은 채 톱부터 꺼요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '톱날 옆으로 비켜서서 밀어요');
  await go(s, '끼었거나 타거나 소리가 나요', '멈췄어요. 톱 다시 보기');
  await sees(s, '켜기 전에 봐요');
  await off(s, '자르기 시작하기');
  await tick(s, '덮개와 쪼갬날이 붙어 있어요', '장갑을 벗고 소매와 끈을 여몄어요', '밀대가 손 닿는 데 있어요', '톱날 앞뒤로 서 있는 분이 없어요');
  await go(s, '자르기 시작하기', '다 잘랐어요');
  await sees(s, '끄고 톱날이 멈출 때까지 기다려요');
  await go(s, '톱날이 멈췄어요');
  await sees(s, '톱날을 판 아래로 내려요');
  await go(s, '다음 나무');
  await sees(s, '기준대 쪽 나무 폭이 얼마예요?');
  await sees(s, '안 잼');
});

test('wood that flew back asks who was hit', async ({ page }) => {
  const s = await open(page, 'saw-ready');
  await at(s, '자르는 중');
  await go(s, '나무가 튀었어요');
  await sees(s, '맞은 분이 있나요?');
  await go(s, '그렇거나 모르겠어요');
  await sees(s, '피 나는 데를 세게 눌러요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '맞은 분이 있나요?');
  await go(s, '그렇거나 모르겠어요', '피가 멈췄어요');
  await sees(s, '오늘 병원에 가요');
  await go(s, '안 멈추거나 잘렸거나 모르겠어요');
  await sees(s, '119에 전화해요');
  await sees(s, '계속 누르고 손을 높이 들어요. 손가락이 잘렸으면 말해요');
  await tick(s, '119에 전화했어요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '피 나는 데를 세게 눌러요');
  await go(s, '안 멈추거나 잘렸거나 모르겠어요', '숨을 안 쉬거나 모르겠어요');
  await sees(s, '가슴을 눌러요');
  await go(s, '다시 숨을 쉬어요');
  await none(s, '잘못 눌렀어요');
  await go(s, '구조대에 맡겼어요');
  await sees(s, '톱을 다시 본 다음에 써요');
  await go(s, '다시 봤어요');
  await sees(s, '기준대 쪽 나무 폭이 얼마예요?');
});

test('someone who is cut can be said before anything is measured', async ({ page }) => {
  const s = await open(page, 'saw-ready');
  await go(s, '베였거나 맞았어요');
  await sees(s, '피 나는 데를 세게 눌러요');
  await go(s, '피가 멈췄어요');
  await sees(s, '오늘 병원에 가요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '피 나는 데를 세게 눌러요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '기준대 쪽 나무 폭이 얼마예요?');
  await go(s, '베였거나 맞았어요', '피가 멈췄어요', '병원이나 구급대에 맡겼어요');
  await sees(s, '톱을 다시 본 다음에 써요');
});

test('the plug is out before the blade is touched, and it runs empty first', async ({ page }) => {
  const s = await open(page, 'blade-swap');
  await sees(s, '톱날에 손대기 전에 해요');
  await off(s, '톱날 바꾸기');
  await tick(s, '코드를 뽑아 곁에 뒀어요', '톱날이 완전히 멈췄어요', '새 톱날이 이 톱에 맞는 것이에요', '금이 가거나 이가 빠진 데가 없어요');
  await sees(s, '톱날을 빼도 돼요');
  await go(s, '톱날 바꾸기');
  await sees(s, '화살표 방향대로 끼워요');
  await go(s, '끼우고 조였어요');
  await sees(s, '손으로 돌려 봐요. 닿거나 흔들리나요?');
  await go(s, '그렇거나 모르겠어요');
  await sees(s, '화살표 방향대로 끼워요');
  await go(s, '끼우고 조였어요', '아니에요');
  await sees(s, '옆에 서서 빈 채로 켜 봐요');
  await go(s, '떨거나 소리가 이상하거나 모르겠어요');
  await sees(s, '끄고 코드를 다시 뽑아요');
  await go(s, '처음부터 다시 보기');
  await sees(s, '톱날에 손대기 전에 해요');
  await off(s, '톱날 바꾸기');
  await tick(s, '코드를 뽑아 곁에 뒀어요', '톱날이 완전히 멈췄어요', '새 톱날이 이 톱에 맞는 것이에요', '금이 가거나 이가 빠진 데가 없어요');
  await go(s, '톱날 바꾸기', '끼우고 조였어요', '아니에요', '고르게 돌아요');
  await sees(s, '헌 톱날을 갑에 넣어요');
});

test('a cracked blade is not used again', async ({ page }) => {
  const s = await open(page, 'blade-swap');
  await at(s, '끼우는 중');
  await go(s, '금이 갔거나 이가 빠졌어요');
  await sees(s, '그 톱날은 다시 쓰지 않아요');
  await go(s, '잘못 봤어요');
  await sees(s, '화살표 방향대로 끼워요');
  await go(s, '금이 갔거나 이가 빠졌어요', '다른 톱날을 가져왔어요');
  await sees(s, '톱날에 손대기 전에 해요');
  await off(s, '톱날 바꾸기');
  await go(s, '베였거나 맞았어요');
  await sees(s, '피 나는 데를 세게 눌러요');
  await go(s, '안 멈추거나 잘렸거나 모르겠어요');
  await sees(s, '119에 전화해요');
  await go(s, '구조대에 맡겼어요');
  await sees(s, '톱을 다시 본 다음에 써요');
  await go(s, '다시 봤어요');
  await sees(s, '톱날에 손대기 전에 해요');
});

test('the finger is kept cold without touching the ice', async ({ page }) => {
  const s = await open(page, 'finger-lost');
  await sees(s, '잘린 데를 세게 눌러요');
  await go(s, '누르고 있어요');
  await sees(s, '지금 119에 전화해요');
  await go(s, '전화했어요');
  await sees(s, '잘린 손가락을 찾아요');
  await go(s, '찾았어요');
  await sees(s, '차게 두되 얼음에 닿지 않게 해요');
  await off(s, '구급대 기다리기');
  await tick(s, '깨끗하고 촉촉한 거즈로 감쌌어요', '비닐봉지에 넣고 꼭 막았어요', '그 봉지를 얼음물 봉지에 넣었어요', '이름과 다친 시간을 적었어요');
  await sees(s, '다 쌌어요');
  await go(s, '얼음이나 물에 바로 넣었어요');
  await sees(s, '지금 꺼내요');
  await go(s, '꺼냈어요');
  await sees(s, '차게 두되 얼음에 닿지 않게 해요');
  await off(s, '구급대 기다리기');
  await tick(s, '깨끗하고 촉촉한 거즈로 감쌌어요', '비닐봉지에 넣고 꼭 막았어요', '그 봉지를 얼음물 봉지에 넣었어요', '이름과 다친 시간을 적었어요');
  await go(s, '구급대 기다리기');
  await sees(s, '올 때까지 계속 눌러요');
  await go(s, '구조대에 맡겼어요');
  await sees(s, '잘린 손가락도 함께 보냈나요?');
  await go(s, '함께 보냈어요');
  await sees(s, '기계를 그대로 둬요');
  await go(s, '처음부터');
  await sees(s, '잘린 데를 세게 눌러요');
});

test('a finger found after the crew left is brought after them', async ({ page }) => {
  const s = await open(page, 'finger-lost');
  await at(s, '찾는 중');
  await go(s, '못 찾았어요');
  await sees(s, '올 때까지 계속 눌러요');
  await go(s, '피가 안 멈춰요');
  await sees(s, '더 세게 누르고 천을 위에 덧대요');
  await go(s, '얼굴이 하얗거나 쓰러졌어요');
  await sees(s, '119에 전화해요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '올 때까지 계속 눌러요');
  await go(s, '얼굴이 하얗거나 쓰러졌어요', '숨을 안 쉬거나 모르겠어요');
  await sees(s, '가슴을 눌러요');
  await go(s, '다시 숨을 쉬어요');
  await none(s, '잘못 눌렀어요');
  await go(s, '구조대에 맡겼어요');
  await sees(s, '잘린 손가락도 함께 보냈나요?');
  await go(s, '아직 안 보냈거나 못 찾았어요');
  await sees(s, '잘린 손가락을 찾아요');
  await none(s, '못 찾았어요');
  await none(s, '피가 안 멈춰요');
  await go(s, '찾았어요');
  await tick(s, '깨끗하고 촉촉한 거즈로 감쌌어요', '비닐봉지에 넣고 꼭 막았어요', '그 봉지를 얼음물 봉지에 넣었어요', '이름과 다친 시간을 적었어요');
  await none(s, '구급대 기다리기');
  await go(s, '그 병원으로 가져다줘요');
  await sees(s, '그 병원으로 가져다줘요');
  await go(s, '병원에 줬어요');
  await sees(s, '기계를 그대로 둬요');
});

test('a cut that is not off still means a doctor today', async ({ page }) => {
  const s = await open(page, 'finger-lost');
  await go(s, '베였지만 잘리지는 않았어요');
  await sees(s, '오늘 병원에 가요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '잘린 데를 세게 눌러요');
  await go(s, '베였지만 잘리지는 않았어요', '피가 안 멈춰요');
  await sees(s, '지금 119에 전화해요');
});

test('a full bin is emptied with everything off', async ({ page }) => {
  const s = await open(page, 'dust-bin');
  await sees(s, '통이 얼마나 찼나요?');
  await sees(s, '안 잼');
  await off(s, '켜기');
  await more(s, '찬 정도', 6);
  await sees(s, '75% 이상이에요. 먼저 비워요');
  await none(s, '켜기');
  await go(s, '비우기');
  await sees(s, '통을 열기 전에 해요');
  await off(s, '통 열기');
  await tick(s, '기계가 모두 멈췄어요', '연기와 탄 냄새가 없어요', '가까이에 불이나 불꽃이 없어요', '먼지 마스크와 보안경을 썼어요');
  await sees(s, '통을 열어도 돼요');
  await go(s, '통 열기');
  await sees(s, '톱밥을 밖으로 내가요');
  await go(s, '통을 다시 끼웠어요. 다시 보기');
  await sees(s, '통이 얼마나 찼나요?');
  await sees(s, '안 잼');
  await more(s, '찬 정도', 1);
  await sees(s, '써도 돼요');
  await go(s, '켜기');
  await sees(s, '일하는 동안 켜 둬요');
  await go(s, '일을 마쳤어요');
  await sees(s, '바닥이나 선반 위에 톱밥이 남았나요?');
  await go(s, '그렇거나 모르겠어요');
  await sees(s, '빨아들여 치워요');
  await go(s, '치웠어요. 다시 보기', '아니에요');
  await sees(s, '집에 가기 전에 통을 비워요');
  await go(s, '비우기');
  await sees(s, '통을 열기 전에 해요');
  await off(s, '통 열기');
});

test('smoke means everyone out and the bin stays shut', async ({ page }) => {
  const s = await open(page, 'dust-bin');
  await at(s, '치우는 중');
  await go(s, '연기, 불꽃, 탄 냄새가 나요');
  await sees(s, '열지 않아요. 모두 나가요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '빨아들여 치워요');
  await go(s, '연기, 불꽃, 탄 냄새가 나요', '모두 나왔어요');
  await sees(s, '밖에서 119에 전화해요');
  await go(s, '다쳤거나 연기를 마신 분이 있어요');
  await sees(s, '119에 전화해요');
  await sees(s, '불이 났다고 말해요. 덴 데는 밖에서 물로 식혀요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '밖에서 119에 전화해요');
  await go(s, '다쳤거나 연기를 마신 분이 있어요', '숨을 안 쉬거나 모르겠어요', '다시 숨을 쉬어요');
  await none(s, '잘못 눌렀어요');
  await go(s, '구조대에 맡겼어요');
  await sees(s, '밖에서 119에 전화해요');
  await none(s, '소방대가 다 꺼졌대요');
  await go(s, '전화했어요');
  await sees(s, '멀리서 소방대를 기다려요');
  await none(s, '전화했어요');
  await go(s, '소방대가 다 꺼졌대요');
  await sees(s, '기사가 본 다음에 써요');
  await go(s, '봐 줬어요');
  await sees(s, '통이 얼마나 찼나요?');
});

test('every rag is spread, dried and put under water', async ({ page }) => {
  const s = await open(page, 'oil-rag');
  await sees(s, '마르면 굳는 기름인가요?');
  await go(s, '그렇거나 모르겠어요');
  await sees(s, '걸레를 한 장씩 펴서 말려요');
  await off(s, '시간 세기');
  await tick(s, '한 장씩 펴고 겹치지 않았어요', '밖에 두고 벽에서 떨어뜨렸어요', '햇볕, 불, 난로가 닿지 않아요', '바람에 날려 뭉치지 않게 눌렀어요');
  await sees(s, '이제 말려요');
  await go(s, '시간 세기');
  await sees(s, '말리는 중이에요');
  await off(s, '모두 뻣뻣해요');
  await none(s, '물렁한 것이 있거나 모르겠어요');
  await more(s, '지난 시간', 6);
  await sees(s, '모두 말라서 뻣뻣한가요?');
  await go(s, '물렁한 것이 있거나 모르겠어요');
  await sees(s, '걸레를 한 장씩 펴서 말려요');
  await off(s, '시간 세기');
  await tick(s, '한 장씩 펴고 겹치지 않았어요', '밖에 두고 벽에서 떨어뜨렸어요', '햇볕, 불, 난로가 닿지 않아요', '바람에 날려 뭉치지 않게 눌렀어요');
  await go(s, '시간 세기');
  await more(s, '지난 시간', 6);
  await go(s, '모두 뻣뻣해요');
  await sees(s, '물을 채운 쇠통에 담가요');
  await go(s, '물에 잠겼어요');
  await sees(s, '작업장에 기름 걸레를 두지 않아요');
});

test('a warm heap is not pulled apart', async ({ page }) => {
  const s = await open(page, 'oil-rag');
  await go(s, '뭉쳐 두었거나 쓰레기통에 있어요');
  await sees(s, '연기나 냄새가 나거나 가까이 가면 더운가요?');
  await go(s, '잘못 눌렀어요');
  await sees(s, '마르면 굳는 기름인가요?');
  await go(s, '뭉쳐 두었거나 쓰레기통에 있어요', '아니에요');
  await sees(s, '걸레를 한 장씩 펴서 말려요');
  await go(s, '뭉쳐 두었거나 쓰레기통에 있어요', '그렇거나 모르겠어요');
  await sees(s, '옮기지 않아요. 모두 나가요');
  await go(s, '모두 나왔어요');
  await sees(s, '밖에서 119에 전화해요');
  await go(s, '다쳤거나 연기를 마신 분이 있어요', '구조대에 맡겼어요');
  await sees(s, '밖에서 119에 전화해요');
  await none(s, '소방대가 다 꺼졌대요');
  await go(s, '전화했어요');
  await sees(s, '멀리서 소방대를 기다려요');
  await none(s, '전화했어요');
  await go(s, '소방대가 다 꺼졌대요');
  await sees(s, '다른 걸레도 찾아봐요');
  await go(s, '찾아봤어요. 처음부터 보기');
  await sees(s, '마르면 굳는 기름인가요?');
  await go(s, '덥거나 연기나 매운 냄새가 나요');
  await sees(s, '옮기지 않아요. 모두 나가요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '마르면 굳는 기름인가요?');
});

test('paint and poison come first, and every mark is emptied before the saw', async ({ page }) => {
  const s = await open(page, 'old-wood');
  await sees(s, '칠했거나 푸르스름하거나 약 냄새가 나나요?');
  await go(s, '그렇거나 모르겠어요');
  await sees(s, '갈지 않고 검사부터 해요');
  await go(s, '나왔거나 모르겠어요');
  await sees(s, '이 나무는 자르거나 태우지 않아요');
  await go(s, '잘못 봤어요');
  await sees(s, '갈지 않고 검사부터 해요');
  await go(s, '검사에서 안 나왔어요');
  await sees(s, '금속 탐지기로 훑어요');
  await sees(s, '안 잼');
  await off(s, '한 번 더 훑기');
  await none(s, '빼기');
  await more(s, '금속이 잡힌 데', 3);
  await sees(s, '톱질하기 전에 빼요');
  await go(s, '빼기');
  await sees(s, '못을 모두 빼요');
  await off(s, '한 번 더 훑기');
  await more(s, '뺀 데', 2);
  await sees(s, '표시한 데를 다 뺐어요');
  await go(s, '한 번 더 훑기');
  await sees(s, '탐지기가 또 울리나요?');
  await go(s, '그렇거나 모르겠어요');
  await sees(s, '그 자리로 톱이 안 지나가게 해요');
  await go(s, '표시했어요', '아니에요');
  await sees(s, '톱질하기 전에 해요');
  await off(s, '톱질 시작하기');
  await tick(s, '흙과 모래를 털었어요', '보안경을 썼어요', '먼지 마스크를 쓰고 톱밥을 빨아들여요');
  await sees(s, '톱질해도 돼요');
  await go(s, '톱질 시작하기');
  await sees(s, '천천히 잘라요');
  await go(s, '불꽃이나 쇳소리가 났어요');
  await sees(s, '톱을 꺼요');
  await go(s, '멈췄어요. 다시 훑기');
  await sees(s, '탐지기가 또 울리나요?');
});

test('what is stuck in an eye stays in', async ({ page }) => {
  const s = await open(page, 'old-wood');
  await at(s, '자르는 중');
  await go(s, '눈에 들어갔어요');
  await sees(s, '눈에 박혔거나 많이 아픈가요?');
  await go(s, '아니에요');
  await sees(s, '깨끗한 물로 씻어요');
  await go(s, '아직 아프거나 흐리거나 모르겠어요');
  await sees(s, '빼지 않고 바로 병원에 가요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '눈에 박혔거나 많이 아픈가요?');
  await go(s, '그렇거나 모르겠어요');
  await sees(s, '빼지 않고 바로 병원에 가요');
  await go(s, '병원이나 구급대에 맡겼어요');
  await sees(s, '천천히 잘라요');
  await go(s, '못에 찔렸거나 베였어요');
  await sees(s, '누른 다음 물로 씻어요');
  await go(s, '안 멈추거나 잘렸거나 모르겠어요');
  await sees(s, '119에 전화해요');
  await sees(s, '계속 누르고 손을 높이 들어요. 손가락이 잘렸으면 말해요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '누른 다음 물로 씻어요');
  await go(s, '안 멈추거나 잘렸거나 모르겠어요', '숨을 안 쉬거나 모르겠어요', '다시 숨을 쉬어요');
  await none(s, '잘못 눌렀어요');
  await go(s, '구조대에 맡겼어요');
  await sees(s, '천천히 잘라요');
});

test('the water in the wood is measured, and days alone do not count', async ({ page }) => {
  const s = await open(page, 'wood-dry');
  await sees(s, '나무의 수분을 재요');
  await sees(s, '안 잼');
  await off(s, '만들기 시작하기');
  await none(s, '더 두기');
  await more(s, '나무의 수분', 1);
  await sees(s, '11%가 넘어요. 아직 안 써요');
  await none(s, '만들기 시작하기');
  await go(s, '더 두기');
  await sees(s, '바람이 통하게 쌓아요');
  await off(s, '날 세기');
  await tick(s, '같은 두께의 막대를 사이에 끼웠어요', '바닥과 벽에서 떨어뜨렸어요', '낮게 쌓고 묶어 안 넘어져요');
  await sees(s, '이제 그대로 둬요');
  await go(s, '날 세기');
  await sees(s, '그대로 둬요');
  await off(s, '다시 재기');
  await more(s, '지난 날', 7);
  await sees(s, '다시 재요');
  await go(s, '다시 재기');
  await sees(s, '나무의 수분을 재요');
  await sees(s, '안 잼');
});

test('a fallen stack asks who is under it, again after one is out', async ({ page }) => {
  const s = await open(page, 'wood-dry');
  await at(s, '휨');
  await go(s, '쌓은 나무가 넘어졌어요');
  await sees(s, '밑에 깔린 분이 있나요?');
  await go(s, '잘못 눌렀어요');
  await sees(s, '억지로 펴지 않아요');
  await go(s, '쌓은 나무가 넘어졌어요', '그렇거나 모르겠어요');
  await sees(s, '119에 전화해요');
  await sees(s, '더 안 미끄러질 때만 위부터 들어내요. 다친 분은 옮기지 않아요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '밑에 깔린 분이 있나요?');
  await go(s, '그렇거나 모르겠어요', '숨을 안 쉬거나 모르겠어요');
  await sees(s, '가슴을 눌러요');
  await go(s, '다시 숨을 쉬어요');
  await none(s, '잘못 눌렀어요');
  await go(s, '구조대에 맡겼어요');
  await sees(s, '밑에 깔린 분이 있나요?');
  await go(s, '아니에요');
  await sees(s, '바람이 통하게 쌓아요');
  await off(s, '날 세기');
});

test('no spraying without a fan that blows out, and the fan goes on after it', async ({ page }) => {
  const s = await open(page, 'spray-room');
  await sees(s, '공기를 밖으로 빼는 방인가요?');
  await go(s, '아니거나 모르겠어요');
  await sees(s, '여기서는 뿌리지 않아요');
  await go(s, '옮겼어요. 다시 보기', '네, 밖으로 빼요');
  await sees(s, '뿌리기 전에 해요');
  await off(s, '뿌리기 시작하기');
  await tick(s, '불, 난로, 담배, 불꽃 튀는 기계가 없어요', '환풍기를 켰고, 전등이 칠하는 방에 맞는 것이에요', '총과 통을 접지선에 이었어요', '통에 적힌 마스크·보안경·장갑을 썼어요');
  await sees(s, '뿌려도 돼요');
  await go(s, '뿌리기 시작하기');
  await sees(s, '환풍기 쪽으로 뿌려요');
  await go(s, '환풍기가 멈췄거나 냄새가 세요');
  await sees(s, '뿌리기를 멈추고 나가요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '환풍기 쪽으로 뿌려요');
  await go(s, '다 뿌렸어요');
  await sees(s, '환풍기를 켠 채 나가 있어요');
  await off(s, '들어가기');
  await more(s, '지난 시간', 3);
  await sees(s, '들어가도 돼요');
  await go(s, '들어가기');
  await sees(s, '통을 닫고 걸레를 밖에 펴 둬요');
});

test('fire means everyone out, and it is not forgotten after someone is handed over', async ({ page }) => {
  const s = await open(page, 'spray-room');
  await at(s, '뿌리는 중');
  await go(s, '불이 붙었어요');
  await sees(s, '밖에서 119에 전화해요');
  await go(s, '아프거나 어지럽거나 메스꺼워요');
  await sees(s, '지금 밖으로 나가요');
  await go(s, '나오니 나아졌어요');
  await sees(s, '밖에서 119에 전화해요');
  await go(s, '다쳤거나 연기를 마신 분이 있어요');
  await sees(s, '119에 전화해요');
  await sees(s, '불이 났다고 말해요. 덴 데는 밖에서 물로 식혀요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '밖에서 119에 전화해요');
  await go(s, '다쳤거나 연기를 마신 분이 있어요', '구조대에 맡겼어요');
  await sees(s, '밖에서 119에 전화해요');
  await none(s, '소방대가 다 꺼졌대요');
  await go(s, '전화했어요');
  await sees(s, '멀리서 소방대를 기다려요');
  await none(s, '전화했어요');
  await go(s, '소방대가 다 꺼졌대요');
  await sees(s, '방을 본 다음에 써요');
  await go(s, '봐 줬어요');
  await sees(s, '공기를 밖으로 빼는 방인가요?');
});

test('nobody goes in after someone who lies inside', async ({ page }) => {
  const s = await open(page, 'spray-room');
  await at(s, '뿌리는 중');
  await go(s, '방 안에 쓰러진 분이 있어요');
  await sees(s, '들어가지 않아요. 119에 전화해요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '환풍기 쪽으로 뿌려요');
  await go(s, '방 안에 쓰러진 분이 있어요', '밖으로 나왔어요');
  await sees(s, '119에 전화해요');
  await sees(s, '통에 적힌 이름을 말해요. 맑은 공기에 눕혀요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '들어가지 않아요. 119에 전화해요');
  await go(s, '밖으로 나왔어요', '숨을 안 쉬거나 모르겠어요', '다시 숨을 쉬어요');
  await none(s, '잘못 눌렀어요');
  await go(s, '구조대에 맡겼어요');
  await sees(s, '아직 아무도 들어가지 않아요');
  await go(s, '들어가도 된대요');
  await sees(s, '공기를 밖으로 빼는 방인가요?');
  await go(s, '아프거나 어지럽거나 메스꺼워요', '나오니 나아졌어요');
  await sees(s, '오늘은 더 뿌리지 않아요');
  await go(s, '더 아프거나 그대로거나 모르겠어요', '잘못 눌렀어요');
  await sees(s, '오늘은 더 뿌리지 않아요');
  await go(s, '방 안에 쓰러진 분이 있어요', '잘못 눌렀어요');
  await sees(s, '오늘은 더 뿌리지 않아요');
  await go(s, '저녁에도 아픈 데가 없어요');
  await sees(s, '통을 닫고 걸레를 밖에 펴 둬요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '오늘은 더 뿌리지 않아요');
});

test('a wrong tap goes back to the step it was made in', async ({ page }) => {
  const s = await open(page, 'spray-room');
  await at(s, '뿌리는 중');
  await go(s, '불이 붙었어요');
  await sees(s, '밖에서 119에 전화해요');
  await go(s, '전화했어요');
  await sees(s, '멀리서 소방대를 기다려요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '환풍기 쪽으로 뿌려요');
  await go(s, '아프거나 어지럽거나 메스꺼워요', '방 안에 쓰러진 분이 있어요');
  await sees(s, '들어가지 않아요. 119에 전화해요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '지금 밖으로 나가요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '환풍기 쪽으로 뿌려요');
});

test('the ends and the smoke have a way back too', async ({ page }) => {
  const s = await open(page, 'dust-bin');
  await at(s, '둘레 보기');
  await go(s, '아니에요');
  await sees(s, '집에 가기 전에 통을 비워요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '바닥이나 선반 위에 톱밥이 남았나요?');
  await go(s, '연기, 불꽃, 탄 냄새가 나요', '다쳤거나 연기를 마신 분이 있어요');
  await sees(s, '119에 전화해요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '열지 않아요. 모두 나가요');
  await go(s, '모두 나왔어요', '전화했어요', '소방대가 다 꺼졌대요');
  await sees(s, '기사가 본 다음에 써요');
  await go(s, '다쳤거나 연기를 마신 분이 있어요', '구조대에 맡겼어요');
  await sees(s, '기사가 본 다음에 써요');
});

test('a rag that was put in the wrong place is asked about again', async ({ page }) => {
  const s = await open(page, 'oil-rag');
  await go(s, '아니에요');
  await sees(s, '뚜껑 있는 쇠통에 버려요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '마르면 굳는 기름인가요?');
  await go(s, '아니에요', '버렸어요');
  await sees(s, '작업장에 기름 걸레를 두지 않아요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '뚜껑 있는 쇠통에 버려요');
});

test('a kick while the wood was stuck goes back to the stuck wood', async ({ page }) => {
  const s = await open(page, 'saw-ready');
  await at(s, '끼었음');
  await go(s, '나무가 튀었어요');
  await sees(s, '맞은 분이 있나요?');
  await go(s, '잘못 눌렀어요');
  await sees(s, '나무를 잡은 채 톱부터 꺼요');
  await go(s, '베였거나 맞았어요', '잘못 눌렀어요');
  await sees(s, '나무를 잡은 채 톱부터 꺼요');
});

test('a crack seen by mistake after a cut still goes back', async ({ page }) => {
  const s = await open(page, 'blade-swap');
  await at(s, '끼우는 중');
  await go(s, '금이 갔거나 이가 빠졌어요', '베였거나 맞았어요', '잘못 눌렀어요');
  await sees(s, '그 톱날은 다시 쓰지 않아요');
  await go(s, '잘못 봤어요');
  await sees(s, '화살표 방향대로 끼워요');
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
