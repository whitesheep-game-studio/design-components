import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 쓰레기 수거·환경미화 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const IDS = 'truck-back step-ride pack-pull bin-hook load-fire bag-leak road-sweep tip-floor'.split(' ');
type Stage = ReturnType<Page['locator']>;
const button = (s: Stage, name: string) => s.getByRole('button', { name, exact: true });
const go = async (s: Stage, ...names: string[]) => { for (const name of names) await button(s, name).first().click(); };
const more = async (s: Stage, name: string, n: number) => { for (let i = 0; i < n; i++) await s.getByRole('button', { name: new RegExp(`^${name} (늘리기|더하기)|^${name}.*\\+`) }).click(); };
const at = (s: Stage, label: string) => s.getByLabel('상태', { exact: true }).selectOption({ label });
const tick = async (s: Stage, ...names: string[]) => { for (const name of names) await s.getByRole('checkbox', { name, exact: true }).check(); };
const sees = (s: Stage, text: string) => expect(s).toContainText(text);
const none = (s: Stage, name: string) => expect(button(s, name)).toHaveCount(0);
const off = (s: Stage, name: string) => expect(button(s, name)).toBeDisabled();

test('nobody is behind, and the truck stops when nobody is seen', async ({ page }) => {
  const s = await open(page, 'truck-back');
  await sees(s, '차 뒤에 사람이 있나요?');
  await go(s, '그렇거나 모르겠어요');
  await sees(s, '움직이지 말고 먼저 내보내요');
  await go(s, '잘못 봤어요');
  await sees(s, '차 뒤에 사람이 있나요?');
  await go(s, '그렇거나 모르겠어요', '비켰어요');
  await sees(s, '차 뒤에 사람이 있나요?');
  await go(s, '아니에요');
  await sees(s, '뒤로 가기 전에 해요');
  await off(s, '뒤로 갈게요');
  await go(s, '잘못 봤어요');
  await sees(s, '차 뒤에 사람이 있나요?');
  await go(s, '아니에요');
  await tick(s, '차 뒤에 탄 분이 없어요', '손짓할 분이 거울에 보여요', '가라, 멈추라는 손짓을 정했어요', '비상등을 켜고 창문을 내렸어요');
  await sees(s, '뒤로 가도 돼요');
  await go(s, '뒤로 갈게요');
  await sees(s, '손짓하는 분이 안 보이면 멈춰요');
  await go(s, '안 보이거나 사람이 왔어요');
  await sees(s, '멈추고 움직이지 않아요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '손짓하는 분이 안 보이면 멈춰요');
  await go(s, '안 보이거나 사람이 왔어요', '서로 보여요. 다시 가요');
  await sees(s, '손짓하는 분이 안 보이면 멈춰요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '뒤로 가도 돼요');
  await go(s, '뒤로 갈게요', '차를 세웠어요');
  await sees(s, '브레이크를 채우고 열쇠를 빼요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '손짓하는 분이 안 보이면 멈춰요');
  await go(s, '차를 세웠어요', '또 뒤로 가기');
  await sees(s, '차 뒤에 사람이 있나요?');
});

test('the truck stays where it is after someone was hit', async ({ page }) => {
  const s = await open(page, 'truck-back');
  await at(s, '뒤로 가는 중');
  await go(s, '차에 치였거나 끼었어요');
  await sees(s, '119에 전화해요');
  await sees(s, '끼었는지 말해요. 차는 움직이라고 할 때만 움직여요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '손짓하는 분이 안 보이면 멈춰요');
  await go(s, '차에 치였거나 끼었어요', '숨을 안 쉬거나 모르겠어요');
  await sees(s, '가슴을 눌러요');
  await go(s, '다시 숨을 쉬어요');
  await none(s, '잘못 눌렀어요');
  await go(s, '구조대에 맡겼어요');
  await sees(s, '차를 그대로 둬요');
  await go(s, '움직여도 된대요. 처음부터');
  await sees(s, '차 뒤에 사람이 있나요?');
});

test('nobody rides on the back, also when seats are short', async ({ page }) => {
  const s = await open(page, 'step-ride');
  await sees(s, '차 뒤에 탄 분이 있나요?');
  await go(s, '그렇거나 모르겠어요');
  await sees(s, '차를 세우고 내리게 해요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '차 뒤에 탄 분이 있나요?');
  await go(s, '그렇거나 모르겠어요', '자리가 모자라요');
  await sees(s, '걷거나 다른 차를 기다려요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '차를 세우고 내리게 해요');
  await go(s, '자리가 모자라요', '이제 모두 자리가 있어요');
  await sees(s, '출발하기 전에 해요');
  await off(s, '출발할게요');
  await go(s, '잘못 봤어요');
  await sees(s, '차 뒤에 탄 분이 있나요?');
  await go(s, '아니에요');
  await tick(s, '모두 자리에 앉았어요', '안전띠를 맸어요', '문과 뒤를 닫았어요');
  await sees(s, '출발해도 돼요');
  await go(s, '출발할게요');
  await sees(s, '다 멈춘 다음에만 내려요');
  await go(s, '뒤에 매달린 분이 있어요');
  await sees(s, '차를 세우고 내리게 해요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '다 멈춘 다음에만 내려요');
  await go(s, '뒤에 매달린 분이 있어요', '모두 앞자리에 탈 수 있어요');
  await sees(s, '출발하기 전에 해요');
  await tick(s, '모두 자리에 앉았어요', '안전띠를 맸어요', '문과 뒤를 닫았어요');
  await go(s, '출발할게요', '다 왔어요');
  await sees(s, '브레이크를 채우고 내려요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '다 멈춘 다음에만 내려요');
  await go(s, '다 왔어요', '또 가기');
  await sees(s, '차 뒤에 탄 분이 있나요?');
});

test('someone who fell off the truck is a call', async ({ page }) => {
  const s = await open(page, 'step-ride');
  await at(s, '가는 중');
  await go(s, '차에서 떨어졌어요');
  await sees(s, '119에 전화해요');
  await sees(s, '차에서 떨어졌다고 말해요. 머리와 목을 움직이지 않아요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '다 멈춘 다음에만 내려요');
  await go(s, '차에서 떨어졌어요', '구조대에 맡겼어요');
  await sees(s, '지금은 차를 세워 둬요');
  await go(s, '알렸어요. 처음부터');
  await sees(s, '차 뒤에 탄 분이 있나요?');
});

test('what is stuck comes out only with the key out', async ({ page }) => {
  const s = await open(page, 'pack-pull');
  await sees(s, '누르기 전에 해요');
  await off(s, '누를게요');
  await tick(s, '멈춤 단추를 누르니 멈췄어요', '가스통, 배터리, 약품 통을 뺐어요', '늘어진 소매와 끈이 없어요', '입구 앞에 아무도 없어요');
  await sees(s, '눌러도 돼요');
  await go(s, '누를게요');
  await sees(s, '움직이는 동안 넣지 않아요');
  await go(s, '무엇이 걸렸어요');
  await sees(s, '끄고 열쇠를 빼요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '움직이는 동안 넣지 않아요');
  await go(s, '무엇이 걸렸어요', '열쇠를 뺐고 판이 멈췄어요');
  await sees(s, '긴 갈고리로 빼요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '끄고 열쇠를 빼요');
  await go(s, '열쇠를 뺐고 판이 멈췄어요', '뺐어요. 처음부터');
  await sees(s, '누르기 전에 해요');
  await off(s, '누를게요');
  await tick(s, '멈춤 단추를 누르니 멈췄어요', '가스통, 배터리, 약품 통을 뺐어요', '늘어진 소매와 끈이 없어요', '입구 앞에 아무도 없어요');
  await go(s, '누를게요', '판이 멈췄어요');
  await sees(s, '뒤를 닫고 출발해요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '움직이는 동안 넣지 않아요');
  await go(s, '판이 멈췄어요', '또 누르기');
  await sees(s, '누르기 전에 해요');
});

test('someone caught by the plate means the stop button and a call', async ({ page }) => {
  const s = await open(page, 'pack-pull');
  await at(s, '누르는 중');
  await go(s, '몸이 끼었어요');
  await sees(s, '멈춤 단추를 눌러요. 당기지 않아요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '움직이는 동안 넣지 않아요');
  await go(s, '몸이 끼었어요', '멈췄어요. 전화해요');
  await sees(s, '119에 전화해요');
  await sees(s, '기계에 끼었다고 말해요. 잡아당기지 않아요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '멈춤 단추를 눌러요. 당기지 않아요');
  await go(s, '멈췄어요. 전화해요', '구조대에 맡겼어요');
  await sees(s, '누르기 전에 해요');
  await go(s, '베였거나 맞았어요');
  await sees(s, '피 나는 데를 세게 눌러요');
  await go(s, '피가 멈췄어요');
  await sees(s, '오늘 병원에 가요');
  await go(s, '안 멈추거나 모르겠어요');
  await sees(s, '계속 누르고 높이 들어요. 무엇에 다쳤는지 말해요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '오늘 병원에 가요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '피 나는 데를 세게 눌러요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '누르기 전에 해요');
});

test('someone asleep in a bin is called out first', async ({ page }) => {
  const s = await open(page, 'bin-hook');
  await sees(s, '통 안에 사람이나 동물이 있나요?');
  await go(s, '그렇거나 모르겠어요');
  await sees(s, '두드리고 불러요. 올리지 않아요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '통 안에 사람이나 동물이 있나요?');
  await go(s, '그렇거나 모르겠어요', '대답이 없거나 다쳤어요');
  await sees(s, '119에 전화해요');
  await sees(s, '통이나 차 안에 사람이 있다고 말해요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '두드리고 불러요. 올리지 않아요');
  await go(s, '나왔어요. 다시 봐요');
  await sees(s, '통 안에 사람이나 동물이 있나요?');
  await go(s, '아니에요');
  await sees(s, '올리기 전에 해요');
  await off(s, '올릴게요');
  await tick(s, '통이 깨지거나 넘치지 않아요', '두 고리에 다 걸렸어요', '아래와 옆에 아무도 없어요');
  await sees(s, '올려도 돼요');
  await go(s, '올릴게요');
  await sees(s, '옆에서 봐요. 아래로 가지 않아요');
  await go(s, '통이 걸렸어요');
  await sees(s, '멈추고 아래로 가지 않아요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '옆에서 봐요. 아래로 가지 않아요');
  await go(s, '통이 걸렸어요', '내렸어요. 처음부터');
  await sees(s, '통 안에 사람이나 동물이 있나요?');
  await go(s, '아니에요');
  await tick(s, '통이 깨지거나 넘치지 않아요', '두 고리에 다 걸렸어요', '아래와 옆에 아무도 없어요');
  await go(s, '올릴게요', '통이 내려왔어요');
  await sees(s, '통을 제자리에 두고 바퀴를 채워요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '옆에서 봐요. 아래로 가지 않아요');
  await go(s, '통이 내려왔어요', '다음 통');
  await sees(s, '통 안에 사람이나 동물이 있나요?');
});

test('someone in the truck means the stop button and a call', async ({ page }) => {
  const s = await open(page, 'bin-hook');
  await at(s, '올리는 중');
  await go(s, '차 안에 사람이 있어요');
  await sees(s, '지금 멈춤 단추를 눌러요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '옆에서 봐요. 아래로 가지 않아요');
  await go(s, '차 안에 사람이 있어요', '멈췄어요. 전화해요');
  await sees(s, '119에 전화해요');
  await sees(s, '통이나 차 안에 사람이 있다고 말해요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '지금 멈춤 단추를 눌러요');
  await go(s, '멈췄어요. 전화해요', '구조대에 맡겼어요');
  await sees(s, '통 안에 사람이나 동물이 있나요?');
});

test('a load that smokes is left alone until the fire crew says where to tip', async ({ page }) => {
  const s = await open(page, 'load-fire');
  await sees(s, '짐에서 연기나 탄내가 나나요?');
  await go(s, '아니에요');
  await sees(s, '짐을 실은 채 밤을 넘기지 않아요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '짐에서 연기나 탄내가 나나요?');
  await go(s, '그렇거나 모르겠어요');
  await sees(s, '빈 데에 세우고 모두 멀리 가요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '짐에서 연기나 탄내가 나나요?');
  await go(s, '그렇거나 모르겠어요', '모두 멀리 왔어요');
  await sees(s, '모두 떨어져서 119에 전화해요');
  await sees(s, '무엇을 실었는지 말해요. 뒤를 열어 보지 않아요');
  await none(s, '소방대가 왔어요');
  await go(s, '전화했어요');
  await sees(s, '멀리서 소방대를 기다려요');
  await none(s, '전화했어요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '모두 떨어져서 119에 전화해요');
  await go(s, '전화했어요', '소방대가 왔어요');
  await sees(s, '소방대가 말한 곳에만 쏟아요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '멀리서 소방대를 기다려요');
  await go(s, '소방대가 왔어요', '소방대가 돌아가도 된대요');
  await sees(s, '아직 이 차를 몰지 않아요');
  await go(s, '다 봤어요. 처음부터');
  await sees(s, '짐에서 연기나 탄내가 나나요?');
});

test('a burn goes back to the fire, not to work', async ({ page }) => {
  const s = await open(page, 'load-fire');
  await at(s, '연기 없음');
  await go(s, '연기가 나요');
  await sees(s, '빈 데에 세우고 모두 멀리 가요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '짐을 실은 채 밤을 넘기지 않아요');
  await go(s, '연기가 나요', '데었거나 연기를 마셨어요');
  await sees(s, '119에 전화해요');
  await sees(s, '물로 식혀요. 연기를 마셨는지 말해요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '빈 데에 세우고 모두 멀리 가요');
  await go(s, '데었거나 연기를 마셨어요', '구조대에 맡겼어요');
  await sees(s, '빈 데에 세우고 모두 멀리 가요');
  await go(s, '모두 멀리 왔어요', '전화했어요', '데었거나 연기를 마셨어요', '구조대에 맡겼어요');
  await sees(s, '멀리서 소방대를 기다려요');
});

test('a bag that leaks is put down and reported', async ({ page }) => {
  const s = await open(page, 'bag-leak');
  await sees(s, '봉투가 새거나 매운 냄새가 나나요?');
  await go(s, '그렇거나 모르겠어요');
  await sees(s, '그대로 두고 물러나요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '봉투가 새거나 매운 냄새가 나나요?');
  await go(s, '그렇거나 모르겠어요', '모두 멀리 왔어요');
  await sees(s, '119에 물어봐요');
  await none(s, '와서 치운대요');
  await go(s, '전화했어요');
  await sees(s, '어떻게 할지 기다려요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '119에 물어봐요');
  await go(s, '전화했어요', '와서 치운대요');
  await sees(s, '치울 때까지 막아 둬요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '어떻게 할지 기다려요');
  await go(s, '와서 치운대요', '치웠어요. 처음부터');
  await sees(s, '봉투가 새거나 매운 냄새가 나나요?');
  await go(s, '아니에요');
  await sees(s, '들기 전에 해요');
  await off(s, '들게요');
  await go(s, '잘못 봤어요');
  await sees(s, '봉투가 새거나 매운 냄새가 나나요?');
  await go(s, '아니에요');
  await tick(s, '보안경, 장갑, 긴소매를 했어요', '뾰족한 것이 안 나와 있어요', '무거우면 둘이 들어요', '씻을 물이 어디 있는지 알아요');
  await sees(s, '들어도 돼요');
  await go(s, '들게요');
  await sees(s, '몸에서 떼고 들어요');
  await go(s, '새거나 매운 냄새가 나요');
  await sees(s, '그대로 두고 물러나요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '몸에서 떼고 들어요');
  await go(s, '다 넣었어요');
  await sees(s, '장갑을 벗고 손을 씻어요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '몸에서 떼고 들어요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '들어도 돼요');
});

test('what got on the skin is rinsed for the whole time', async ({ page }) => {
  const s = await open(page, 'bag-leak');
  await at(s, '넣는 중');
  await go(s, '몸이나 눈에 튀었어요');
  await sees(s, '젖은 옷을 벗고 물로 씻어요');
  await off(s, '씻었어요. 병원으로 가요');
  await more(s, '지난 분', 3);
  await sees(s, '시간이 됐어요. 이제 병원에 가요');
  await go(s, '씻었어요. 병원으로 가요');
  await sees(s, '안 아파도 병원에 가요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '시간이 됐어요. 이제 병원에 가요');
  await go(s, '눈에 들어갔거나 숨이 차요');
  await sees(s, '119에 전화해요');
  await sees(s, '기다리며 계속 씻어요. 통에 적힌 이름을 말해요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '시간이 됐어요. 이제 병원에 가요');
  await go(s, '씻었어요. 병원으로 가요', '병원이나 구급대에 맡겼어요');
  await sees(s, '그대로 두고 물러나요');
  await go(s, '몸이나 눈에 튀었어요');
  await sees(s, '젖은 옷을 벗고 물로 씻어요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '그대로 두고 물러나요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '봉투가 새거나 매운 냄새가 나나요?');
});

test('nobody steps into the lane before it is closed', async ({ page }) => {
  const s = await open(page, 'road-sweep');
  await sees(s, '시작하기 전에 해요');
  await off(s, '시작할게요');
  await tick(s, '빛나는 조끼를 여몄어요', '오는 차를 마주 보고 일해요', '피할 데를 봐 뒀어요', '멀리서도 내가 보여요');
  await sees(s, '시작해도 돼요');
  await go(s, '시작할게요');
  await sees(s, '찻길에서 1m 떨어져요');
  await go(s, '찻길에 치울 것이 있어요');
  await sees(s, '찻길을 막았나요?');
  await go(s, '잘못 눌렀어요');
  await sees(s, '찻길에서 1m 떨어져요');
  await go(s, '찻길에 치울 것이 있어요', '못 막거나 모르겠어요');
  await sees(s, '두고 알려요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '찻길을 막았나요?');
  await go(s, '못 막거나 모르겠어요', '알렸어요');
  await sees(s, '찻길에서 1m 떨어져요');
  await go(s, '찻길에 치울 것이 있어요', '막았고 보는 분도 있어요');
  await sees(s, '집고 바로 나와요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '찻길을 막았나요?');
  await go(s, '막았고 보는 분도 있어요', '인도로 나왔어요');
  await sees(s, '찻길에서 1m 떨어져요');
  await go(s, '비, 안개, 얼음으로 안 보여요');
  await sees(s, '멈추고 인도로 올라가요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '찻길에서 1m 떨어져요');
  await go(s, '비, 안개, 얼음으로 안 보여요', '다시 잘 보여요');
  await sees(s, '시작하기 전에 해요');
  await off(s, '시작할게요');
});

test('someone hit by a car is a call, and the work stops', async ({ page }) => {
  const s = await open(page, 'road-sweep');
  await at(s, '막고 줍는 중');
  await go(s, '차에 치였어요');
  await sees(s, '119에 전화해요');
  await sees(s, '길 이름과 방향을 말해요. 뒤에 오는 차부터 막아요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '집고 바로 나와요');
  await go(s, '차에 치였어요', '구조대에 맡겼어요');
  await sees(s, '지금은 이 길에서 일하지 않아요');
  await go(s, '베였거나 맞았어요', '안 멈추거나 모르겠어요');
  await sees(s, '계속 누르고 높이 들어요. 무엇에 다쳤는지 말해요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '피 나는 데를 세게 눌러요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '지금은 이 길에서 일하지 않아요');
  await go(s, '해도 된대요. 처음부터');
  await sees(s, '시작하기 전에 해요');
});

test('the body goes up only with nobody near, and is not shaken', async ({ page }) => {
  const s = await open(page, 'tip-floor');
  await sees(s, '차 둘레에 사람이 있나요?');
  await go(s, '그렇거나 모르겠어요');
  await sees(s, '올리지 말고 내보내요');
  await go(s, '잘못 봤어요');
  await sees(s, '차 둘레에 사람이 있나요?');
  await go(s, '그렇거나 모르겠어요', '비켰어요');
  await sees(s, '차 둘레에 사람이 있나요?');
  await go(s, '아니에요');
  await sees(s, '올리기 전에 해요');
  await off(s, '올릴게요');
  await go(s, '잘못 봤어요');
  await sees(s, '차 둘레에 사람이 있나요?');
  await go(s, '아니에요');
  await tick(s, '땅이 평평하고 단단해요', '위에 전깃줄과 지붕이 없어요', '뒷문을 열고 고리를 풀었어요', '브레이크를 채우고 문을 닫았어요');
  await sees(s, '올려도 돼요');
  await go(s, '올릴게요');
  await sees(s, '다 내려올 때까지 운전석에 있어요');
  await go(s, '사람이 가까이 왔어요');
  await sees(s, '그대로 멈춰요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '다 내려올 때까지 운전석에 있어요');
  await go(s, '사람이 가까이 왔어요', '나갔어요. 다시 해요');
  await sees(s, '다 내려올 때까지 운전석에 있어요');
  await go(s, '짐이 안 쏟아져요');
  await sees(s, '내려요. 흔들어 털지 않아요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '다 내려올 때까지 운전석에 있어요');
  await go(s, '짐이 안 쏟아져요', '내렸어요. 처음부터');
  await sees(s, '차 둘레에 사람이 있나요?');
  await go(s, '아니에요');
  await tick(s, '땅이 평평하고 단단해요', '위에 전깃줄과 지붕이 없어요', '뒷문을 열고 고리를 풀었어요', '브레이크를 채우고 문을 닫았어요');
  await go(s, '올릴게요', '다 쏟고 내려왔어요');
  await sees(s, '움직이기 전에 위를 봐요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '다 내려올 때까지 운전석에 있어요');
  await go(s, '다 쏟고 내려왔어요', '또 쏟기');
  await sees(s, '차 둘레에 사람이 있나요?');
});

test('a power line or a leaning truck keeps the driver in the cab', async ({ page }) => {
  const s = await open(page, 'tip-floor');
  await at(s, '올리는 중');
  await go(s, '차가 기울어요');
  await sees(s, '뛰어내리지 말고 운전대를 잡아요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '다 내려올 때까지 운전석에 있어요');
  await go(s, '전깃줄에 닿았어요');
  await sees(s, '내리지 않아요. 아무도 안 만져요');
  await sees(s, '둘레 분은 10m 넘게 떨어져 전력 회사와 소방서에 전화해요');
  await none(s, '전기를 끊었대요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '다 내려올 때까지 운전석에 있어요');
  await go(s, '전깃줄에 닿았어요', '전화했어요');
  await sees(s, '전기를 끊을 때까지 기다려요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '내리지 않아요. 아무도 안 만져요');
  await go(s, '전화했어요', '넘어갔거나 사람이 깔렸어요');
  await sees(s, '119에 전화해요');
  await sees(s, '차나 짐에 깔렸는지 말해요. 다른 분은 떨어지게 해요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '전기를 끊을 때까지 기다려요');
  await go(s, '전기를 끊었대요');
  await sees(s, '아직 이 차를 쓰지 않아요');
  await go(s, '다 봤어요. 처음부터');
  await sees(s, '차 둘레에 사람이 있나요?');
});

test('a jam is still there after the hospital', async ({ page }) => {
  const s = await open(page, 'pack-pull');
  await at(s, '걸림');
  await go(s, '베였거나 맞았어요', '피가 멈췄어요', '병원이나 구급대에 맡겼어요');
  await sees(s, '끄고 열쇠를 빼요');
});

test('a bin that hangs is still there after the hospital', async ({ page }) => {
  const s = await open(page, 'bin-hook');
  await at(s, '통이 걸림');
  await go(s, '베였거나 맞았어요', '피가 멈췄어요', '병원이나 구급대에 맡겼어요');
  await sees(s, '멈추고 아래로 가지 않아요');
});

test('what lies on the road is still there after the hospital', async ({ page }) => {
  const s = await open(page, 'road-sweep');
  await at(s, '그대로 둠');
  await go(s, '베였거나 맞았어요', '피가 멈췄어요', '병원이나 구급대에 맡겼어요');
  await sees(s, '두고 알려요');
});

test('a live line stays live after the call', async ({ page }) => {
  const s = await open(page, 'tip-floor');
  await at(s, '올리는 중');
  await go(s, '전깃줄에 닿았어요', '전화했어요', '넘어갔거나 사람이 깔렸어요', '구조대에 맡겼어요');
  await sees(s, '전기를 끊을 때까지 기다려요');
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
