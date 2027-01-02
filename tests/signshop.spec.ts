import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 간판 가게 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const IDS = 'sign-rule line-near sky-basket old-sign wall-bolt sign-light laser-watch glue-fume'.split(' ');
type Stage = ReturnType<Page['locator']>;
const button = (s: Stage, name: string) => s.getByRole('button', { name, exact: true });
const go = async (s: Stage, ...names: string[]) => { for (const name of names) await button(s, name).first().click(); };
const more = async (s: Stage, name: string, n: number) => { for (let i = 0; i < n; i++) await s.getByRole('button', { name: new RegExp(`^${name} (늘리기|더하기)|^${name}.*\\+`) }).click(); };
const at = (s: Stage, label: string) => s.getByLabel('상태', { exact: true }).selectOption({ label });
const tick = async (s: Stage, ...names: string[]) => { for (const name of names) await s.getByRole('checkbox', { name, exact: true }).check(); };
const sees = (s: Stage, text: string) => expect(s).toContainText(text);
const none = (s: Stage, name: string) => expect(button(s, name)).toHaveCount(0);
const off = (s: Stage, name: string) => expect(button(s, name)).toBeDisabled();

test('nothing is made before the office answered', async ({ page }) => {
  const s = await open(page, 'sign-rule');
  await sees(s, '묻기 전에 재요');
  await off(s, '다음: 구청에 묻기');
  await tick(s, '가로와 세로를 쟀어요', '달 높이를 쟀어요', '가게 앞 사진을 찍었어요');
  await sees(s, '구청에 전화해요');
  await go(s, '다음: 구청에 묻기');
  await sees(s, '구청에서 뭐라고 했나요?');
  await go(s, '아직 답이 없거나 모르겠어요');
  await sees(s, '아직 만들지 않아요');
  await go(s, '다시 묻기', '허가나 신고가 있어야 한대요');
  await sees(s, '서류를 내요');
  await go(s, '냈어요');
  await sees(s, '답을 기다려요');
  await go(s, '안 된다거나 고치래요');
  await sees(s, '크기나 자리를 고쳐요');
  await go(s, '고쳤어요. 다시 재기');
  await sees(s, '묻기 전에 재요');
  await off(s, '다음: 구청에 묻기');
});

test('the safety check is asked for after the sign went up, and a change starts over', async ({ page }) => {
  const s = await open(page, 'sign-rule');
  await at(s, '만드는 중');
  await go(s, '간판을 달았어요');
  await sees(s, '안전점검을 신청해요');
  await sees(s, '15일 안에 해요. 우리 간판도 받는지 물어봐요');
  await more(s, '단 뒤 지난 날', 15);
  await sees(s, '오늘 신청해요');
  await sees(s, '오늘이 마지막 날이에요');
  await more(s, '단 뒤 지난 날', 1);
  await sees(s, '오늘 바로 신청해요');
  await go(s, '신청했어요');
  await sees(s, '서류와 사진을 보관해요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '오늘 바로 신청해요');
  await go(s, '안 받아도 된대요', '다음 간판');
  await sees(s, '묻기 전에 재요');
});

test('a sign that changes is asked about again', async ({ page }) => {
  const s = await open(page, 'sign-rule');
  await at(s, '답 기다리기');
  await go(s, '크기나 자리가 바뀌었어요');
  await sees(s, '묻기 전에 재요');
  await off(s, '다음: 구청에 묻기');
});

test('too close or not sure is a call to the power company first', async ({ page }) => {
  const s = await open(page, 'line-near');
  await sees(s, '전깃줄까지 얼마나 되나요?');
  await sees(s, '안 잼');
  await off(s, '일 시작하기');
  await none(s, '한전에 전화하기');
  await go(s, '얼마나 되는지 모르겠어요');
  await sees(s, '줄을 덮거나 끊어 달라고 해요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '전깃줄까지 얼마나 되나요?');
  await more(s, '전깃줄까지', 1);
  await sees(s, '여기서 일해도 돼요');
  await go(s, '일 시작하기');
  await sees(s, '줄에서 떨어져 일해요');
  await go(s, '가까워졌거나 바람이 불어요');
  await sees(s, '전깃줄까지 얼마나 되나요?');
  await sees(s, '안 잼');
  await off(s, '일 시작하기');
});

test('who touched the line stays on the truck', async ({ page }) => {
  const s = await open(page, 'line-near');
  await at(s, '일하는 중');
  await go(s, '차나 간판이 줄에 닿았어요');
  await sees(s, '차에서 내리지 않아요');
  await sees(s, '다른 분은 10m 넘게 떨어져요. 한전과 119에 전화해요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '줄에서 떨어져 일해요');
  await go(s, '차나 간판이 줄에 닿았어요', '차에 불이 났어요');
  await sees(s, '두 발을 모아 뛰어내려요');
  await go(s, '모두 멀리 떨어졌어요');
  await sees(s, '감전된 분이 있나요?');
  await go(s, '그렇거나 모르겠어요');
  await sees(s, '119에 전화해요');
  await sees(s, '감전이라고 말해요. 나아 보여도 진료를 받아요');
  await tick(s, '119에 전화했어요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '감전된 분이 있나요?');
  await go(s, '아니에요');
  await sees(s, '한전이 볼 때까지 다가가지 않아요');
  await go(s, '둘 다 봤어요');
  await sees(s, '전깃줄까지 얼마나 되나요?');
});

test('a shock is a call even when they feel fine', async ({ page }) => {
  const s = await open(page, 'line-near');
  await at(s, '감전 묻기');
  await go(s, '그렇거나 모르겠어요', '숨을 안 쉬거나 모르겠어요');
  await sees(s, '가슴을 눌러요');
  await go(s, '다시 숨을 쉬어요');
  await none(s, '잘못 눌렀어요');
  await go(s, '구조대에 맡겼어요');
  await sees(s, '감전된 분이 있나요?');
  await go(s, '아니에요');
  await sees(s, '한전이 볼 때까지 다가가지 않아요');
});

test('the truck stands firm and the wind is measured before going up', async ({ page }) => {
  const s = await open(page, 'sky-basket');
  await sees(s, '올리기 전에 봐요');
  await off(s, '바람 재기');
  await tick(s, '평평하고 단단한 땅에 받침다리를 폈어요', '안전대를 바구니 고리에 걸었어요', '사람과 짐이 정한 무게 안이에요', '아래로 사람이 못 지나가게 막았어요');
  await sees(s, '차가 단단히 섰어요');
  await go(s, '바람 재기');
  await sees(s, '바람을 재요');
  await off(s, '올라가기');
  await none(s, '미루기');
  await more(s, '바람', 7);
  await sees(s, '10m/s 이상이에요. 올라가지 않아요');
  await none(s, '올라가기');
  await go(s, '미루기');
  await sees(s, '오늘은 올라가지 않아요');
  await go(s, '다시 보기');
  await sees(s, '올리기 전에 봐요');
  await off(s, '바람 재기');
});

test('who is stuck stays in the basket, and who hangs is a call', async ({ page }) => {
  const s = await open(page, 'sky-basket');
  await at(s, '바구니 위');
  await go(s, '차가 기울거나 바람이 세요');
  await sees(s, '지금 천천히 내려와요');
  await go(s, '바구니가 안 내려와요');
  await sees(s, '바구니에서 나오지 않아요');
  await go(s, '그래도 안 내려와요');
  await sees(s, '아래에서 119에 전화해요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '바구니에서 나오지 않아요');
  await go(s, '떨어졌거나 안전대에 매달렸어요');
  await sees(s, '지금 119에 전화해요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '바구니에서 나오지 않아요');
  await go(s, '떨어졌거나 안전대에 매달렸어요', '땅에 내려와 있어요');
  await sees(s, '119에 전화해요');
  await sees(s, '목과 허리를 움직이지 않게 해요. 혼자 두지 않아요');
  await tick(s, '한 분이 숨을 계속 보고 있어요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '지금 119에 전화해요');
  await go(s, '땅에 내려와 있어요', '숨을 안 쉬거나 모르겠어요', '다시 숨을 쉬어요');
  await none(s, '잘못 눌렀어요');
  await go(s, '구조대에 맡겼어요');
  await sees(s, '지금 천천히 내려와요');
  await go(s, '바구니가 땅에 내려왔어요');
  await sees(s, '차를 다시 본 다음에 써요');
  await go(s, '떨어졌거나 안전대에 매달렸어요', '땅에 내려와 있어요', '구조대에 맡겼어요');
  await sees(s, '차를 다시 본 다음에 써요');
  await go(s, '다시 봤어요');
  await sees(s, '올리기 전에 봐요');
  await go(s, '떨어졌거나 안전대에 매달렸어요');
  await sees(s, '지금 119에 전화해요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '올리기 전에 봐요');
});

test('the sign is held before a bolt is loosened', async ({ page }) => {
  const s = await open(page, 'old-sign');
  await sees(s, '볼트를 풀기 전에 해요');
  await off(s, '볼트 풀기');
  await tick(s, '아래 길을 막았어요', '간판 전기를 끄고 잠갔어요', '크레인이나 줄로 간판을 맸어요', '안전대를 단단한 데에 걸었어요');
  await sees(s, '간판을 붙들어 맸어요');
  await go(s, '볼트 풀기');
  await sees(s, '줄이 팽팽한지 보고 풀어요');
  await go(s, '줄이 느슨하거나 모르겠어요');
  await sees(s, '볼트를 풀기 전에 해요');
  await off(s, '볼트 풀기');
  await tick(s, '아래 길을 막았어요', '간판 전기를 끄고 잠갔어요', '크레인이나 줄로 간판을 맸어요', '안전대를 단단한 데에 걸었어요');
  await go(s, '볼트 풀기', '볼트를 다 풀었어요');
  await sees(s, '천천히 내려요');
  await go(s, '땅에 내려왔어요');
  await sees(s, '벽에 전선이나 볼트가 남았나요?');
  await go(s, '그렇거나 모르겠어요');
  await sees(s, '전선 끝을 막고 볼트를 빼요');
  await go(s, '벽을 다시 보기');
  await sees(s, '벽에 전선이나 볼트가 남았나요?');
  await go(s, '아니에요');
  await sees(s, '막은 길을 열어요');
});

test('nobody goes below a sign that may fall', async ({ page }) => {
  const s = await open(page, 'old-sign');
  await go(s, '곧 떨어질 것 같아요');
  await sees(s, '밑에서 모두 비켜요');
  await sees(s, '붙잡으러 가지 않아요. 길을 막고 119에 전화해요');
  await go(s, '맞았거나 떨어진 분이 있어요');
  await sees(s, '119에 전화해요. 위부터 봐요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '밑에서 모두 비켜요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '볼트를 풀기 전에 해요');
  await go(s, '맞았거나 떨어진 분이 있어요', '더 떨어질 것이 없어요');
  await sees(s, '119에 전화해요');
  await sees(s, '목과 허리를 움직이지 않게 해요. 혼자 두지 않아요');
  await go(s, '숨을 안 쉬거나 모르겠어요');
  await sees(s, '가슴을 눌러요');
  await go(s, '다시 숨을 쉬어요');
  await none(s, '잘못 눌렀어요');
  await go(s, '구조대에 맡겼어요');
  await sees(s, '오늘은 일을 멈춰요');
  await go(s, '처음부터 다시 보기');
  await sees(s, '볼트를 풀기 전에 해요');
});

test('every bolt is pulled, and a hole that let go is left', async ({ page }) => {
  const s = await open(page, 'wall-bolt');
  await sees(s, '벽이 무엇인가요?');
  await go(s, '벽돌이나 속이 빈 블록');
  await sees(s, '그 벽에 맞는 볼트를 골라요');
  await go(s, '맞는 볼트가 있어요');
  await sees(s, '전선부터 찾고 뚫어요');
  await off(s, '볼트 당겨 보기');
  await tick(s, '탐지기로 전선과 철근을 찾았어요', '보안경과 방진 마스크를 썼어요', '뚫고 나서 먼지를 털어 냈어요');
  await sees(s, '구멍이 다 됐어요');
  await go(s, '볼트 당겨 보기');
  await sees(s, '달기 전에 볼트를 모두 당겨 봐요');
  await off(s, '간판 달기');
  await more(s, '버틴 볼트', 3);
  await off(s, '간판 달기');
  await go(s, '볼트가 헛돌거나 빠져요');
  await sees(s, '그 구멍은 쓰지 않아요');
  await go(s, '다른 자리에 뚫기');
  await sees(s, '전선부터 찾고 뚫어요');
  await off(s, '볼트 당겨 보기');
  await tick(s, '탐지기로 전선과 철근을 찾았어요', '보안경과 방진 마스크를 썼어요', '뚫고 나서 먼지를 털어 냈어요');
  await go(s, '볼트 당겨 보기');
  await more(s, '버틴 볼트', 4);
  await sees(s, '볼트가 모두 버텼어요');
  await go(s, '간판 달기');
  await sees(s, '정한 볼트를 모두 채워요');
  await go(s, '다 채웠어요');
  await sees(s, '큰 바람이 지나면 다시 봐요');
});

test('a wall nobody knows is not drilled, and a wire means the breaker first', async ({ page }) => {
  const s = await open(page, 'wall-bolt');
  await go(s, '마감 판이거나 모르겠어요');
  await sees(s, '뚫지 않아요. 구조를 아는 분에게 물어요');
  await go(s, '알려 줬어요', '속이 찬 콘크리트');
  await sees(s, '전선부터 찾고 뚫어요');
  await tick(s, '탐지기로 전선과 철근을 찾았어요');
  await go(s, '전선을 뚫었어요');
  await sees(s, '드릴을 놓고 차단기부터 내려요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '2가지 남았어요');
  await go(s, '전선을 뚫었어요', '못 찾거나 못 내려요');
  await sees(s, '떨어져서 119에 전화해요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '드릴을 놓고 차단기부터 내려요');
  await go(s, '차단기를 내렸어요');
  await sees(s, '감전된 분이 있나요?');
  await go(s, '그렇거나 모르겠어요');
  await sees(s, '감전이라고 말해요. 나아 보여도 진료를 받아요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '감전된 분이 있나요?');
  await go(s, '아니에요');
  await sees(s, '끈 채로 두고 전기 기사를 불러요');
  await go(s, '전선을 고쳤어요');
  await sees(s, '벽이 무엇인가요?');
});

test('a wet sign stays shut, and the breaker is tried before the light', async ({ page }) => {
  const s = await open(page, 'sign-light');
  await sees(s, '비가 오거나 젖은 데가 있나요?');
  await go(s, '그렇거나 모르겠어요');
  await sees(s, '지금은 간판을 열지 않아요');
  await go(s, '다시 보기', '아니에요');
  await sees(s, '전기부터 꺼요');
  await off(s, '간판 열기');
  await tick(s, '차단기를 내렸어요', '자물쇠를 채우고 표를 걸었어요', '검전기에 전기가 안 잡혀요', '부품에 안전 인증 표시가 있어요');
  await sees(s, '전기가 꺼졌어요');
  await go(s, '간판 열기');
  await sees(s, '이은 곳을 덮고 접지선을 이어요');
  await go(s, '닫고 자물쇠를 풀었어요');
  await sees(s, '누전 차단기를 누르니 떨어지나요?');
  await go(s, '네. 다시 올렸어요');
  await sees(s, '불을 켜고 지켜봐요');
  await go(s, '타는 냄새나 연기가 나요');
  await sees(s, '지금 차단기를 내려요');
  await go(s, '연기나 불이 계속 나요');
  await sees(s, '모두 나와 119에 전화해요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '지금 차단기를 내려요');
  await go(s, '껐고 연기가 없어졌어요');
  await sees(s, '끈 채로 두고 전기 기사를 불러요');
  await go(s, '전기 기사가 고쳤어요');
  await sees(s, '비가 오거나 젖은 데가 있나요?');
});

test('a burning sign is not forgotten after someone is handed over', async ({ page }) => {
  const s = await open(page, 'sign-light');
  await at(s, '연기가 남');
  await go(s, '연기나 불이 계속 나요', '다친 분이 있거나 모르겠어요');
  await sees(s, '119에 전화해요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '모두 나와 119에 전화해요');
  await go(s, '다친 분이 있거나 모르겠어요', '구조대에 맡겼어요');
  await sees(s, '모두 나와 119에 전화해요');
  await none(s, '소방대가 불을 껐어요');
  await go(s, '전화했어요');
  await sees(s, '멀리서 소방대를 기다려요');
  await go(s, '소방대가 불을 껐어요');
  await sees(s, '끈 채로 두고 전기 기사를 불러요');
});

test('a shock at the sign: the power first, and then the hospital even so', async ({ page }) => {
  const s = await open(page, 'sign-light');
  await at(s, '잇는 중');
  await go(s, '감전됐어요');
  await sees(s, '만지지 않아요. 전기부터 꺼요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '이은 곳을 덮고 접지선을 이어요');
  await go(s, '감전됐어요', '못 끄거나 차단기를 못 찾아요');
  await sees(s, '떨어져서 119에 전화해요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '만지지 않아요. 전기부터 꺼요');
  await go(s, '껐고 간판에서 떨어졌어요');
  await sees(s, '깨어서 숨을 잘 쉬나요?');
  await go(s, '네, 둘 다 그래요');
  await sees(s, '그래도 오늘 병원에 가요');
  await go(s, '더 아프거나 모르겠어요');
  await sees(s, '119에 전화해요');
  await sees(s, '무슨 일이 있었는지 말해요. 혼자 두지 않아요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '깨어서 숨을 잘 쉬나요?');
  await go(s, '아니거나 모르겠어요', '숨을 안 쉬거나 모르겠어요', '다시 숨을 쉬어요');
  await none(s, '잘못 눌렀어요');
  await go(s, '구조대에 맡겼어요');
  await sees(s, '끈 채로 두고 전기 기사를 불러요');
});

test('a sheet nobody can name is not cut, and the lid stays closed', async ({ page }) => {
  const s = await open(page, 'laser-watch');
  await sees(s, '무슨 판인지 아나요?');
  await go(s, 'PVC·시트지이거나 모르겠어요');
  await sees(s, '이것은 레이저로 자르지 않아요');
  await go(s, '다른 판이 있어요', '아크릴·나무·종이가 분명해요');
  await sees(s, '시작을 누르기 전에 봐요');
  await off(s, '시작하기');
  await tick(s, '환풍기가 밖으로 바람을 내보내요', '기계 안 찌꺼기를 치웠어요', '소화기가 손 닿는 곳에 있어요', '자르는 데로 바람이 나와요');
  await sees(s, '시작해도 돼요');
  await go(s, '시작하기');
  await sees(s, '끝날 때까지 곁에 있어요');
  await go(s, '자리를 비워야 해요');
  await sees(s, '멈춘 다음에 가요');
  await go(s, '돌아왔어요. 이어서 하기', '다 잘랐어요');
  await sees(s, '뚜껑을 조금 더 닫아 둬요');
  await off(s, '꺼냈어요');
  await more(s, '지난 시간', 5);
  await sees(s, '뚜껑을 열어도 돼요');
  await go(s, '꺼냈어요');
  await sees(s, '찌꺼기를 치워요');
});

test('fire that grows means everyone out, and smoke means fresh air', async ({ page }) => {
  const s = await open(page, 'laser-watch');
  await at(s, '자르는 중');
  await go(s, '불이 붙었어요');
  await sees(s, '정지 단추를 누르고 전기를 꺼요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '끝날 때까지 곁에 있어요');
  await go(s, '불이 붙었어요', '커지거나 연기가 차요');
  await sees(s, '모두 나가요. 119에 전화해요');
  await go(s, '연기를 마셨어요');
  await sees(s, '밖으로 나가 맑은 공기를 마셔요');
  await go(s, '이제 아픈 데가 없어요');
  await sees(s, '모두 나가요. 119에 전화해요');
  await go(s, '연기를 마셨어요', '숨이 답답하거나 아프거나 모르겠어요');
  await sees(s, '119에 전화해요');
  await sees(s, '무슨 판이 탔는지 말해요. 밖에 있게 해요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '밖으로 나가 맑은 공기를 마셔요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '모두 나가요. 119에 전화해요');
  await none(s, '소방대가 불을 껐어요');
  await go(s, '전화했어요');
  await sees(s, '멀리서 소방대를 기다려요');
  await go(s, '소방대가 불을 껐어요');
  await sees(s, '기계를 아직 쓰지 않아요');
  await go(s, '연기를 마셨어요', '이제 아픈 데가 없어요');
  await sees(s, '기계를 아직 쓰지 않아요');
  await go(s, '기사가 봤어요');
  await sees(s, '무슨 판인지 아나요?');
});

test('a fire that still burns is not forgotten after someone is handed over', async ({ page }) => {
  const s = await open(page, 'laser-watch');
  await at(s, '자르는 중');
  await go(s, '불이 붙었어요', '연기를 마셨어요', '숨이 답답하거나 아프거나 모르겠어요');
  await sees(s, '119에 전화해요');
  await go(s, '구조대에 맡겼어요');
  await sees(s, '모두 나가요. 119에 전화해요');
  await none(s, '소방대가 불을 껐어요');
  await go(s, '전화했어요');
  await sees(s, '멀리서 소방대를 기다려요');
  await go(s, '소방대가 불을 껐어요');
  await sees(s, '기계를 아직 쓰지 않아요');
});

test('the can stays shut in a closed room, and the time is counted', async ({ page }) => {
  const s = await open(page, 'glue-fume');
  await sees(s, '바깥바람이 잘 드는 방인가요?');
  await go(s, '아니거나 모르겠어요');
  await sees(s, '여기서는 통을 열지 않아요');
  await go(s, '옮겼어요. 다시 보기', '네, 들어오고 나가요');
  await sees(s, '통을 열기 전에 해요');
  await off(s, '붙이기 시작하기');
  await tick(s, '통에 적힌 위험 표시를 읽었어요', '환풍기를 켜고 창을 열었어요', '적힌 장갑·보안경·마스크를 썼어요', '가까이에 불이나 뜨거운 것이 없어요');
  await sees(s, '통을 열어도 돼요');
  await go(s, '붙이기 시작하기');
  await sees(s, '환풍기를 켠 채 붙여요');
  await more(s, '지난 시간', 4);
  await sees(s, '밖에 나가 쉬어요');
  await go(s, '머리가 아프거나 어지럽거나 졸려요');
  await sees(s, '지금 밖으로 나가요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '밖에 나가 쉬어요');
  await go(s, '나가서 쉬기');
  await sees(s, '맑은 공기에서 쉬어요');
  await off(s, '다시 일하기');
  await more(s, '지난 시간', 2);
  await go(s, '다시 일하기');
  await sees(s, '환풍기를 켠 채 붙여요');
});

test('nobody goes in after someone, and a splash keeps the time', async ({ page }) => {
  const s = await open(page, 'glue-fume');
  await at(s, '붙이는 중');
  await go(s, '눈이나 살에 튀었어요');
  await sees(s, '흐르는 물에 15분 씻어요');
  await off(s, '다음: 병원');
  await more(s, '지난 시간', 3);
  await sees(s, '이제 병원에 가요');
  await go(s, '다음: 병원');
  await sees(s, '통의 이름을 적어 병원에 가요');
  await go(s, '병원이나 구급대에 맡겼어요');
  await sees(s, '환풍기를 켠 채 붙여요');
  await go(s, '방 안에 쓰러진 분이 있어요');
  await sees(s, '들어가지 않아요. 119에 전화해요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '환풍기를 켠 채 붙여요');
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
  await sees(s, '바깥바람이 잘 드는 방인가요?');
});

test('a headache ends the glue for today', async ({ page }) => {
  const s = await open(page, 'glue-fume');
  await at(s, '쉬는 중');
  await go(s, '머리가 아프거나 어지럽거나 졸려요', '나오니 나아졌어요');
  await sees(s, '오늘은 접착제를 더 쓰지 않아요');
  await go(s, '더 아프거나 그대로거나 모르겠어요');
  await sees(s, '119에 전화해요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '오늘은 접착제를 더 쓰지 않아요');
  await go(s, '방 안에 쓰러진 분이 있어요', '잘못 눌렀어요');
  await sees(s, '오늘은 접착제를 더 쓰지 않아요');
  await go(s, '저녁에도 아픈 데가 없어요');
  await sees(s, '통을 닫고 환풍기는 켜 둬요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '오늘은 접착제를 더 쓰지 않아요');
});

test('a fire that burns is not forgotten when the crew takes someone under power', async ({ page }) => {
  const s = await open(page, 'sign-light');
  await at(s, '연기가 남');
  await go(s, '연기나 불이 계속 나요', '감전됐어요');
  await sees(s, '만지지 않아요. 전기부터 꺼요');
  await go(s, '못 끄거나 차단기를 못 찾아요');
  await sees(s, '떨어져서 119에 전화해요');
  await go(s, '구조대에 맡겼어요');
  await sees(s, '모두 나와 119에 전화해요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '지금 차단기를 내려요');
  await go(s, '감전됐어요', '못 끄거나 차단기를 못 찾아요', '구조대에 맡겼어요');
  await sees(s, '끈 채로 두고 전기 기사를 불러요');
});

test('feeling dizzy in a room nobody aired does not lose the way back', async ({ page }) => {
  const s = await open(page, 'glue-fume');
  await at(s, '붙이는 중');
  await go(s, '눈이나 살에 튀었어요');
  await sees(s, '흐르는 물에 15분 씻어요');
  await more(s, '지난 시간', 3);
  await go(s, '다음: 병원');
  await sees(s, '통의 이름을 적어 병원에 가요');
  await go(s, '더 아프거나 그대로거나 모르겠어요', '구조대에 맡겼어요');
  await sees(s, '아직 아무도 들어가지 않아요');
  await go(s, '머리가 아프거나 어지럽거나 졸려요');
  await sees(s, '지금 밖으로 나가요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '아직 아무도 들어가지 않아요');
  await go(s, '머리가 아프거나 어지럽거나 졸려요', '나오니 나아졌어요');
  await sees(s, '아직 아무도 들어가지 않아요');
  await go(s, '들어가도 된대요');
  await sees(s, '통의 이름을 적어 병원에 가요');
  await go(s, '병원이나 구급대에 맡겼어요');
  await sees(s, '환풍기를 켠 채 붙여요');
});

test('no permit needed is not called a permit', async ({ page }) => {
  const s = await open(page, 'sign-rule');
  await at(s, '구청에 물음');
  await go(s, '둘 다 없어도 된대요');
  await sees(s, '말한 크기대로 만들어요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '구청에서 뭐라고 했나요?');
  await go(s, '허가나 신고가 있어야 한대요', '잘못 눌렀어요');
  await sees(s, '구청에서 뭐라고 했나요?');
  await go(s, '허가나 신고가 있어야 한대요', '냈어요', '잘못 눌렀어요');
  await sees(s, '서류를 내요');
  await go(s, '냈어요', '안 된다거나 고치래요', '잘못 눌렀어요');
  await sees(s, '답을 기다려요');
  await go(s, '허가가 나왔어요');
  await sees(s, '허가받은 대로 만들어요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '답을 기다려요');
});

test('a fire pressed by mistake goes back to the truck, and who aches later can say so', async ({ page }) => {
  const s = await open(page, 'line-near');
  await at(s, '줄에 닿음');
  await go(s, '차에 불이 났어요');
  await sees(s, '두 발을 모아 뛰어내려요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '차에서 내리지 않아요');
  await go(s, '한전이 전기를 끊었대요', '아니에요');
  await sees(s, '한전이 볼 때까지 다가가지 않아요');
  await go(s, '이제 아프거나 모르겠어요');
  await sees(s, '119에 전화해요');
  await go(s, '구조대에 맡겼어요');
  await sees(s, '감전된 분이 있나요?');
});

test('someone hit while the sign may fall: a wrong tap keeps the step before', async ({ page }) => {
  const s = await open(page, 'old-sign');
  await at(s, '내리는 중');
  await go(s, '곧 떨어질 것 같아요', '맞았거나 떨어진 분이 있어요', '잘못 눌렀어요');
  await sees(s, '밑에서 모두 비켜요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '천천히 내려요');
  await go(s, '땅에 내려왔어요', '아니에요');
  await sees(s, '막은 길을 열어요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '벽에 전선이나 볼트가 남았나요?');
});

test('a wall named by mistake is asked again, and a shock can show later', async ({ page }) => {
  const s = await open(page, 'wall-bolt');
  await go(s, '속이 찬 콘크리트', '잘못 봤어요');
  await sees(s, '벽이 무엇인가요?');
  await go(s, '속이 찬 콘크리트', '전선을 뚫었어요', '차단기를 내렸어요', '아니에요');
  await sees(s, '끈 채로 두고 전기 기사를 불러요');
  await go(s, '이제 아프거나 모르겠어요');
  await sees(s, '119에 전화해요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '감전된 분이 있나요?');
});

test('a shock in the rain, and one that shows later', async ({ page }) => {
  const s = await open(page, 'sign-light');
  await at(s, '비가 옴');
  await go(s, '감전됐어요');
  await sees(s, '만지지 않아요. 전기부터 꺼요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '지금은 간판을 열지 않아요');
  await go(s, '감전됐어요', '껐고 간판에서 떨어졌어요', '네, 둘 다 그래요', '병원이나 구급대에 맡겼어요');
  await sees(s, '끈 채로 두고 전기 기사를 불러요');
  await go(s, '이제 아프거나 모르겠어요');
  await sees(s, '깨어서 숨을 잘 쉬나요?');
  await go(s, '잘못 눌렀어요');
  await sees(s, '끈 채로 두고 전기 기사를 불러요');
  await go(s, '이제 아프거나 모르겠어요', '아니거나 모르겠어요', '구조대에 맡겼어요');
  await sees(s, '끈 채로 두고 전기 기사를 불러요');
});

test('smoke at the fire goes back to the fire with its step kept', async ({ page }) => {
  const s = await open(page, 'laser-watch');
  await go(s, '아크릴·나무·종이가 분명해요', '잘못 봤어요');
  await sees(s, '무슨 판인지 아나요?');
  await go(s, '아크릴·나무·종이가 분명해요');
  await tick(s, '환풍기가 밖으로 바람을 내보내요', '기계 안 찌꺼기를 치웠어요', '소화기가 손 닿는 곳에 있어요', '자르는 데로 바람이 나와요');
  await go(s, '시작하기', '자리를 비워야 해요', '불이 붙었어요', '연기를 마셨어요', '잘못 눌렀어요');
  await sees(s, '정지 단추를 누르고 전기를 꺼요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '멈춘 다음에 가요');
});

test('the rest is over, and someone lies inside while a splash is rinsed', async ({ page }) => {
  const s = await open(page, 'glue-fume');
  await at(s, '쉬는 중');
  await sees(s, '맑은 공기에서 쉬어요');
  await more(s, '지난 시간', 1);
  await sees(s, '다시 일해도 돼요');
  await go(s, '다시 일하기', '눈이나 살에 튀었어요');
  await more(s, '지난 시간', 2);
  await go(s, '방 안에 쓰러진 분이 있어요', '잘못 눌렀어요', '방 안에 쓰러진 분이 있어요', '구조대에 맡겼어요');
  await sees(s, '아직 아무도 들어가지 않아요');
  await go(s, '들어가도 된대요');
  await sees(s, '흐르는 물에 15분 씻어요');
  await more(s, '지난 시간', 1);
  await go(s, '다음: 병원', '더 아프거나 그대로거나 모르겠어요', '잘못 눌렀어요');
  await sees(s, '통의 이름을 적어 병원에 가요');
  await go(s, '병원이나 구급대에 맡겼어요');
  await sees(s, '환풍기를 켠 채 붙여요');
});

test('a day that ended after a headache leads back to the headache', async ({ page }) => {
  const s = await open(page, 'glue-fume');
  await at(s, '붙이는 중');
  await go(s, '머리가 아프거나 어지럽거나 졸려요', '나오니 나아졌어요');
  await sees(s, '오늘은 접착제를 더 쓰지 않아요');
  await go(s, '저녁에도 아픈 데가 없어요');
  await sees(s, '통을 닫고 환풍기는 켜 둬요');
  await go(s, '머리가 아프거나 어지럽거나 졸려요');
  await sees(s, '지금 밖으로 나가요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '통을 닫고 환풍기는 켜 둬요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '오늘은 접착제를 더 쓰지 않아요');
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
