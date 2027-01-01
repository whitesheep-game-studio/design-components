import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';

/** 승마장 8종의 핵심 동작. */
const open = async (page: Page, id: string, platform = 'web') => {
  await page.goto(`./#/${platform}/${id}`);
  const stage = page.locator('.stage .kit-view');
  await expect(stage).toBeVisible();
  return stage;
};
const IDS = 'helmet-fit horse-mood girth-check mount-block hoof-pick colic-watch loose-horse rider-down'.split(' ');
type Stage = ReturnType<Page['locator']>;
const button = (s: Stage, name: string) => s.getByRole('button', { name, exact: true });
const go = async (s: Stage, ...names: string[]) => { for (const name of names) await button(s, name).first().click(); };
const more = async (s: Stage, name: string, n: number) => { for (let i = 0; i < n; i++) await s.getByRole('button', { name: new RegExp(`^${name} (늘리기|더하기)|^${name}.*\\+`) }).click(); };
const at = (s: Stage, label: string) => s.getByLabel('상태', { exact: true }).selectOption({ label });
const tick = async (s: Stage, ...names: string[]) => { for (const name of names) await s.getByRole('checkbox', { name, exact: true }).check(); };
const sees = (s: Stage, text: string) => expect(s).toContainText(text);
const none = (s: Stage, name: string) => expect(button(s, name)).toHaveCount(0);
const off = (s: Stage, name: string) => expect(button(s, name)).toBeDisabled();

test('a helmet that may have been hit is never put on', async ({ page }) => {
  const s = await open(page, 'helmet-fit');
  await sees(s, '이 안전모가 세게 부딪힌 적이 있나요?');
  await go(s, '그렇거나 모르겠어요');
  await sees(s, '이 안전모는 쓰지 않아요');
  await none(s, '다 맞아요');
  await go(s, '다른 안전모 보기');
  await sees(s, '이 안전모가 세게 부딪힌 적이 있나요?');
  await go(s, '아니에요');
  await sees(s, '턱끈을 채우고 하나씩 봐요');
  await off(s, '다 맞아요');
  await tick(s, '앞이 눈썹 위 2~3cm까지 내려와요', '옆 끈이 귀 아래에서 만나요', '턱끈에 손가락이 한두 개만 들어가요', '흔들어도 돌아가지 않아요');
  await off(s, '다 맞아요');
  await tick(s, '굽이 있는 신을 신었어요');
  await sees(s, '모두 봤어요');
  await go(s, '헐겁거나 꽉 끼어요');
  await sees(s, '크기가 다른 안전모로 바꿔요');
  await go(s, '다른 안전모 보기');
  await sees(s, '이 안전모가 세게 부딪힌 적이 있나요?');
  await go(s, '아니에요');
  await sees(s, '턱끈을 채우고 하나씩 봐요');
  await off(s, '다 맞아요');
  await tick(s, '앞이 눈썹 위 2~3cm까지 내려와요', '옆 끈이 귀 아래에서 만나요', '턱끈에 손가락이 한두 개만 들어가요', '흔들어도 돌아가지 않아요', '굽이 있는 신을 신었어요');
  await go(s, '다 맞아요');
  await sees(s, '이제 말에게 가요');
  await go(s, '벗었다가 다시 썼어요');
  await sees(s, '턱끈을 채우고 하나씩 봐요');
  await off(s, '다 맞아요');
  await go(s, '잘못 봤어요');
  await sees(s, '이 안전모가 세게 부딪힌 적이 있나요?');
});

test('flat ears twice give the horse the day off', async ({ page }) => {
  const s = await open(page, 'horse-mood');
  await sees(s, '귀가 어디로 향했나요?');
  await go(s, '뒤로 눕혔거나 엉덩이를 돌려요');
  await sees(s, '물러나서 혼자 둬요');
  await go(s, '잘못 봤어요');
  await sees(s, '귀가 어디로 향했나요?');
  await go(s, '뒤로 눕혔거나 엉덩이를 돌려요', '다시 볼게요', '앞이나 옆이에요');
  await sees(s, '말을 걸며 어깨 쪽으로 가요');
  await go(s, '놀라거나 물러나요');
  await sees(s, '이 말은 오늘 수업을 쉬어요');
  await go(s, '잘못 봤어요', '앞이나 옆이에요', '가만히 있어요');
  await sees(s, '줄을 접어서 잡아요');
  await go(s, '잡았어요');
  await sees(s, '수업에 데려가요');
  await go(s, '말의 기분이 바뀌었어요');
  await sees(s, '이 말은 오늘 수업을 쉬어요');
  await go(s, '다음 말 보기');
  await sees(s, '귀가 어디로 향했나요?');
  await go(s, '땀을 흘리거나 자꾸 배를 돌아봐요');
  await sees(s, '수업에서 빼고 수의사에게 전화해요');
  await go(s, '잘못 봤어요');
  await sees(s, '귀가 어디로 향했나요?');
});

test('a horse that hurt someone rests, and a wrong tap goes back', async ({ page }) => {
  const s = await open(page, 'horse-mood');
  await at(s, '줄 잡기');
  await go(s, '누가 다쳤어요');
  await sees(s, '말을 떼어 놓고 다친 분을 봐요');
  await none(s, '누가 다쳤어요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '줄을 접어서 잡아요');
  await go(s, '누가 다쳤어요', '병원이나 구급대에 맡겼어요');
  await sees(s, '이 말은 오늘 수업을 쉬어요');
  await none(s, '잘못 봤어요');
  await go(s, '다음 말 보기');
  await sees(s, '귀가 어디로 향했나요?');
});

test('a hurt person does not end the call to the horse vet', async ({ page }) => {
  const s = await open(page, 'horse-mood');
  await at(s, '귀를 눕힘');
  await go(s, '다시 볼게요', '뒤로 눕혔거나 엉덩이를 돌려요');
  await sees(s, '이 말은 오늘 수업을 쉬어요');
  await go(s, '잘못 봤어요', '땀을 흘리거나 자꾸 배를 돌아봐요');
  await sees(s, '수업에서 빼고 수의사에게 전화해요');
  await go(s, '누가 다쳤어요', '병원이나 구급대에 맡겼어요');
  await sees(s, '수업에서 빼고 수의사에게 전화해요');
  await none(s, '잘못 봤어요');
  await go(s, '다음 말 보기');
  await sees(s, '귀가 어디로 향했나요?');
});

test('the girth is looked at three times, and a tightened one is felt again', async ({ page }) => {
  const s = await open(page, 'girth-check');
  await sees(s, '뱃대끈 아래에 손가락을 넣어 봐요');
  await none(s, '안장이 옆으로 돌아갔어요');
  await go(s, '더 들어가거나 밀려요');
  await sees(s, '한 칸만 조여요');
  await go(s, '한 칸 조였어요');
  await sees(s, '뱃대끈 아래에 손가락을 넣어 봐요');
  await go(s, '두 개만 들어가요');
  await sees(s, '몇 걸음 끌고 걸어요');
  await go(s, '잘못 봤어요');
  await sees(s, '뱃대끈 아래에 손가락을 넣어 봐요');
  await go(s, '두 개만 들어가요', '걸었어요');
  await sees(s, '손가락을 다시 넣어 봐요');
  await go(s, '두 개만 들어가요');
  await sees(s, '태우고 천천히 걸어요');
  await off(s, '멈추고 보기');
  await more(s, '지난 시간', 5);
  await sees(s, '이제 세 번째로 볼 차례예요');
  await go(s, '멈추고 보기');
  await sees(s, '멈추고 한 번 더 넣어 봐요');
  await go(s, '더 들어가거나 밀려요', '한 칸 조였어요');
  await sees(s, '멈추고 한 번 더 넣어 봐요');
  await go(s, '두 개만 들어가요');
  await sees(s, '세 번 다 봤어요');
  await go(s, '잘못 봤어요');
  await sees(s, '멈추고 한 번 더 넣어 봐요');
  await go(s, '두 개만 들어가요', '다음 말 보기');
  await sees(s, '뱃대끈 아래에 손가락을 넣어 봐요');
});

test('a worn strap starts over, and a saddle that turned stops the horse', async ({ page }) => {
  const s = await open(page, 'girth-check');
  await at(s, '세 번째 보기');
  await go(s, '끈이 해졌거나 쇠가 휘었어요');
  await sees(s, '이 끈은 쓰지 않아요');
  await go(s, '잘못 봤어요');
  await sees(s, '멈추고 한 번 더 넣어 봐요');
  await go(s, '끈이 해졌거나 쇠가 휘었어요', '다른 끈으로 바꿨어요');
  await sees(s, '뱃대끈 아래에 손가락을 넣어 봐요');
  await go(s, '두 개만 들어가요', '걸었어요', '두 개만 들어가요', '안장이 옆으로 돌아갔어요');
  await sees(s, '말을 세우고 탄 분을 내려요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '태우고 천천히 걸어요');
  await go(s, '안장이 옆으로 돌아갔어요', '누가 다쳤어요', '병원이나 구급대에 맡겼어요');
  await sees(s, '말을 세우고 탄 분을 내려요');
  await go(s, '내리고 안장도 벗겼어요');
  await sees(s, '뱃대끈 아래에 손가락을 넣어 봐요');
  await go(s, '끈이 해졌거나 쇠가 휘었어요', '누가 다쳤어요', '병원이나 구급대에 맡겼어요');
  await sees(s, '이 끈은 쓰지 않아요');
  await go(s, '다른 끈으로 바꿨어요');
  await sees(s, '뱃대끈 아래에 손가락을 넣어 봐요');
});

test('nobody gets on a horse that moves', async ({ page }) => {
  const s = await open(page, 'mount-block');
  await sees(s, '태우기 전에 둘레를 봐요');
  await off(s, '타기');
  await none(s, '발이 낀 채 말이 움직여요');
  await tick(s, '뱃대끈을 다시 봤어요', '한 분이 말 머리를 잡았어요', '발판이 흔들리지 않아요', '위와 옆에 걸릴 것이 없어요');
  await sees(s, '이제 태울 수 있어요');
  await go(s, '타기');
  await sees(s, '천천히 내려앉아요');
  await go(s, '말이 움직여요');
  await sees(s, '발을 빼고 발판으로 돌아와요');
  await go(s, '다시 가만히 섰어요');
  await sees(s, '태우기 전에 둘레를 봐요');
  await off(s, '타기');
  await tick(s, '뱃대끈을 다시 봤어요', '한 분이 말 머리를 잡았어요', '발판이 흔들리지 않아요', '위와 옆에 걸릴 것이 없어요');
  await go(s, '타기', '앉았어요');
  await sees(s, '발이 얼마나 들어갔나요?');
  await go(s, '깊이 들어갔거나 헐거워요');
  await sees(s, '발을 빼고 발걸이를 맞춰요');
  await go(s, '맞췄어요');
  await sees(s, '발이 얼마나 들어갔나요?');
  await go(s, '발볼까지예요');
  await sees(s, '말 머리는 교관이 말한 다음 놓아요');
  await go(s, '잘못 봤어요');
  await sees(s, '발이 얼마나 들어갔나요?');
  await go(s, '발볼까지예요', '다음 분 태우기');
  await sees(s, '태우기 전에 둘레를 봐요');
  await off(s, '타기');
});

test('a caught foot stops the horse first, and then the person is looked at', async ({ page }) => {
  const s = await open(page, 'mount-block');
  await at(s, '앉음');
  await go(s, '발이 낀 채 말이 움직여요');
  await sees(s, '말부터 세워요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '말 머리는 교관이 말한 다음 놓아요');
  await go(s, '발이 낀 채 말이 움직여요', '멈추고 발을 뺐어요');
  await sees(s, '다친 데가 있나요?');
  await go(s, '잘못 눌렀어요');
  await sees(s, '말부터 세워요');
  await go(s, '멈추고 발을 뺐어요', '그렇거나 모르겠어요');
  await sees(s, '말을 떼어 놓고 다친 분을 봐요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '다친 데가 있나요?');
  await go(s, '그렇거나 모르겠어요', '병원이나 구급대에 맡겼어요');
  await sees(s, '태우기 전에 둘레를 봐요');
  await off(s, '타기');
});

test('a freed foot that does not hurt starts over', async ({ page }) => {
  const s = await open(page, 'mount-block');
  await at(s, '앉음');
  await go(s, '발이 낀 채 말이 움직여요', '멈추고 발을 뺐어요', '아니에요');
  await sees(s, '태우기 전에 둘레를 봐요');
  await off(s, '타기');
});

test('four hooves, and one to show keeps the horse from being ridden', async ({ page }) => {
  const s = await open(page, 'hoof-pick');
  await none(s, '앞에 본 발 다시 보기');
  await go(s, '깨끗하고 이상이 없어요', '발을 안 들어요');
  await sees(s, '억지로 들지 않아요');
  await go(s, '계속 안 들어요', '적었어요', '앞에 본 발 다시 보기', '깨끗하고 이상이 없어요', '깨끗하고 이상이 없어요', '깨끗하고 이상이 없어요');
  await sees(s, '네 발을 다 봤어요');
  await go(s, '앞에 본 발 다시 보기', '편자가 헐겁거나 냄새가 나요', '적었어요');
  await sees(s, '이 말은 오늘 태우지 않아요');
  await go(s, '다음 말 보기');
  await none(s, '앞에 본 발 다시 보기');
});

test('a nail does not hide the hooves for the farrier', async ({ page }) => {
  const s = await open(page, 'hoof-pick');
  await go(s, '편자가 헐겁거나 냄새가 나요', '적었어요', '못이나 유리가 박혔어요', '수의사에게 맡겼어요');
  await sees(s, '이 말은 오늘 태우지 않아요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '뽑지 말고 그 자리에 세워 둬요');
  await go(s, '수의사에게 맡겼어요', '다음 말 보기');
});

test('a nail stays in, and after the vet the next horse is clean', async ({ page }) => {
  const s = await open(page, 'hoof-pick');
  await at(s, '파는 중');
  await go(s, '못이나 유리가 박혔어요');
  await sees(s, '뽑지 말고 그 자리에 세워 둬요');
  await go(s, '잘못 봤어요', '못이나 유리가 박혔어요');
  await tick(s, '사진을 찍었어요');
  await go(s, '이미 빠졌어요');
  await sees(s, '빠진 못을 두고 자리를 표시해요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '뽑지 말고 그 자리에 세워 둬요');
  await go(s, '누가 다쳤어요');
  await sees(s, '말을 떼어 놓고 다친 분을 봐요');
  await go(s, '병원이나 구급대에 맡겼어요');
  await sees(s, '뽑지 말고 그 자리에 세워 둬요');
  await go(s, '수의사에게 맡겼어요');
  await sees(s, '이 말은 오늘 태우지 않아요');
  await sees(s, '언제 다시 탈지는 수의사가 정해요');
  await none(s, '앞에 본 발 다시 보기');
  await go(s, '다음 말 보기', '깨끗하고 이상이 없어요', '깨끗하고 이상이 없어요', '깨끗하고 이상이 없어요', '깨끗하고 이상이 없어요');
  await sees(s, '네 발을 다 봤어요');
});

test('the vet is called with or without a pulse', async ({ page }) => {
  const s = await open(page, 'colic-watch');
  await sees(s, '먹이부터 치워요');
  await go(s, '치웠어요');
  await sees(s, '수의사에게 전화해요');
  await sees(s, '안 잼');
  await sees(s, '맥박을 못 쟀어도 전화해요. 약은 수의사가 정해요');
  await go(s, '전화했어요');
  await sees(s, '수의사가 걷게 하라고 했나요?');
  await go(s, '아니거나 못 들었어요');
  await sees(s, '가만히 두고 지켜봐요');
  await go(s, '다시 전화하기');
  await sees(s, '수의사에게 전화해요');
  await sees(s, '안 잼');
  await more(s, '1분 맥박', 1);
  await more(s, '1분 맥박', 5);
  await sees(s, '맥박을 못 쟀어도 전화해요. 약은 수의사가 정해요');
  await more(s, '1분 맥박', 1);
  await sees(s, '맥박이 60번을 넘었어요. 전화하면 그 말부터 해요');
  await go(s, '전화했어요', '네, 걸으라고 했어요');
  await sees(s, '천천히 걸려요');
  await more(s, '지난 시간', 4);
  await sees(s, '그만 걷고 쉬게 해요');
  await go(s, '멈추고 지켜보기');
  await sees(s, '가만히 두고 지켜봐요');
  await go(s, '수의사가 왔어요');
  await sees(s, '본 것을 수의사에게 전해요');
  await go(s, '아직 안 왔어요');
  await sees(s, '가만히 두고 지켜봐요');
  await go(s, '수의사가 왔어요', '다음 말 보기');
  await sees(s, '먹이부터 치워요');
});

test('people leave a horse that rolls, and the work goes on where it was', async ({ page }) => {
  const s = await open(page, 'colic-watch');
  await at(s, '걷게 하는 중');
  await go(s, '구르거나 날뛰어요');
  await sees(s, '사람은 마방에서 나와요');
  await none(s, '구르거나 날뛰어요');
  await sees(s, '일으키러 들어가지 않아요. 수의사에게 급하다고 다시 전화해요');
  await none(s, '전화했어요');
  await go(s, '가라앉았어요');
  await sees(s, '가만히 두고 지켜봐요');
  await go(s, '구르거나 날뛰어요', '수의사가 왔어요');
  await sees(s, '본 것을 수의사에게 전해요');
  await go(s, '아직 안 왔어요');
  await sees(s, '사람은 마방에서 나와요');
  await go(s, '가라앉았어요');
  await sees(s, '가만히 두고 지켜봐요');
  await go(s, '누가 다쳤어요', '병원이나 구급대에 맡겼어요');
  await sees(s, '가만히 두고 지켜봐요');
});

test('a horse that rolls before the call is still called about', async ({ page }) => {
  const s = await open(page, 'colic-watch');
  await go(s, '구르거나 날뛰어요');
  await sees(s, '일으키러 들어가지 않아요. 수의사에게 전화해 구른다고 말해요');
  await go(s, '가라앉았어요');
  await sees(s, '먹이부터 치워요');
  await go(s, '치웠어요', '구르거나 날뛰어요', '가라앉았어요');
  await sees(s, '수의사에게 전화해요');
  await go(s, '구르거나 날뛰어요', '전화했어요');
  await sees(s, '일으키러 들어가지 않아요. 수의사에게 급하다고 다시 전화해요');
  await none(s, '전화했어요');
  await go(s, '가라앉았어요');
  await sees(s, '가만히 두고 지켜봐요');
});

test('a loose horse is not chased, and everything is looked at before riding', async ({ page }) => {
  const s = await open(page, 'loose-horse');
  await sees(s, '“말이 풀렸어요” 하고 크게 알려요');
  await go(s, '모두 멈췄어요');
  await sees(s, '바깥 문이 닫혔나요?');
  await go(s, '밖으로 나갔어요');
  await sees(s, '찻길로 갈 수 있으면 119에 전화해요');
  await tick(s, '119에 전화했어요');
  await go(s, '말이 보여요');
  await sees(s, '쫓지 않고 서서 기다려요');
  await go(s, '걷거나 멈췄어요');
  await sees(s, '어깨 쪽으로 천천히 가요');
  await go(s, '다시 달아나요');
  await sees(s, '쫓지 않고 서서 기다려요');
  await go(s, '걷거나 멈췄어요', '줄을 걸었어요');
  await sees(s, '다시 타기 전에 살펴봐요');
  await off(s, '모두에게 알렸어요');
  await tick(s, '다리와 발굽을 봤어요', '안장과 고삐를 봤어요');
  await off(s, '모두에게 알렸어요');
  await tick(s, '모두에게 다친 데를 여쭸어요');
  await sees(s, '잡았다고 모두에게 알려요');
  await go(s, '모두에게 알렸어요');
  await sees(s, '어떻게 풀렸는지 적어요');
  await go(s, '말이 또 풀렸어요');
  await sees(s, '“말이 풀렸어요” 하고 크게 알려요');
});

test('a hurt horse is shown to the vet, and one that runs starts again', async ({ page }) => {
  const s = await open(page, 'loose-horse');
  await at(s, '살펴보는 중');
  await go(s, '말이 다쳤어요');
  await sees(s, '태우지 않고 수의사에게 보여요');
  await go(s, '잘못 봤어요');
  await sees(s, '다시 타기 전에 살펴봐요');
  await go(s, '말이 다쳤어요', '수의사에게 알렸어요');
  await sees(s, '다시 타기 전에 살펴봐요');
  await none(s, '말이 다쳤어요');
  await off(s, '모두에게 알렸어요');
  await tick(s, '다리와 발굽을 봤어요', '안장과 고삐를 봤어요', '모두에게 다친 데를 여쭸어요');
  await sees(s, '이 말은 오늘 태우지 않아요');
  await go(s, '모두에게 알렸어요');
  await sees(s, '어떻게 풀렸는지 적어요');
  await go(s, '말이 또 풀렸어요', '모두 멈췄어요', '닫았어요');
  await sees(s, '쫓지 않고 서서 기다려요');
  await go(s, '밖으로 나갔어요', '잘못 눌렀어요');
  await sees(s, '바깥 문이 닫혔나요?');
});

test('someone who fell is asked lying down, and not sure means the call', async ({ page }) => {
  const s = await open(page, 'rider-down');
  await sees(s, '다른 말을 세우고 떨어진 분께 가요');
  await go(s, '옆에 왔어요');
  await sees(s, '또렷하게 대답하나요?');
  await go(s, '아니거나 모르겠어요');
  await sees(s, '움직이지 않게 하고 119에 전화해요');
  await tick(s, '119에 전화했어요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '또렷하게 대답하나요?');
  await go(s, '네, 또렷해요');
  await sees(s, '목이나 등이 아프거나 손발이 저린가요?');
  await go(s, '그렇거나 모르겠어요');
  await sees(s, '움직이지 않게 하고 119에 전화해요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '목이나 등이 아프거나 손발이 저린가요?');
  await go(s, '아니에요');
  await sees(s, '머리를 부딪혔거나 멍해 보이나요?');
  await go(s, '그렇거나 모르겠어요');
  await sees(s, '오늘은 타지 않고 병원에 가요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '머리를 부딪혔거나 멍해 보이나요?');
  await go(s, '아니에요');
  await sees(s, '앉아서 쉬게 해요');
  await go(s, '이제 멍해 보여요');
  await sees(s, '오늘은 타지 않고 병원에 가요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '앉아서 쉬게 해요');
  await go(s, '이제 멍해 보여요', '병원이나 구급대에 맡겼어요');
  await sees(s, '맡겼어요');
  await none(s, '쓰러지거나 이상해 보여요');
  await go(s, '처음부터');
  await sees(s, '다른 말을 세우고 떨어진 분께 가요');
});

test('once the breathing stopped the call stands', async ({ page }) => {
  const s = await open(page, 'rider-down');
  await at(s, '쉬는 중');
  await go(s, '쓰러지거나 이상해 보여요');
  await sees(s, '움직이지 않게 하고 119에 전화해요');
  await go(s, '숨을 안 쉬거나 모르겠어요');
  await sees(s, '가슴을 눌러요');
  await go(s, '다시 숨을 쉬어요');
  await sees(s, '움직이지 않게 하고 119에 전화해요');
  await none(s, '잘못 눌렀어요');
  await go(s, '구급대에 맡겼어요');
  await sees(s, '맡겼어요');
  await go(s, '처음부터', '옆에 왔어요', '네, 또렷해요', '아니에요', '아니에요', '새로 아픈 데는 없대요');
  await sees(s, '오늘 하루는 몸을 살펴요');
  await go(s, '쓰러지거나 이상해 보여요');
  await sees(s, '움직이지 않게 하고 119에 전화해요');
  await go(s, '잘못 눌렀어요');
  await sees(s, '오늘 하루는 몸을 살펴요');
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
